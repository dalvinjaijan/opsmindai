import Chunk from "../models/chunk.js";

export const searchRelevantChunks = async (queryEmbedding) => {

   const results = await Chunk.aggregate([

    {
      $vectorSearch: {

        index: "vector_chunk_index",

        path: "embedding",

        queryVector: queryEmbedding,

        numCandidates: 100,

        limit: 5
      }
    },

    {
      $lookup: {

        from: "documents",

        localField: "documentId",

        foreignField: "_id",

        as: "document"
      }
    },

    {
      $unwind: {
        path: "$document",
        preserveNullAndEmptyArrays: true
      }
    },

    {
      $project: {

        text: 1,

        page: 1,

        sectionTitle: 1,

        documentId: 1,

        documentName: 1,

        "document.pdfUrl": 1,

        score: {
          $meta: "vectorSearchScore"
        }
      }
    }
  ]);

  return results;
};