import groq from "../config/groq.js";

export const streamGroqResponse =
async (
  question,
  context,
  res
) => {

  let fullAnswer = "";

  const completion =
    await groq.chat.completions.create({

      model: "llama-3.1-8b-instant",

      stream: true,

      messages: [

        {
          role: "system",

          content:
`You are a RAG assistant.

Answer ONLY from the provided context.

If the answer is unavailable in the context say:

"Sorry, the question seems out of the context."`
        },

        {
          role: "user",

          content:
`CONTEXT:
${context}

QUESTION:
${question}`
        }
      ]
    });

  for await (
    const chunk of completion
  ) {

    const text =
      chunk.choices?.[0]?.delta?.content;

    if (!text) continue;

    fullAnswer += text;

    res.write(
      `data: ${JSON.stringify({
        text
      })}\n\n`
    );
  }

  res.write(
    `data: ${JSON.stringify({
      done: true
    })}\n\n`
  );

  res.end();

  return fullAnswer;
};