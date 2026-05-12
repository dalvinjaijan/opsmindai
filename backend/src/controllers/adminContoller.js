import { extractPagesFromPDF } from "../services/pdfService.js";
import { chunkTextWithPositions } from "../services/chunkService.js";
import { detectHeadingsWithPositions } from "../utils/headingDetector.js";
import { mapChunkToSection } from "../utils/mapChunkToSection.js";
import { generateEmbedding } from "../services/embeddingService.js";
import Chunk from "../models/Chunk.js";
import Document from "../models/document.js";

import { uploadPDFToS3 } from "../config/s3Service.js";

export const uploadAndProcessPDF = async (req, res) => {
  try {
      if (!req.file) {
      return res.status(400).json({
        message: "No PDF uploaded"
      });
    }
    const s3Result = await uploadPDFToS3(req.file);
    console.log("s3 url",s3Result)
    const documentName = req.file.originalname;
    const documentId = documentName.replace(".pdf", "");

     const savedDocument = await Document.create({

      documentId,

      documentName,

      pdfUrl: s3Result.fileUrl,

      s3Key: s3Result.fileName
    });

    const pages = await extractPagesFromPDF(req.file.buffer);

    let totalChunks = 0;

    for (let i = 0; i < pages.length; i++) {
      const pageText = pages[i];

      const headings = detectHeadingsWithPositions(pageText);
      const chunks = chunkTextWithPositions(pageText);

      for (let j = 0; j < chunks.length; j++) {
        const chunk = chunks[j];

        const section = mapChunkToSection(chunk.start, headings);

        const embedding = await generateEmbedding(chunk.text);

        await Chunk.create({
          documentId,
          documentName,
          text: chunk.text,
          embedding,
          page: i + 1,
          section: section?.sectionNumber || null,
          sectionTitle: section?.sectionTitle || null,
          chunkIndex: j
        });

        totalChunks++;
      }
    }

    res.json({
      message: "PDF parsed successfully",
      totalChunks
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}; 

export const getAllDocuments = async (req, res) => {

  try {

    const documents = await Document.find()
      .sort({ createdAt: -1 });
      console.log("documents",documents)

    res.json({
      success: true,
      documents
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};