
import React, { useEffect, useRef, useState } from "react";
import MessageBubble from "./MessageBubble";

const ChatWindow = ({
  conversation,
  onSendMessage,
  sending
}) => {

  const [message, setMessage] = useState("");

  const bottomRef = useRef(null);

  // Automatically scroll to the latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [conversation?.messages, sending]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!message.trim() || sending || !conversation) {
      return;
    }

    onSendMessage(message.trim());

    setMessage("");
  };

 return (
  <div className="h-full min-h-0 flex flex-col min-w-0 bg-[#080d1b]">

    {/* Chat Header */}
    <div className="px-3 sm:px-6 py-4 border-b border-gray-800 shrink-0">

      <h2 className="text-base sm:text-xl font-semibold truncate">
        {conversation?.title || "New Conversation"}
      </h2>

      <p className="text-gray-500 text-xs sm:text-sm mt-1">
        Chat with your specialized AI assistant.
      </p>

    </div>

    {/* Messages */}
    <div className="flex-1 min-h-0 overflow-y-auto px-3 sm:px-6 py-4">

      {!conversation ? (

        <div className="h-full flex items-center justify-center text-center">

          <div>
            <div className="text-4xl sm:text-5xl mb-4">🤖</div>

            <h2 className="text-lg sm:text-xl font-semibold">
              Start a conversation
            </h2>

            <p className="text-gray-400 text-sm mt-2">
              Create a new conversation to start chatting.
            </p>
          </div>

        </div>

      ) : conversation.messages?.length === 0 ? (

        <div className="h-full flex items-center justify-center text-center">

          <div>
            <div className="text-4xl sm:text-5xl mb-4">👋</div>

            <h2 className="text-lg sm:text-xl font-semibold">
              Hello! How can I help you?
            </h2>

            <p className="text-gray-400 text-sm mt-2">
              Send your first message below.
            </p>
          </div>

        </div>

      ) : (

        conversation.messages?.map((msg, index) => (

          <MessageBubble
            key={msg._id || index}
            message={msg}
          />

        ))

      )}

      {sending && (
        <div className="text-indigo-400 text-sm mb-4">
          AI is thinking...
        </div>
      )}

      <div ref={bottomRef} />

    </div>

    {/* Message Input */}
    <form
      onSubmit={handleSubmit}
      className="p-3 sm:p-5 border-t border-gray-800 shrink-0"
    >

      <div className="max-w-4xl mx-auto flex gap-2 sm:gap-3">

        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={
            conversation
              ? "Ask something..."
              : "Create a conversation first"
          }
          disabled={!conversation || sending}
          className="flex-1 min-w-0 bg-[#111827] border border-gray-700 rounded-xl px-3 sm:px-5 py-3 sm:py-4 text-white text-sm sm:text-base outline-none focus:border-indigo-500 disabled:opacity-50"
        />

        <button
          type="submit"
          disabled={!message.trim() || !conversation || sending}
          className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 px-4 sm:px-6 rounded-xl font-medium text-sm sm:text-base"
        >
          Send
        </button>

      </div>

    </form>

  </div>
);
};

export default ChatWindow;
