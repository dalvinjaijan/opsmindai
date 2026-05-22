import Chat from "../models/chat.js";
import { buildContext } from "../services/contextService.js";
import { generateEmbedding } from "../services/embeddingService.js";
import { streamGroqResponse } from "../services/groqStreamingService.js";
import { searchRelevantChunks } from "../services/vectorSearchService.js";

export const askQuestion = async (req, res) => {

  try {

    const { question } = req.body;
    console.log("req body", question,req.user)
    

    //  Generate query embedding
    const queryEmbedding = await generateEmbedding(question);

    //  Retrieve relevant chunks
    const chunks = await searchRelevantChunks(queryEmbedding);
    console.log(chunks);
  // Filter low score chunks
    const filteredChunks =
      chunks.filter(
        chunk => chunk.score > 0.5
      );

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

    // If no relevant chunks
    if (filteredChunks.length === 0) {
console.log(" filteredChunks",filteredChunks)
      res.write(
        `data: ${JSON.stringify({
          sources: []
        })}\n\n`
      );

      const outOfContextMessage =
        "Sorry, the question seems out of the context.";

      res.write(
        `data: ${JSON.stringify({
          text:
          outOfContextMessage
        })}\n\n`
      );

      res.write(
        `data: ${JSON.stringify({
          done: true
        })}\n\n`
      );

      // Save chat
      await Chat.create({

        user: req.user.id,

        question,

        answer:
          outOfContextMessage,

        sources: []
      });

      return res.end();
    }

    // Build context
    const context =
      buildContext(
        filteredChunks
      );

    // Send sources first
    res.write(
      `data: ${JSON.stringify({

        sources:
          filteredChunks.map(
            item => ({

              documentId:
                item.documentId,

              documentName:
                item.documentName,

              page:
                item.page,

              text:
                item.text,

              pdfUrl:
                item.document?.pdfUrl
            })
          )
      })}\n\n`
    );

    // Stream AI response
    const answer =
      await streamGroqResponse(
        question,
        context,
        res
      );

    // Save chat
    await Chat.create({

      user: req.user.id,

      question,

      answer,

      sources:
        filteredChunks.map(
          item => ({

            documentId:
              item.documentId,

            page:
              item.page,

            text:
              item.text
          })
        )
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: err.message
    });
  }
};

export const getChatHistory =async (req, res) => {

  const chats =
    await Chat.find({

      user: req.user.id

    }).sort({
      createdAt: -1
    });

  res.json({
    chats
  });
};