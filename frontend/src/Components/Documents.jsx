import React, { useEffect } from "react";
import Navbar from "./Navbar";
import document from "../assets/document.png";
import { api } from "../utils/axiosConfig";

const Documents = () => {

    const [allPdf, setAllPdf] = ([]);

    const fetchPdf = async () =>{
        try {
            const result = await api.get("/api/admin/getDocuments");
            console.log(result);
            
        } catch (error) {
            
        }
    }

    useEffect(() =>{
        fetchPdf();
    },[])
    
    return (
    <>
        <Navbar />
        <div className="p-10 h-140 flex">
        <div className="h-55 w-35 flex flex-col gap-2 justify-center items-center shadow-lg shadow-blue-500/60 border-sky-200 border m-5 p-2">
            <img src={document} alt="Pdf Imge" className="w-25" />
            <p>PDF Name</p>
            <button
            type="button"
            className="bg-blue-500 text-white px-5 font-semibold"
            >
            View
            </button>
        </div>
        </div>
    </>
    );
};

export default Documents;
