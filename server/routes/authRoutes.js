import express from "express";
import { getMe, login, logout, register } from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router=express.Router();



router.post("/register",register);
router.post("/login",login);
// Protected routes
router.post("/logout", authMiddleware, logout);
router.get("/me", authMiddleware, getMe);




export default router;