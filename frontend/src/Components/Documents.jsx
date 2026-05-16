import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import document from "../assets/document.png";
import { api } from "../utils/axiosConfig";
import { IoArrowBack } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { RiDeleteBin5Line } from "react-icons/ri";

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

    const handleDelete = async (id) =>{
      try {
        await axios.delete(`/api/admin/deleteDocuments/${id}`);
      } catch (error) {
        
      }
    }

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
        <div className=" h-140 flex px-20">
          {allPdf.map((data) => (
            <div
              className="h-60 w-35 flex flex-col gap-2 justify-center items-center shadow-lg shadow-blue-500/60 border-sky-200 border m-5 p-2"
              key={data._id}
            >
              <img src={document} alt="Pdf Imge" className="w-25" />
              <p>{data.documentName}</p>
              <button
                type="button"
                className="bg-blue-500 text-white px-8 font-semibold cursor-pointer"
                onClick={() => window.open(data.pdfUrl, "_blank")}
              >
                View
              </button>
              <button
                type="button"
                className="bg-red-500 text-white px-3 py-0.5 font-semibold flex items-center gap-2 cursor-pointer"
                onClick={(item) => handleDelete(item.id)}
              >
                Delete <RiDeleteBin5Line className="text-xl" />
              </button>
            </div>
          ))}
        </div>
      </>
    );
};

export default Documents;
