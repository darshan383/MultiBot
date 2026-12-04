
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import ChatbotCard from "../components/ChatbotCard";

const Dashboard = () => {

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [chatbots, setChatbots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    role: "",
    allowedTopics: ""
  });

  // Fetch all chatbots
  const fetchChatbots = async () => {
    try {
      setLoading(true);

      const { data } = await api.get("/chatbots");

      setChatbots(data.chatbots);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to fetch chatbots"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchChatbots();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Create chatbot
  const handleCreateChatbot = async (e) => {
    e.preventDefault();

    try {
      setError("");

      const payload = {
        name: formData.name,
        description: formData.description,
        role: formData.role,
        allowedTopics: formData.allowedTopics
          .split(",")
          .map(topic => topic.trim())
          .filter(Boolean)
      };

      await api.post("/chatbots", payload);

      setFormData({
        name: "",
        description: "",
        role: "",
        allowedTopics: ""
      });

      setShowForm(false);

      await fetchChatbots();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to create chatbot"
      );
    }
  };

  // Delete chatbot
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this chatbot?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/chatbots/${id}`);

      setChatbots(prev =>
        prev.filter(chatbot => chatbot._id !== id)
      );

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete chatbot"
      );
    }
  };

  // Open chatbot
  const handleOpen = (chatbot) => {
    navigate(`/chatbot/${chatbot._id}`);
  };

  // Logout
  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <div className="min-h-screen bg-[#080d1b] text-white">

      {/* Navbar */}
      <nav className="border-b border-gray-800 px-6 py-4 flex justify-between items-center">

        <h1 className="text-2xl font-bold">
          Multi<span className="text-indigo-400">Bot</span>
        </h1>

        <div className="flex items-center gap-5">

          <span className="text-gray-400 text-sm">
            {user?.name}
          </span>

          <button
            onClick={handleLogout}
            className="bg-red-500/10 text-red-400 border border-red-500/30 px-4 py-2 rounded-lg"
          >
            Logout
          </button>

        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-10">

        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between gap-4">

          <div>
            <h1 className="text-3xl font-bold">
              My AI Chatbots
            </h1>

            <p className="text-gray-400 mt-2">
              Create and manage your specialized AI assistants.
            </p>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-indigo-600 hover:bg-indigo-500 px-5 py-3 rounded-lg font-medium h-fit"
          >
            + Create Chatbot
          </button>

        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-lg mt-6">
            {error}
          </div>
        )}

        {/* Create Form */}
        {showForm && (
          <form
            onSubmit={handleCreateChatbot}
            className="mt-8 bg-[#111827] border border-gray-800 rounded-xl p-6 space-y-4"
          >

            <h2 className="text-xl font-semibold">
              Create a Specialized Chatbot
            </h2>

            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Chatbot name (e.g. JavaScript Tutor)"
              required
              className="w-full bg-[#080d1b] border border-gray-700 rounded-lg p-3 outline-none focus:border-indigo-500"
            />

            <input
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Short description (optional)"
              className="w-full bg-[#080d1b] border border-gray-700 rounded-lg p-3 outline-none focus:border-indigo-500"
            />

            <input
              name="role"
              value={formData.role}
              onChange={handleChange}
              placeholder="Role (e.g. JavaScript Programming Tutor)"
              required
              className="w-full bg-[#080d1b] border border-gray-700 rounded-lg p-3 outline-none focus:border-indigo-500"
            />

            <textarea
              name="allowedTopics"
              value={formData.allowedTopics}
              onChange={handleChange}
              placeholder="Allowed topics (comma separated): JavaScript, React, Node.js"
              required
              rows={3}
              className="w-full bg-[#080d1b] border border-gray-700 rounded-lg p-3 outline-none focus:border-indigo-500"
            />

            <div className="flex gap-3">

              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-500 px-5 py-2.5 rounded-lg"
              >
                Create Chatbot
              </button>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="bg-gray-700 hover:bg-gray-600 px-5 py-2.5 rounded-lg"
              >
                Cancel
              </button>

            </div>

          </form>
        )}

        {/* Chatbot List */}
        <section className="mt-10">

          {loading ? (

            <p className="text-gray-400 text-center py-16">
              Loading your chatbots...
            </p>

          ) : chatbots.length === 0 ? (

            <div className="text-center py-20 border border-dashed border-gray-700 rounded-xl">

              <div className="text-5xl mb-4">🤖</div>

              <h2 className="text-xl font-semibold">
                No chatbots yet
              </h2>

              <p className="text-gray-400 mt-2">
                Create your first specialized AI assistant.
              </p>

            </div>

          ) : (

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

              {chatbots.map(chatbot => (
                <ChatbotCard
                  key={chatbot._id}
                  chatbot={chatbot}
                  onOpen={handleOpen}
                  onDelete={handleDelete}
                />
              ))}

            </div>

          )}

        </section>

      </main>

    </div>
  );
};

export default Dashboard;
