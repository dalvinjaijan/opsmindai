import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import document from "../assets/document.png";
import { api } from "../utils/axiosConfig";
import { IoArrowBack } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { RiDeleteBin5Line } from "react-icons/ri";
import Swal from "sweetalert2"

const Documents = () => {

    const navigate = useNavigate()

    const [allPdf, setAllPdf] = useState([]);

    const fetchPdf = async () =>{
        try {
            const result = await api.get("/api/admin/getDocuments");
            setAllPdf(result.data.documents);
        } catch (error) {
            console.log("error", error.message);
            
        }
    }

  const handleDelete = async (id) => {

  const result = await Swal.fire({
    title: "Are you sure?",
    text: "This PDF and all related chunks will be deleted.",
    icon: "warning",

    showCancelButton: true,

    confirmButtonText: "Yes, delete it",

    cancelButtonText: "Cancel"
  });

  if (!result.isConfirmed) return;

  try {

    const response = await api.delete(`/api/admin/deleteDocuments/${id}`);
    if (response.data.message === "Document deleted successfully") {
      setAllPdf((prev) =>
      prev.filter((doc) => doc._id !== id)
)
    }

    Swal.fire({
      icon: "success",
      title: "Deleted",
      text: "Document deleted successfully"
    });

  } catch (error) {

    Swal.fire({
      icon: "error",
      title: "Delete failed",
      text: "Something went wrong"
    });
  }
};

    useEffect(() =>{
        fetchPdf();
    },[])
    
    return (
      <>
  <Navbar />

  <div
    onClick={() => navigate(-1)}
    className="flex items-center gap-2 p-5 cursor-pointer"
  >
    <IoArrowBack />
    <span>Back</span>
  </div>

  <div className="min-h-screen flex flex-wrap px-20 gap-5">

    {allPdf.length > 0 ? (

      allPdf.map((data) => (

        <div
          key={data._id}
          className="h-72 w-52 flex flex-col justify-center items-center shadow-lg shadow-blue-500/60 border border-sky-200 rounded-xl p-4"
        >

          <img
            src={document}
            alt="PDF"
            className="w-24"
          />

          <p className="text-center font-medium break-words mt-3">
            {data.documentName}
          </p>

          <button
            type="button"
            className="bg-blue-500 text-white px-8 py-1 rounded mt-4 font-semibold cursor-pointer"
            onClick={() => window.open(data.pdfUrl, "_blank")}
          >
            View
          </button>

          <button
            type="button"
            className="bg-red-500 text-white px-4 py-1 rounded mt-3 font-semibold flex items-center gap-2 cursor-pointer"
            onClick={() => handleDelete(data._id)}
          >
            Delete
            <RiDeleteBin5Line className="text-xl" />
          </button>

        </div>
      ))

    ) : (

      <div className="w-full flex justify-center items-center">

        <h2 className="text-2xl font-semibold text-gray-500">
          No documents found. Go back and upload a new PDF.
        </h2>

      </div>
    )}

  </div>
</>
    );
};

export default Documents;
