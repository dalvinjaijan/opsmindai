import React, { useContext, useEffect } from "react";
import logo from "../assets/logo.png";
import { StoreContext } from "../Context/StoreContext";
import { FaUserCircle } from "react-icons/fa";
import { IoLogOutOutline } from "react-icons/io5";

import { Link, Navigate, useNavigate } from "react-router-dom";

import { logoutApi } from "../api/commonApi";

const Navbar = ({ setShowLogin }) => {
  const { token, setToken, username, role, setUsername } =
    useContext(StoreContext);

  const navigate = useNavigate();

  const Logout = async () => {
    try {
      const response = await logoutApi();
      if (response.message !== "Logged out successfully") {
        alert("something got wrong");
        return;
      }
      localStorage.removeItem("token");
      localStorage.removeItem("name");
      localStorage.removeItem("role");
<<<<<<< HEAD

      setToken("");
      setRole("");

      setUsername("");
=======
      
      setToken("");
      setRole("");

    setUsername("");
      
      
    navigate("/");



>>>>>>> 0bd5f5669a4a1fd0c0e44eb1aab5a76c1b7eb6b4

      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className=" shadow-xl flex">
      <div className="left w-1/2">
        <img className="w-50 mx-20 " src={logo} alt="logo" />
      </div>
      <div className="right flex justify-center items-center gap-20 w-1/2">
        <ul className="flex gap-10 text-gray-600">
          {token && role == "admin" ? (
            <Link
              to="/adminpage"
              className="cursor-pointer text-sky-500 border-2 px-10 py-2 rounded bg-gray-100 shadow-lg shadow-sky-600/30"
            >
              PDF Upload page
            </Link>
          ) : (
            <>
              <Link to="/" className="cursor-pointer">
                Home
              </Link>
              <Link to="/about" className="cursor-pointer">
                About
              </Link>
              <Link to="/contact" className="cursor-pointer">
                Contact Us
              </Link>
            </>
          )}
        </ul>
        {!token ? (
          <button
            onClick={() => setShowLogin(true)}
            type="button"
            className="bg-sky-500 px-8 py-2 rounded-3xl text-white font-bold cursor-pointer shadow-lg shadow-blue-500/50"
          >
            Sign In
          </button>
        ) : (
          <div className="group relative">
            <div className="flex gap-2">
              <FaUserCircle className="text-5xl p-1 cursor-pointer" />
              <p className="text-gray-500">
                Hello.. <br />
                {username}
              </p>
            </div>

            <div className="absolute left-0 hidden z-10 group-hover:flex gap-2 bg-white outline-1 rounded">
              <ul>
                <li className="flex gap-1 p-3 hover:bg-sky-100 cursor-pointer">
                  <FaUserCircle className="text-xl text-sky-500" />
                  <p>PROFILE</p>
                </li>
                <hr />
                <li
                  onClick={Logout}
                  className="flex  gap-1 p-3 hover:bg-red-100 cursor-pointer"
                >
                  <IoLogOutOutline className="text-xl text-red-600" />
                  <p>LOGOUT</p>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
