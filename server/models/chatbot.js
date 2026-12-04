
import mongoose from "mongoose";

const chatbotSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    name: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      default: ""
    },

    role: {
      type: String,
      required: true,
      trim: true
    },

    allowedTopics: {
      type: [String],
      default: []
    },

    systemPrompt: {
      type: String,
      required: true
    },

    refusalMessage: {
      type: String,
      default: "I can only help with my assigned work."
    },

    model: {
      type: String,
      default: "gemini"
    }
  },
  { timestamps: true }
);

const Chatbot = mongoose.model("Chatbot", chatbotSchema);

export default Chatbot;
