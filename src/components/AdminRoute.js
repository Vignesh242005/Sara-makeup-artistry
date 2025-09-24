import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { jwtDecode } from "jwt-decode";


const AdminRoute = () => {
  const token = localStorage.getItem("token");

  if (!token) return <Navigate to="/login" />;

  try {
    const { role } = jwtDecode(token);

    return role === "admin" ? <Outlet /> : <Navigate to="/login" />;
  } catch {
    return <Navigate to="/login" />;
  }
};

export default AdminRoute;
