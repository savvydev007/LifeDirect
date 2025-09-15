import React from "react";
import { useAuth } from "@/providers//AuthProvider";

interface PrivateRouteProps {
  children?: React.ReactNode;
  component: () => React.ReactElement | null;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({
  children,
  component: Component,
}) => {
  const { isAuthenticated, login } = useAuth();

  if (!isAuthenticated) {
    login();
    return;
  }
  return children || <Component />;
};

export default PrivateRoute;
