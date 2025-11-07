import React from "react";

const Navbar = () => {
  return (
    <nav className="relative w-md bg-gradient-to-r from-[#2dbbc0] to-[#4ad0e2] shadow-md">
      <div className="flex justify-between items-center px-14 py-3">
        {/* Left side: Logo + Title */}
        <div className="flex items-center space-x-6 relative">
          <img
            src="/logo.jpg"
            alt="Aidly Logo"
            className="w-20 h-20 rounded-md"
          />
          <h1
            className="text-white text-4xl font-bold"
            style={{
              fontFamily: "'Inria Serif', serif",
              width: "306px",
              height: "99px",
              position: "relative",
              top: "30px",
              left: "0px",
              opacity: 1,
              transform: "rotate(0deg)",
            }}
          >
            Aidly
          </h1>
        </div>

        {/* Right side: Navbar Links */}
        <ul className="flex items-center justify-between space-x-12 text-white font-medium text-[18px] tracking-wide">
          <li className="hover:text-gray-200 cursor-pointer transition-colors">Home</li>
          <li className="hover:text-gray-200 cursor-pointer transition-colors">Login</li>
          <li className="hover:text-gray-200 cursor-pointer transition-colors">About</li>
          <li className="hover:text-gray-200 cursor-pointer transition-colors">Services</li>
          <li className="hover:text-gray-200 cursor-pointer transition-colors">Contact</li>
        </ul>
      </div>

      {/* Bottom Line (Figma style) */}
      <div className="w-full border-b-[10px] border-[#1fa7b5] opacity-100"></div>
    </nav>
  );
};

export default Navbar;
