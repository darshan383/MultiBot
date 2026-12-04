import React from "react";

const ConversationSidebar = ({
  conversations,
  activeConversation,
  onNewChat,
  onSelectConversation,
  onDeleteConversation,
  onRenameConversation,
  onClose
}) => {
  return (
    <aside className="w-full h-full bg-[#111827] border-r border-gray-800 flex flex-col min-h-0">

      {/* Sidebar Header */}
      <div className="p-4 border-b border-gray-800 flex items-center justify-between gap-2">

        <h2 className="text-white font-semibold">
          Conversations
        </h2>

        {/* Mobile close button */}
        <button
          onClick={onClose}
          className="md:hidden text-gray-400 hover:text-white text-xl px-2"
          aria-label="Close conversations"
        >
          ×
        </button>

      </div>

      {/* New Chat */}
      <div className="p-4 border-b border-gray-800">
        <button
          onClick={onNewChat}
          className="w-full bg-indigo-600 hover:bg-indigo-500 py-3 rounded-lg text-sm font-medium"
        >
          + New Chat
        </button>
      </div>

      {/* Conversation List */}
      <div className="flex-1 min-h-0 overflow-y-auto p-3">

        <h3 className="text-gray-400 text-xs uppercase mb-3">
          Your Conversations
        </h3>

        {conversations.map((conversation) => (

          <div
            key={conversation._id}
            className={`flex items-center gap-2 mb-2 rounded-lg ${
              activeConversation?._id === conversation._id
                ? "bg-indigo-600/20 border border-indigo-500"
                : "hover:bg-gray-800"
            }`}
          >

            <button
              onClick={() =>
                onSelectConversation(conversation._id)
              }
              className="flex-1 min-w-0 text-left p-3"
            >
              <p className="text-sm truncate">
                {conversation.title}
              </p>
            </button>

            <div className="flex items-center gap-1 shrink-0">

              <button
                onClick={() =>
                  onRenameConversation(conversation)
                }
                className="text-blue-400 hover:text-blue-300 p-2"
                title="Rename conversation"
                aria-label="Rename conversation"
              >
                ✏️
              </button>

              <button
                onClick={() =>
                  onDeleteConversation(conversation._id)
                }
                className="text-red-400 hover:text-red-300 p-2"
                title="Delete conversation"
                aria-label="Delete conversation"
              >
                🗑
              </button>

            </div>

          </div>

        ))}

        {conversations.length === 0 && (
          <p className="text-gray-500 text-sm text-center mt-6">
            No conversations yet.
          </p>
        )}

      </div>

    </aside>
  );
};

export default ConversationSidebar;