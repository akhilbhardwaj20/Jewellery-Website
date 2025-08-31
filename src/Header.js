import React from "react";
import logo from "./assets/website_header.png"; // Adjust path if needed

function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="flex justify-center items-center py-3 border-b border-gray-200">
        <img
          src={logo}
          alt="Bangkok Vaults"
          className="h-20 hover:scale-105 transition-transform duration-300"
        />
      </div>
    </header>
  );
}

export default Header;