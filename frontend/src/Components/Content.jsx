import React, { useContext } from 'react'
import chatbot from '../assets/chatbot-1.png'
import { IoSendSharp } from "react-icons/io5";
import { StoreContext } from "../Context/StoreContext";

const Content = () => {
  const { token, setToken, username } = useContext(StoreContext);
      
    return (
      <div className="flex flex-col justify-between h-150 w-10xl items-center align-middle">
        <h3 className="mt-20 text-4xl font-semibold">
          Hi, <span className="text-sky-500">{!token ? `User`: username}</span> <br /> How can i
          help you ?
        </h3>
        <img className="w-60 self-center" src={chatbot} alt="" />
        <div className="relative flex textarea border-1... border-gray-500 w-3/5 h-10 content-center  rounded-xl bg-gray-100">
          <input
            className="rounded-xl border-2 border-gray-300 w-full focus:outline-none focus:ring-2 focus:ring-sky-500 px-2"
            type="text"
            placeholder="Enter your question here..."
          />

          <IoSendSharp className="absolute right-0 mr-2 text-2xl text-sky-500 self-center " />
        </div>
      </div>
    );
}

export default Content;
