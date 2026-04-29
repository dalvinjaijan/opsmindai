import React from "react";
import logo from "../assets/logo.png";

const Navbar = ({ setShowLogin }) => {
  return (
    <div className=" shadow-xl flex">
      <div className="left w-1/2">
        <img className="w-50 mx-20 " src={logo} alt="logo" />
      </div>
      <div className="right flex justify-center items-center gap-20 w-1/2">
        <ul className="flex gap-10 text-gray-600">
          <li className="cursor-pointer">Home</li>
          <li className="cursor-pointer">About</li>
          <li className="cursor-pointer">Contact Us</li>
        </ul>
        <button onClick={()=>setShowLogin(true)}
          type="button"
          className="bg-sky-500 px-8 py-2 rounded-3xl text-white font-bold cursor-pointer shadow-lg shadow-blue-500/50"
        >
          Sign In
        </button>
      </div>
    </div>
  );
};

export default Navbar;
