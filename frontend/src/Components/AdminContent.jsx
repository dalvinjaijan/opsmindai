import React from 'react'
import { useRef } from 'react';
import { IoMdCloudUpload } from "react-icons/io";
import { uploadPdfApi } from '../api/adminApi';
import { Link, Navigate, useNavigate } from "react-router-dom";

const Content = () => {

  const fileInputRef = useRef(null);

  const handleFileChange = async (e) => {
  console.log("file change click")
  
  const file = e.target.files[0];
  console.log("file",file)

  if (!file) return;

  await uploadpdf(file);
};

const uploadpdf = async (file) => {
  try {
    const response = await uploadPdfApi(file);
    if (response.data.message !== "PDF parsed successfully") {
      alert("pdf upload failed")
      return
    } else {
      alert('pdf uploaded successfully')
    }

    console.log("Upload success:", response.data);

  } catch (error) {
    console.log("Upload error:", error);
  }
};
    return (
      <div>
        <h1 className="font-semibold text-3xl py-10 text-center">
          Chat with your <span className="text-sky-600">PDF</span>
        </h1>
        <div className="main-container h-70 w-2/5 m-auto shadow-lg shadow-blue-500/50 border-2 border-sky-200 rounded-xl flex items-center justify-center">
          <div className="dotedcontainer bg-sky-100 h-55 w-11/12 rounded-xl p-8 border-2 border-dotted border-indigo-500">
            <input
              type="file"
              accept="application/pdf"
              ref={fileInputRef}
              style={{ display: "none" }}
              onChange={(e) => {
                console.log("INPUT CHANGE TRIGGERED");
                handleFileChange(e);
              }}
            />

            <IoMdCloudUpload className="text-blue-700 m-auto text-6xl " />

            <p className="text-center">Click or Drop PDF here</p>
            <div className="flex justify-center mt-5">
              <button
                type="button"
                onClick={() => fileInputRef.current.click()}
                className="bg-blue-700 text-white text-xl font-semibold px-10 py-1 rounded-4xl border-4 border-blue-300 cursor-pointer"
              >
                Upload PDF
              </button>
            </div>
          </div>
        </div>
        <div className="flex justify-center mt-10">
          <Link
            to="/documents"
            className="text-xl font-semibold bg-sky-600 text-white rounded-4xl px-10 py-2 border-4 border-sky-300"
          >
            View All Documents
          </Link>
        </div>
      </div>
    );
}

export default Content