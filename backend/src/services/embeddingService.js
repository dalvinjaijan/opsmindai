import dotenv from "dotenv";

import { HfInference } from "@huggingface/inference";
dotenv.config()


const hf = new HfInference(process.env.HF_API_KEY);

export const generateEmbedding = async (text) => {
  const result = await hf.featureExtraction({
    model: "sentence-transformers/all-MiniLM-L6-v2",
    inputs: text,
  });

  return result;
};