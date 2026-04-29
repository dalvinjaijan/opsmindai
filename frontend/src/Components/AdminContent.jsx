import React from 'react'
import { IoMdCloudUpload } from "react-icons/io";

const Content = () => {
    return (
      <div>
        <h1 className="font-semibold text-3xl py-10 text-center">
          Chat with your <span className="text-sky-600">PDF</span>
        </h1>
        <div className="main-container h-70 w-2/5 m-auto shadow-lg shadow-blue-500/50 border-2 border-sky-200 rounded-xl flex items-center justify-center">
          <div className="dotedcontainer bg-sky-100 h-55 w-11/12 rounded-xl p-8 border-2 border-dotted border-indigo-500">
            <IoMdCloudUpload className='text-blue-700 m-auto text-6xl'/>
            <p className='text-center'>Click or Drop PDF here</p>
            <div className='flex justify-center mt-5'>
              <button type="button" className='bg-blue-700 text-white text-xl font-semibold px-10 py-1 rounded-4xl border-4 border-blue-300 cursor-pointer'>Upload PDF</button>
            </div>
            
          </div>
        </div>
      </div>
    );
}

export default Content