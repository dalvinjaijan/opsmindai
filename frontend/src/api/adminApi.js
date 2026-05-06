import { api } from "../utils/axiosConfig";

const uploadPdfApi = async (file) => {
    const formData = new FormData();
    console.log("inside uploadPdfApi")

  formData.append("file", file)

  const response = await api.post("/api/admin/uploadPdf", formData, {
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });

  return response;
};

export { uploadPdfApi };