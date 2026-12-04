import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { sendMessage } from "../controllers/chatController.js";

const router = express.Router();

// All chat requests require authentication
router.use(authMiddleware);

// Send message to a particular chatbot
router.post("/:chatbotId/message", sendMessage);

export default router;