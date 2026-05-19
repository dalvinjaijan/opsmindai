import { buildContext } from "../services/contextService.js";
import { generateEmbedding } from "../services/embeddingService.js";
import { streamGeminiResponse } from "../services/geminiStreamingService.js";
import { searchRelevantChunks } from "../services/vectorSearchService.js";

export const askQuestion = async (req, res) => {

  try {

    const { question } = req.body;
    console.log("req body",question)

    //  Generate query embedding
    const queryEmbedding = await generateEmbedding(question);

    //  Retrieve relevant chunks
    const chunks = await searchRelevantChunks(queryEmbedding);
// Filter low score chunks
     const filteredChunks = chunks.filter(
      chunk => chunk.score > 0.65
    );

    //  Build context
    const context = buildContext(chunks);

  // SSE headers
    res.setHeader(
      "Content-Type",
      "text/event-stream"
    );

    res.setHeader(
      "Cache-Control",
      "no-cache"
    );

    res.setHeader(
      "Connection",
      "keep-alive"
    );

    // Stream Gemini response
    await streamGeminiResponse(
      question,
      context,
      res
    );

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: err.message
    });
  }
};