
import React, { useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import api from "../services/api.js";

import ConversationSidebar from "../components/ConversationSidebar.jsx";
import ChatWindow from "../components/ChatWindow.jsx";

const ChatbotPage = () => {

  const { chatbotId } = useParams();

  const navigate = useNavigate();

  const [chatbot, setChatbot] = useState(null);

  const [conversations, setConversations] = useState([]);

  const [activeConversation, setActiveConversation] = useState(null);

  const [loading, setLoading] = useState(true);

  const [sending, setSending] = useState(false);

  const [error, setError] = useState("");

  const [showSidebar, setShowSidebar] = useState(false);

  const handleRenameConversation = async (conversation) => {
  const newTitle = window.prompt(
    "Enter a new conversation title:",
    conversation.title
  );

  if (!newTitle || !newTitle.trim()) return;

  try {
    const { data } = await api.put(
      `/conversations/${conversation._id}/rename`,
      {
        title: newTitle.trim()
      }
    );

    setConversations((prev) =>
      prev.map((item) =>
        item._id === conversation._id
          ? data.conversation
          : item
      )
    );

    if (activeConversation?._id === conversation._id) {
      setActiveConversation(data.conversation);
    }

  } catch (err) {
    setError(
      err.response?.data?.message || "Unable to rename conversation"
    );
  }
};




  const handleDeleteConversation = async (conversationId) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this conversation?"
  );

  if (!confirmDelete) return;

  try {
    await api.delete(`/conversations/${conversationId}`);

    setConversations((prev) =>
      prev.filter((conversation) =>
        conversation._id !== conversationId
      )
    );

    if (activeConversation?._id === conversationId) {
      setActiveConversation(null);
    }

  } catch (err) {
    setError(
      err.response?.data?.message || "Unable to delete conversation"
    );
  }
};

  // Fetch chatbot and its conversations
  const fetchChatbotData = async () => {

    try {

      setLoading(true);
      setError("");

      const [chatbotResponse, conversationResponse] =
        await Promise.all([
          api.get(`/chatbots/${chatbotId}`),
          api.get(`/conversations/chatbot/${chatbotId}`)
        ]);

      setChatbot(chatbotResponse.data.chatbot);

      setConversations(
        conversationResponse.data.conversations
      );

    } catch (err) {

      setError(
        err.response?.data?.message ||
        "Unable to load chatbot"
      );

    } finally {

      setLoading(false);

    }
  };

  // Fetch data when chatbot ID changes
  useEffect(() => {

    setChatbot(null);
    setConversations([]);
    setActiveConversation(null);

    fetchChatbotData();

  }, [chatbotId]);

  // Create new conversation
  const handleNewChat = async () => {

    try {

      setError("");

      const { data } = await api.post(
        `/conversations/chatbot/${chatbotId}`
      );

      setConversations(prev => [
        data.conversation,
        ...prev
      ]);

      setActiveConversation(data.conversation);

    } catch (err) {

      setError(
        err.response?.data?.message ||
        "Unable to create conversation"
      );

    }
  };

  // Select previous conversation
  const handleSelectConversation = async (conversationId) => {

    try {

      setError("");

      const { data } = await api.get(
        `/conversations/${conversationId}`
      );

      setActiveConversation(data.conversation);

    } catch (err) {

      setError(
        err.response?.data?.message ||
        "Unable to load conversation"
      );

    }
  };

  // Send message to Gemini
  const handleSendMessage = async (message) => {

    if (!activeConversation || sending) {
      return;
    }

    try {

      setSending(true);
      setError("");

      const { data } = await api.post(
        `/conversations/${activeConversation._id}/message`,
        {
          message
        }
      );

      // Update active conversation
      setActiveConversation(data.conversation);

      // Update conversation list
      setConversations(prev =>
        prev.map(conversation =>
          conversation._id === data.conversation._id
            ? data.conversation
            : conversation
        ).sort(
          (a, b) =>
            new Date(b.updatedAt) - new Date(a.updatedAt)
        )
      );

    } catch (err) {

      setError(
        err.response?.data?.message ||
        "Unable to send message"
      );

    } finally {

      setSending(false);

    }
  };

  if (loading) {

    return (
      <div className="min-h-screen bg-[#080d1b] flex items-center justify-center text-gray-400">
        Loading chatbot...
      </div>
    );

  }

  if (!chatbot) {

    return (
      <div className="min-h-screen bg-[#080d1b] flex flex-col items-center justify-center text-white">

        <h2 className="text-xl font-semibold">
          {error || "Chatbot not found"}
        </h2>

        <button
          onClick={() => navigate("/dashboard")}
          className="mt-5 bg-indigo-600 px-5 py-2 rounded-lg"
        >
          Back to Dashboard
        </button>

      </div>
    );

  }

  return (

    <div className="h-screen bg-[#080d1b] text-white flex flex-col">

      {/* Top Navbar */}
    <nav className="h-16 shrink-0 border-b border-gray-800 px-3 sm:px-5 flex items-center justify-between">

  <div className="flex items-center gap-2 sm:gap-4">

    {/* Mobile menu button */}
    <button
      onClick={() => setShowSidebar(true)}
      className="md:hidden p-2 rounded-lg hover:bg-gray-800"
      aria-label="Open conversations"
    >
      ☰
    </button>

    <button
      onClick={() => navigate("/dashboard")}
      className="text-gray-400 hover:text-white text-sm sm:text-base"
    >
      ← <span className="hidden sm:inline">Dashboard</span>
    </button>

    <div className="h-6 w-px bg-gray-700 hidden sm:block"></div>

    <div className="min-w-0">
      <h1 className="font-semibold truncate text-sm sm:text-base">
        {chatbot.name}
      </h1>

      <p className="text-xs text-gray-500 truncate">
        {chatbot.role}
      </p>
    </div>

  </div>

  <span className="text-xs bg-green-500/10 text-green-400 px-2 sm:px-3 py-1 rounded-full shrink-0">
    AI Assistant
  </span>

</nav>

      {/* Error Message */}
      {error && (
        <div className="shrink-0 bg-red-500/10 border-b border-red-500/30 text-red-400 px-5 py-3 text-sm">
          {error}
        </div>
      )}

     {/* Main Workspace */}
<div className="flex flex-1 min-h-0 overflow-hidden relative">

  {/* Mobile backdrop */}
  {showSidebar && (
    <div
      className="fixed inset-x-0 top-16 bottom-0 bg-black/60 z-40 md:hidden"
      onClick={() => setShowSidebar(false)}
    />
  )}

  {/* Responsive Sidebar */}
  <div
    className={`
      fixed top-16 bottom-0 left-0 z-50
      w-72 max-w-[85vw]
      bg-[#111827]
      transform transition-transform duration-300
      ${showSidebar ? "translate-x-0" : "-translate-x-full"}

      md:static md:translate-x-0
      md:w-72 md:shrink-0
    `}
  >
    <ConversationSidebar
      conversations={conversations}
      activeConversation={activeConversation}
      onNewChat={handleNewChat}
      onSelectConversation={(id) => {
        handleSelectConversation(id);
        setShowSidebar(false);
      }}
      onDeleteConversation={handleDeleteConversation}
      onRenameConversation={handleRenameConversation}
      onClose={() => setShowSidebar(false)}
    />
  </div>

  {/* Chat Window */}
  <main className="flex-1 min-w-0 min-h-0 overflow-hidden">

    <ChatWindow
      conversation={activeConversation}
      onSendMessage={handleSendMessage}
      sending={sending}
    />

  </main>

</div>

    </div>

  );

};

export default ChatbotPage;

