import React from "react";
import MarkdownMessage from "./MarkdownMessage";

const MessageBubble = ({ message }) => {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex mb-5 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
     <div
  className={`min-w-0 max-w-[90%] sm:max-w-[85%] rounded-2xl px-3 sm:px-5 py-3 overflow-hidden ${
    isUser
      ? "bg-indigo-600 text-white rounded-br-none"
      : "bg-[#1e293b] text-gray-200 rounded-bl-none"
  }`}
>
        <p className="text-xs font-semibold mb-2 opacity-70">
          {isUser ? "You" : "AI Assistant"}
        </p>

        {isUser ? (
          <p className="text-sm leading-7 whitespace-pre-wrap break-words">
            {message.content}
          </p>
        ) : (
          <MarkdownMessage content={message.content} />
        )}

      </div>
    </div>
  );
};

export default MessageBubble;