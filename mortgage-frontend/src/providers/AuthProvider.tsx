import React, { createContext, useContext, useEffect, useState } from "react";
import { IPublicClientApplication } from "@azure/msal-browser";
import { extractUserInfo } from "../utils/tokenUtils";
import { b2cPolicies } from "../authConfig";

interface User {
  name: string;
  email: string;
  isAdmin: boolean;
  id: string;
}

interface AuthContextProps {
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;
  login: () => void;
  logout: () => void;
  editProfile: () => void;
  resetPassword: () => void;
}

const AuthContext = createContext<AuthContextProps | null>(null);

export const useAuth = (): AuthContextProps => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

interface AuthProviderProps {
  instance: IPublicClientApplication;
  scopes: string[];
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({
  children,
  instance,
  scopes,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      const account = instance.getActiveAccount();
      try {
        if (account) {
          const { name, email, isAdmin, id } = extractUserInfo(account);

          setIsAuthenticated(true);
          setUser({ name, email, isAdmin, id });
        } else {
          setIsAuthenticated(false);
          setUser(null);
        }
      } catch (error) {
        console.error("Error initializing authentication:", error);
        setIsAuthenticated(false);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = () => instance.loginRedirect({ scopes });
  const logout = () => instance.logout();
  const editProfile = () =>
    instance.acquireTokenRedirect(b2cPolicies.authorities.editProfile);
  const resetPassword = () =>
    instance.acquireTokenRedirect(b2cPolicies.authorities.resetPassword);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        isLoading,
        login,
        logout,
        editProfile,
        resetPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
