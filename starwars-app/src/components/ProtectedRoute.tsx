// src/components/ProtectedRoute.tsx
import React from "react";
import { useAuthContext } from "../Auth/AuthProvider";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthContext();
  if (!isAuthenticated) {
    return <div className="p-6">Please log in to access this page.</div>;
  }
  return <>{children}</>;
}
