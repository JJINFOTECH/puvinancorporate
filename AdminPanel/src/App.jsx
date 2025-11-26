import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import CareerManagement from "./pages/CareerManagement";
import Applications from "./pages/Applications";
import Services from "./pages/Services";
import Products from "./pages/Products";
import Users from "./pages/Users";
import Settings from "./pages/Settings";
import AdminLayout from "./layouts/AdminLayout";
import Login from "./components/Login";
import Register from "./components/Register";
import ApplicationDetails from "./pages/ApplicationDetails";
import Enquiry from "./pages/Enquiry";
import EnquiryDetails from "./pages/EnquiryDetails";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    !!localStorage.getItem("token")
  );

  const navigate = useNavigate();

  useEffect(() => {
    // Listen for login event (custom)
    const handleLogin = () => {
      setIsAuthenticated(true);
      navigate("/dashboard");
    };

    window.addEventListener("loginSuccess", handleLogin);
    return () => window.removeEventListener("loginSuccess", handleLogin);
  }, [navigate]);

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {isAuthenticated ? (
        <Route element={<AdminLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/career-management" element={<CareerManagement />} />
          <Route path="/applications" element={<Applications />} />
          <Route path="/applications/:id" element={<ApplicationDetails />} />
          <Route path="/services" element={<Services />} />
          <Route path="/products" element={<Products />} />
          <Route path="/users" element={<Users />} />
          <Route path="/enquiry" element={<Enquiry />} />
          <Route path="/enquiry/:id" element={<EnquiryDetails />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      ) : (
        <Route path="*" element={<Navigate to="/" replace />} />
      )}
    </Routes>
  );
}

export default App;
