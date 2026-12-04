
import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {
  createConversation,
  getConversations,
  getConversationById,
  sendConversationMessage,
  deleteConversation,
  renameConversation
} from "../controllers/conversationController.js";

const router = express.Router();

router.use(authMiddleware);

// Create a conversation for a chatbot
router.post("/chatbot/:chatbotId", createConversation);

// Get all conversations of a chatbot
router.get("/chatbot/:chatbotId", getConversations);

// Get a particular conversation
router.get("/:conversationId", getConversationById);

// Send a message in a conversation
router.post("/:conversationId/message", sendConversationMessage);

// delete conversation 
router.delete("/:conversationId", deleteConversation);

//rename
router.put("/:conversationId/rename", renameConversation);

export default router;
