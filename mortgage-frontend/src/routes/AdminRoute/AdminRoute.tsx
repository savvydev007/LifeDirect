import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/providers//AuthProvider";

interface AdminRouteProps {
  children?: React.ReactNode;
  component: () => React.ReactElement | null;
}

const AdminRoute: React.FC<AdminRouteProps> = ({
  children,
  component: Component,
}) => {
  const { user, isAuthenticated, login } = useAuth();
  if (!isAuthenticated) {
    login();
    return;
  }

  if (!user?.isAdmin) {
    return <Navigate replace to="/" />;
  }

  return children || <Component />;
};

export default AdminRoute;
