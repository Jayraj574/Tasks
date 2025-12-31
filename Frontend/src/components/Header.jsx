import React from "react";
import { useNavigate } from "react-router-dom";
import { clearToken } from "../utils/auth";

const Header = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    clearToken();
    navigate("/signin");
  };

  return (
    <header className="flex justify-between items-center px-8 py-3 bg-black text-white shadow-md">
      <div className="text-2xl font-bold cursor-pointer" onClick={() => navigate("/home")}>Assignment</div>
      <div className="flex gap-4 items-center">
        <button
          className="px-4 py-1 bg-white rounded-lg hover:bg-gray-400 text-black"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;



