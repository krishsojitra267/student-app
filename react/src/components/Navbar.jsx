import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../config/firebase";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    auth.signOut().then(() => navigate("/login"));
  };

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <Link to="/dashboard" className="font-bold text-xl">Student Management</Link>
      <div className="space-x-4">
        {auth.currentUser ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/students">Students</Link>
            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
