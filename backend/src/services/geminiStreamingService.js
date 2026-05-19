import genAI from "../config/gemini.js";

export const streamGeminiResponse = async (
  question,
  context,
  res
) => {

  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash-latest"
  });

  const prompt = `
You are an SOP assistant.

Answer ONLY from the provided context.

If the answer is not present in the context,
reply EXACTLY:
"I don't know based on the provided documents."

CONTEXT:
${context}

QUESTION:
${question}
`;

  const result = await model.generateContentStream(prompt);

  for await (const chunk of result.stream) {

    const chunkText = chunk.text();

    res.write(
      `data: ${JSON.stringify({
        text: chunkText
      })}\n\n`
    );
  }

  res.write(
    `data: ${JSON.stringify({ done: true })}\n\n`
  );

  res.end();
};