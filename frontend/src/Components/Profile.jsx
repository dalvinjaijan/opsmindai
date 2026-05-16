import React, { useContext } from 'react'
import { FaUserCircle } from "react-icons/fa";
import { IoCameraOutline } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";
import { StoreContext } from '../Context/StoreContext';

const Profile = ({ setShowProfile }) => {
  const { username, usermail } = useContext(StoreContext);
  return (
    <div className="min-h-screen flex items-center justify-center absolute z-10 w-full bg-[#00000090]">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg shadow-blue-500/30 border-2 border-sky-200 p-8 relative">
        <RxCross2
          className="text-red-700 text-2xl cursor-pointer absolute right-0 mr-5 top-0 mt-5"
          onClick={() => setShowProfile(false)}
        />
        <h2 className="text-xl font-bold text-gray-600 text-center mb-6">
          Your Profile
        </h2>
        <div className="flex justify-center relative">
          <FaUserCircle className="text-[100px] p-1 cursor-pointer bg-gray-300 rounded-full" />
          <IoCameraOutline className="absolute bg-white text-4xl rounded-full p-1 bottom-0 ml-15" />
        </div>
        <div className="mt-15 p-4 border-2 border-gray-300 rounded">
          <p className="text-[14px] font-semibold">Display Name</p>
          <p>{username}</p>
        </div>
        <div className="mt-5 p-4 border-2 border-gray-300 rounded">
          <p className="text-[14px] font-semibold">Your Email</p>
          <p>{usermail}</p>
        </div>
      </div>
    </div>
  );
};

export default Profile