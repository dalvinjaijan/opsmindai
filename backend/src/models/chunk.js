import mongoose from "mongoose";

const chunkSchema = new mongoose.Schema({
  documentId: {
    type: mongoose.Schema.ObjectId,
    ref: "Document",
    required:true
  },
  documentName: String,

  text: String,
  embedding: [Number],

  page: Number,
  section: String,
  sectionTitle: String,

  chunkIndex: Number
}, { timestamps: true });

const Chunk =mongoose.models.Chunk || mongoose.model("Chunk", chunkSchema);

export default Chunk;