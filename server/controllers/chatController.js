
import mongoose from "mongoose";
import Chatbot from "../models/chatbot.js";
import generateAIResponse from "../services/geminiService.js";

export const sendMessage = async (req, res) => {
  try {
    const { chatbotId } = req.params;
    const { message } = req.body;

    // 1. Validate chatbot ID
    if (!mongoose.isValidObjectId(chatbotId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid chatbot ID"
      });
    }

    // 2. Validate user message
    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Message is required"
      });
    }

    // 3. Find chatbot belonging to logged-in user
    const chatbot = await Chatbot.findOne({
      _id: chatbotId,
      userId: req.user.id
    });

    if (!chatbot) {
      return res.status(404).json({
        success: false,
        message: "Chatbot not found"
      });
    }


    // 4. Send message with chatbot-specific instructions
    const reply = await generateAIResponse(
      chatbot.systemPrompt,
      message.trim()
    );


    // 5. Return AI response
    res.status(200).json({
      success: true,
      chatbot: {
        id: chatbot._id,
        name: chatbot.name,
        role: chatbot.role
      },
      userMessage: message,
      reply
    });

  } catch (error) {
    console.error("Chat error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to generate AI response. Please try again."
    });
  }
};
