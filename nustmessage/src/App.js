import React, { useState, useEffect } from "react";
import { io } from "socket.io-client";

const socket = io("http://10.7.78.44:5000");

function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.on("receive_message", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      socket.off("receive_message");
    };
  }, []);

  const sendMessage = () => {
    if (message.trim() === "") return;
    socket.emit("send_message", message);
    setMessages((prev) => [...prev, message]);
    setMessage("");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-black text-white p-6">
      <div className="w-full max-w-md bg-gray-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        <div className="bg-blue-600 py-4 text-center font-semibold text-lg">
          NUST Prototype Chat 
        </div>

        <div className="flex-1 p-4 overflow-y-auto space-y-2">
          {messages.length === 0 ? (
            <p className="text-gray-400 text-center">No messages yet...</p>
          ) : (
            messages.map((msg, i) => (
              <p
                key={i}
                className={`px-3 py-2 rounded-lg w-fit max-w-[80%] ${
                  i % 2 === 0
                    ? "bg-blue-500 text-white self-end ml-auto"
                    : "bg-gray-700 text-gray-200"
                }`}
              >
                {msg}
              </p>
            ))
          )}
        </div>

        <div className="flex items-center border-t border-gray-700 p-3 bg-gray-900">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Type a message..."
            className="flex-1 bg-gray-800 text-white rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={sendMessage}
            className="ml-3 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition font-semibold"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
