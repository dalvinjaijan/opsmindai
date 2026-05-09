import mongoose from "mongoose";

const documentSchema = new mongoose.Schema({

  documentId: String,

  documentName: String,

  pdfUrl: String,

  s3Key: String

}, { timestamps: true });

export default mongoose.model("Document", documentSchema);