import { useState } from "react";
import { IoSendSharp } from "react-icons/io5";

function Chat() {

  const [question, setQuestion] = useState("");

  const [answer, setAnswer] = useState("");

  const askQuestion = async () => {

    setAnswer("");

    const response = await fetch(
      `${import.meta.env.VITE_BACKEND_API}/api/chat/ask`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        credentials: "include",

        body: JSON.stringify({
          question
        })
      }
    );

    const reader = response.body.getReader();

    const decoder = new TextDecoder();

    while (true) {

      const { done, value } =
        await reader.read();

      if (done) break;
      const chunk = decoder.decode(value);

      const lines = chunk
        .split("\n")
        .filter(line => line.startsWith("data:"));

      for (const line of lines) {

        const json = JSON.parse(
          line.replace("data: ", "")
        );

        if (json.done) return;

        setAnswer(prev => prev + json.text);
      }
    }
  };

  return (
    <div className="">

      <input
        type="text"
        value={question}
        onChange={(e) =>
          setQuestion(e.target.value)
        }
        placeholder="Ask question"
        className="rounded-xl border-2 border-gray-300 w-full focus:outline-none focus:ring-2 focus:ring-sky-500 px-2"
      />

      <IoSendSharp
        onClick={askQuestion}
        className="absolute right-0 mr-2 text-2xl text-sky-500 self-center "
      />
      <div className="mt-10 whitespace-pre-wrap">
        {answer}
      </div>

    </div>
  );
}

export default Chat;