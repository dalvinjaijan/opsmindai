import { useEffect, useState } from "react";
import { IoSendSharp } from "react-icons/io5";
import { IoSearchSharp } from "react-icons/io5";
import { FaRegUserCircle } from "react-icons/fa";
import { BsRobot } from "react-icons/bs";
import chatbot from "../assets/chatbot-1.png";
import { api } from "../utils/axiosConfig";

function Content() {

  const [question, setQuestion] = useState("");

  const [messages, setMessages] = useState([]);

  const [chatHistory, setChatHistory] = useState([]);

  const [search, setSearch] = useState("");

  // FETCH CHAT HISTORY
  const fetchChatHistory = async () => {

    try {

      const response =
        await api.get("/api/chat/chatHistory");

      setChatHistory(response.data.chats);

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {

    fetchChatHistory();

  }, []);

  // ASK QUESTION
  const askQuestion = async () => {

    if (!question.trim()) return;

    // USER MESSAGE
    const userMessage = {
      type: "user",
      text: question
    };

    // ADD USER MESSAGE
    setMessages(prev => [
      ...prev,
      userMessage,
      {
        type: "bot",
        text: "",
        sources: []
      }
    ]);

    const currentQuestion = question;

    setQuestion("");

    try {

      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_API}/api/chat/ask`,
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json"
          },

          credentials: "include",

          body: JSON.stringify({
            question: currentQuestion
          })
        }
      );

      const reader =
        response.body.getReader();

      const decoder =
        new TextDecoder();

      let fullAnswer = "";

      let sources = [];

      while (true) {

        const { done, value } =
          await reader.read();

        if (done) break;

        const chunk =
          decoder.decode(value);

        const lines = chunk
          .split("\n")
          .filter(line =>
            line.startsWith("data:")
          );

        for (const line of lines) {

          const json = JSON.parse(
            line.replace("data: ", "")
          );

          // SOURCES
          if (json.sources) {

            sources = json.sources;
          }

          // DONE
          if (json.done) {

            fetchChatHistory();

            return;
          }

          // ANSWER TEXT
          if (json.text) {

            fullAnswer += json.text;

            setMessages(prev => {

              const updated = [...prev];

              updated[
                updated.length - 1
              ] = {
                type: "bot",
                text: fullAnswer,
                sources
              };

              return updated;
            });
          }
        }
      }

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <div className="flex h-screen overflow-hidden">

      {/* SIDEBAR */}

      <div className="w-1/5 border-r border-gray-300 p-5 bg-white">

        <button
          type="button"
          className="bg-blue-600 text-white w-full py-2 rounded-lg font-semibold cursor-pointer"
          onClick={() => setMessages([])}
        >
          + New Chat
        </button>

        {/* SEARCH */}

        <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 mt-5">
          <IoSearchSharp />

          <input
            type="text"
            placeholder="Search Conversations"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="outline-none text-sm w-full"
          />
        </div>

        {/* HISTORY */}

        <div className="mt-5 flex flex-col gap-3 overflow-y-auto h-[80vh]">

          {chatHistory
            .filter(chat =>
              chat.question
                .toLowerCase()
                .includes(
                  search.toLowerCase()
                )
            )
            .map(chat => (

              <div
                key={chat._id}
                className="bg-gray-100 hover:bg-gray-200 transition p-3 rounded-lg cursor-pointer"
              >
                <p className="text-sm font-medium line-clamp-2">
                  {chat.question}
                </p>
              </div>
            ))}
        </div>
      </div>

      {/* CHAT AREA */}

      <div className="w-4/5 flex flex-col justify-between bg-gray-50">

        {/* EMPTY SCREEN */}

        {messages.length === 0 ? (

          <div className="flex flex-col justify-center items-center h-full">

            <h1 className="text-4xl font-bold text-center leading-relaxed">
              Hi,
              <span className="text-sky-500">
                {" "}User
              </span>

              <br />

              How can I help you?
            </h1>

            <img
              src={chatbot}
              alt=""
              className="w-60 mt-10"
            />
          </div>

        ) : (

          // CHAT MESSAGES

          <div className="flex-1 overflow-y-auto px-10 py-8 flex flex-col gap-6">

            {messages.map((msg, index) => (

              <div
                key={index}
                className={`flex ${
                  msg.type === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >

                <div
                  className={`max-w-[70%] rounded-2xl px-5 py-3 shadow-md ${
                    msg.type === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-white text-black"
                  }`}
                >

                  <div className="flex items-center gap-2 mb-2">

                    {msg.type === "user"
                      ? <FaRegUserCircle />
                      : <BsRobot />}

                    <span className="font-semibold">
                      {msg.type === "user"
                        ? "You"
                        : "AI"}
                    </span>
                  </div>

                  <p className="whitespace-pre-wrap">
                    {msg.text}
                  </p>

                  {/* SOURCES */}

                  {msg.sources?.length > 0 && (

                    <div className="mt-4">

                      <p className="font-semibold text-sm mb-2">
                        Sources
                      </p>

                      <div className="flex flex-col gap-2">

                        {msg.sources.map(
                          (source, idx) => (

                            <div
                              key={idx}
                              className="border rounded-lg p-2 text-sm bg-gray-100 cursor-pointer hover:bg-gray-200"
                              onClick={() =>
                                window.open(
                                  `${source.pdfUrl}#page=${source.page}`,
                                  "_blank"
                                )
                              }
                            >
                              <p>
                                <span className="font-semibold">
                                  {source.documentName}
                                </span>

                                {" "}— Page {source.page}
                              </p>

                              <p className="line-clamp-2 text-gray-600">
                                {source.text}
                              </p>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* INPUT */}

        <div className="p-5 border-t border-gray-300 bg-white">

          <div className="relative flex items-center">

            <input
              type="text"
              value={question}
              onChange={(e) =>
                setQuestion(e.target.value)
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  askQuestion();
                }
              }}
              placeholder="Ask anything..."
              className="w-full border border-gray-300 rounded-xl py-3 px-5 pr-14 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />

            <IoSendSharp
              onClick={askQuestion}
              className="absolute right-5 text-2xl text-sky-500 cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Content;