import { extractPagesFromPDF } from "../services/pdfService.js";
import { chunkTextWithPositions } from "../services/chunkService.js";
import { detectHeadingsWithPositions } from "../utils/headingDetector.js";
import { mapChunkToSection } from "../utils/mapChunkToSection.js";
import { generateEmbedding } from "../services/embeddingService.js";
import Chunk from "../models/Chunk.js";

export const uploadAndProcessPDF = async (req, res) => {
  try {
      const filePath = req.file.path;
      console.log("file ",req.file.path)
    const documentName = req.file.originalname;
    const documentId = documentName.replace(".pdf", "");

    const pages = await extractPagesFromPDF(filePath);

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
      message: "PDF processed successfully",
      totalChunks
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};