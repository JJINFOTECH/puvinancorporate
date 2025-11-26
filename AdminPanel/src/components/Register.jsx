import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import PuvinanLogo from "../assets/puvinan_logo.png";
import BgImg from "../assets/background.png";
import API from "../api";


const Register = () => {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, email, password } = formData;

    if (!name || !email || !password) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      const response = await API.post("/auth/register", {
        name,
        email,
        password,
      });

      if (response.status === 201 || response.status === 200) {
        toast.success("Registration successful!");
        setTimeout(() => navigate("/"), 1500);
      }
    } catch (error) {
      console.error("Registration failed:", error);
      toast.error(
        error.response?.data?.message || "Registration failed. Try again."
      );
    }
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen bg-cover bg-center relative"
      style={{ backgroundImage: `url(${BgImg})` }}
    >
      <Toaster position="top-center" reverseOrder={false} />

      <div className="absolute inset-0 bg-opacity-50"></div>

      <div className="relative bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-md w-[400px] z-10">
        <div className="flex justify-center mb-5">
          <img src={PuvinanLogo} alt="Logo" className="w-60 h-24 object-contain" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="text-gray-700 block mb-2 font-medium">Full Name</label>
            <input
              type="text"
              name="name"
              onChange={handleChange}
              value={formData.name}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="text-gray-700 block mb-2 font-medium">Email</label>
            <input
              type="email"
              name="email"
              onChange={handleChange}
              value={formData.email}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="text-gray-700 block mb-2 font-medium">Password</label>
            <input
              type="password"
              name="password"
              onChange={handleChange}
              value={formData.password}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 transition"
          >
            Register
          </button>
        </form>

        <p className="text-sm text-gray-700 mt-6 text-center">
          Already have an account?{" "}
          <button
            onClick={() => navigate("/")}
            className="text-green-700 cursor-pointer font-medium hover:underline"
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
};

export default Register;
