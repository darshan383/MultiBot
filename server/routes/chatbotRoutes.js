import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import { createChatbot, deleteChatbot, getChatbotById, getChatbots, updateChatbot } from "../controllers/chatbotController.js";

const router=express.Router();

router.use(authMiddleware); // for all routes below it requires login 

router.post("/", createChatbot);
router.get("/",getChatbots);
router.get("/:id",getChatbotById);
router.put("/:id",updateChatbot);
router.delete("/:id",deleteChatbot);

export default router;