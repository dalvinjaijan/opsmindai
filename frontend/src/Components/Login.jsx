import React, { useState } from "react";
import { motion } from "framer-motion";
import { RxCross2 } from "react-icons/rx";

export default function Login({ setShowLogin }) {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen flex items-center justify-center absolute z-10 w-full bg-[#00000090]">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg shadow-blue-500/30 border-2 border-sky-200 p-8">
        <div className="flex justify-end">
            <RxCross2 className="text-red-700 text-2xl cursor-pointer" onClick={()=>setShowLogin(false)}/>
        </div>

        <motion.h2
          key={isLogin ? "login" : "signup"}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-bold text-blue-700 text-center mb-6"
        >
          {isLogin ? "Login" : "Sign Up"}
        </motion.h2>

        <form className="space-y-4">
          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              className="w-full p-3 border border-gray-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          )}

          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 border border-gray-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 border border-gray-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500"
          />

          {!isLogin && (
            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full p-3 border border-gray-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          )}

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
