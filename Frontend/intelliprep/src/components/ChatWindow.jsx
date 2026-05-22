// components/ChatWindow.jsx

import axios from "axios";
import { useState } from "react";
import {Plus , FileText , Image , File ,X } from "lucide-react"

import ChatMessages from "./ChatMessages";

export default function ChatWindow() {

  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  async function fetchAnswer() {

    if (!question.trim()) return;

    const currentQuestion = question;

    // User Message
    const userMessage = {
      role: "user",
      content: currentQuestion,
    };

    setMessages((prev) => [...prev, userMessage]);

    setQuestion("");

    try {

      setLoading(true);

      const response = await axios.post(
        "http://localhost:8080/api/chat",
        {
          question: currentQuestion,
        }
      );

      // AI Message
      const aiMessage = {
        role: "assistant",
        content: response.data.response,
      };

      setMessages((prev) => [...prev, aiMessage]);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }
  }

  return (

    <main className="h-full flex flex-col bg-[#212121] text-white">

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto">

        <div className="max-w-3xl mx-auto px-4 py-8 min-h-full flex flex-col">

          {/* Empty State */}
          {messages.length === 0 && (

            <div className="flex-1 flex items-center justify-center">

              <h1 className="text-5xl font-semibold text-gray-300 text-center">
                What can I help with?
              </h1>

            </div>
          )}

          {/* Messages */}
          <div className="flex flex-col gap-6 pb-40">

            <ChatMessages messages={messages} />

            {loading && (
              <div className="text-gray-400 animate-pulse">
                Thinking...
              </div>
            )}

          </div>

        </div>

      </div>

      {/* Input Area */}
      <div className="shrink-0 px-6 pb-6 bg-[#212121]">

        <div className="max-w-3xl mx-auto">

          <div className="bg-[#2f2f2f] rounded-3xl border border-[#444] px-4 py-3 shadow-2xl">

            <div className="flex items-end gap-3">

              {/* Plus */}
              <button className="text-gray-400 hover:text-white transition pb-2 text-xl">
                +
              </button>

              {/* Textarea */}
              <textarea
                rows={1}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Message Intelli"
                className="flex-1 bg-transparent resize-none outline-none text-[15px] text-white placeholder:text-gray-400 max-h-40 overflow-y-auto py-2"
              />

              {/* Send */}
              <button
                onClick={fetchAnswer}
                disabled={loading}
                className="bg-white text-black w-10 h-10 rounded-full flex items-center justify-center hover:scale-105 transition font-bold disabled:opacity-50"
              >
                ↑
              </button>

            </div>

          </div>

          <p className="text-center text-xs text-gray-500 mt-3">
            Intelli can make mistakes. Check important info.
          </p>

        </div>

      </div>

    </main>
  );
}