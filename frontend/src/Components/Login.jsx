import React, { useContext, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { RxCross2 } from "react-icons/rx";
import { StoreContext } from "../Context/StoreContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { api } from "../utils/axiosConfig";

export default function Login({ setShowLogin }) {
<<<<<<< HEAD
  const { url, setToken, setUsername, setRoles } = useContext(StoreContext);
=======
  const { url, setToken, setUsername,setRole } = useContext(StoreContext);
>>>>>>> 050e533222632fcf1447deef5a8a3b1551f11e29
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData((data) => ({ ...data, [name]: value }));
  };

  const onLogin = async (event) => {
    event.preventDefault();
    let newUrl = url;
    if (isLogin === true) {
      newUrl += "/api/auth/login";
    } else {
      newUrl += "/api/auth/register";
    }
    const response = await api.post(newUrl, data);
    console.log("response", response);

    if (response.data.message === "user logged in successfully") {
      setToken(response.data.token);
      setRole(response.data.role)
      let role = response.data.role;
      setRoles(role);
      console.log(role);
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("name", response.data.name);
      localStorage.setItem("role", role);

      setUsername(localStorage.getItem("name"));
      if (role === "admin") {
        navigate("/adminpage");
      }
      setShowLogin(false);
    } else {
      console.log("alert", response.data);
      alert(response.data.message);
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center absolute z-10 w-full bg-[#00000090]">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg shadow-blue-500/30 border-2 border-sky-200 p-8">
        <div className="flex justify-end">
          <RxCross2
            className="text-red-700 text-2xl cursor-pointer"
            onClick={() => setShowLogin(false)}
          />
        </div>

        <motion.h2
          key={isLogin ? "login" : "signup"}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-bold text-blue-700 text-center mb-6"
        >
          {isLogin ? "Login" : "Sign Up"}
        </motion.h2>

        <form onSubmit={onLogin} className="space-y-4">
          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              className="w-full p-3 border border-gray-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500"
              name="name"
              value={data.name}
              onChange={onChangeHandler}
            />
          )}

          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 border border-gray-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500"
            name="email"
            value={data.email}
            onChange={onChangeHandler}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 border border-gray-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500"
            name="password"
            value={data.password}
            onChange={onChangeHandler}
          />

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-blue-700 text-white font-semibold hover:opacity-90 transition"
          >
            {isLogin ? "Login" : "Create Account"}
          </button>
        </form>

        <p className="text-center text-sm mt-6">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="ml-2 font-semibold underline text-sky-500"
          >
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </p>
      </div>
    </div>
  );
}
