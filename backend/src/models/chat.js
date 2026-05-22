import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  question: String,

  answer: String,

  sources: [
    {
      documentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Document"
      },

      page: Number,

      text: String
    }
  ]

}, {
  timestamps: true
});

export default mongoose.model(
  "Chat",
  chatSchema
);