import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import "./LoginDropdown.css"; // for optional animations

const Login = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState("Hospital");

  const roles = ["Hospital", "Ambulance Owner", "Medical Store", "Doctor"];

  const toggleDropdown = () => setIsOpen(!isOpen);

  const handleSelect = (role) => {
    setSelectedRole(role);
    setIsOpen(false);
  };

  return (
    <div
      className="flex flex-col items-center justify-center h-screen overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #2EB9C9 0%, #C6F3F5 100%)",
      }}
    >
      <div className="bg-white rounded-md shadow-lg w-[90%] max-w-[550px] p-10 text-center transform -translate-y-12">
        {/* Title */}
        <h2
          className="mb-8"
          style={{
            fontFamily: "Inter, sans-serif",
            fontWeight: 600,
            fontSize: "35px",
            lineHeight: "100%",
            color: "#16767C",
          }}
        >
          Login with Aidly
        </h2>

        {/* Dropdown */}
        <div className="relative w-full mb-5">
          <div
            className="bg-gray-200 rounded-md px-5 py-3 flex justify-between items-center cursor-pointer text-gray-700 font-medium"
            onClick={toggleDropdown}
          >
            <span className="mx-auto">{selectedRole}</span>
            <span className="ml-2 text-gray-700">
              {isOpen ? <FaChevronUp /> : <FaChevronDown />}
            </span>
          </div>

          {isOpen && (
            <div className="dropdown-animate absolute w-full bg-gray-200 rounded-md mt-2 shadow-md z-10">
              {roles
                .filter((role) => role !== selectedRole)
                .map((role) => (
                  <div
                    key={role}
                    className="py-2 text-center text-gray-700 hover:bg-gray-300 cursor-pointer transition"
                    onClick={() => handleSelect(role)}
                  >
                    {role}
                  </div>
                ))}
            </div>
          )}
        </div>

        {/* Inputs */}
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full mb-4 px-5 py-3 rounded-md bg-gray-200 text-gray-700 outline-none focus:ring-2 focus:ring-[#2EB9C9] transition"
        />
        <input
          type="password"
          placeholder="password"
          className="w-full mb-6 px-5 py-3 rounded-md bg-gray-200 text-gray-700 outline-none focus:ring-2 focus:ring-[#2EB9C9] transition"
        />

        {/* Login Button */}
        <button className="w-full bg-[#2EB9C9] hover:bg-[#25a3b3] text-white py-3 rounded-full text-lg transition">
          Login
        </button>

        <a
          href="#"
          className="block mt-4 text-sm text-[#2EB9C9] hover:underline"
        >
          ← Back to home page
        </a>
      </div>
    </div>
  );
};

export default Login;
