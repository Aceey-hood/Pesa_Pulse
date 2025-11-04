import React from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png"; // ✅ make sure it's in src/assets/images/

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f3f9f2] flex flex-col items-center justify-center">
      {/* Logo */}
      <img
        src={logo}
        alt="PesaPulse logo"
        className="w-48 h-48 rounded-full object-cover cursor-pointer hover:scale-110 transition-transform duration-300"
        onClick={() => navigate("/home")} // ✅ redirects to Home
      />

      {/* Dashboard content */}
      <h1 className="text-3xl font-bold mt-6 text-green-700">
        Dashboard
      </h1>
      <p className="text-gray-700 mt-2">Welcome to your financial overview.</p>
    </div>
  );
};

export default Dashboard;
