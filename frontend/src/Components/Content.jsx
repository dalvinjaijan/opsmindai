import React, { useContext, useState } from 'react'
import chatbot from '../assets/chatbot-1.png'
import { IoSendSharp } from "react-icons/io5";
import { StoreContext } from "../Context/StoreContext";
import { IoSearchSharp } from "react-icons/io5";

const Content = () => {
  const { token, setToken, username } = useContext(StoreContext);

  const [search, setSearch] = useState("")
      
    return (
      <div className="w-full flex">
        <div className="min-w-1/5 shadow-2xl border-r border-gray-300 p-10">
          <div className="flex justify-center items-center">
            <button
              type="button"
              className="bg-blue-600 text-white px-15 py-2 flex gap-3 rounded font-semibold cursor-pointer"
            >
              <span className="text-xl">+</span>New Chat
            </button>
          </div>
          <div className="flex items-center gap-2 p-3 mt-4 border border-gray-400 rounder-md rounded">
            <IoSearchSharp className='w-4'/>
            <input onChange={(e)=>setSearch(e.target.value)} value={search} type="text" placeholder='Search Conversations' className='text-xs placeholder:text-gray-400 outline-none'/>
          </div>
        </div>
        <div className="flex flex-col justify-between h-160 w-4/5 items-center align-middle p-12">
          <h3 className="mt-20 text-4xl font-semibold">
            Hi,{" "}
            <span className="text-sky-500">{!token ? `User` : username}</span>{" "}
            <br /> How can i help you ?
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
      </div>
    );
}

export default Content;
