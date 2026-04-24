import React from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const isLoggedIn = localStorage.getItem("isLoggedIn"); // check login
  if (!isLoggedIn) {
    alert("Access Restricted! Please login or register first.");
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default ProtectedRoute;