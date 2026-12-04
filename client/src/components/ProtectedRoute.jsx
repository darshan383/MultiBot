
import React from "react";
import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

const ProtectedRoute = () => {

  const { user, loading } = useAuth();

  // Wait until authentication check completes
  if (loading) {
    return (
      <div className="min-h-screen bg-[#080d1b] flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto"></div>

          <p className="text-gray-400 mt-4">
            Checking authentication...
          </p>
        </div>
      </div>
    );
  }

  // Redirect if user is not logged in
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Allow access
  return <Outlet />;
};

export default ProtectedRoute;
