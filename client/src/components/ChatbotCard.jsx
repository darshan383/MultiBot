
import React from "react";

const ChatbotCard = ({ chatbot, onOpen, onDelete }) => {
  return (
    <div className="bg-[#111827] border border-gray-800 rounded-xl p-5 hover:border-indigo-500/50 transition">

      <div className="flex justify-between items-start">

        <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-2xl">
          🤖
        </div>

        <button
          onClick={() => onDelete(chatbot._id)}
          className="text-red-400 hover:text-red-300 text-sm"
        >
          Delete
        </button>

      </div>

      <h2 className="text-xl font-semibold mt-4">
        {chatbot.name}
      </h2>

      <p className="text-gray-400 text-sm mt-2">
        {chatbot.description || chatbot.role}
      </p>

      <div className="flex flex-wrap gap-2 mt-4">
        {chatbot.allowedTopics?.map((topic, index) => (
          <span
            key={index}
            className="bg-indigo-500/10 text-indigo-300 text-xs px-3 py-1 rounded-full"
          >
            {topic}
          </span>
        ))}
      </div>

      <button
        onClick={() => onOpen(chatbot)}
        className="w-full mt-6 bg-indigo-600 hover:bg-indigo-500 py-2.5 rounded-lg font-medium transition"
      >
        Open Chatbot →
      </button>

    </div>
  );
};

export default ChatbotCard;
