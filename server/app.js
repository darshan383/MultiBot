import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/authRoutes.js"
import chatbotRoutes from "./routes/chatbotRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import conversationRoutes from "./routes/conversationRoutes.js";

const app=express();


app.use(express.json());

const allowedOrigin = (
  process.env.CLIENT_URL || "http://localhost:5173"
).trim();

console.log("CLIENT_URL:", JSON.stringify(allowedOrigin));

app.use(cors({
  origin: allowedOrigin,
  credentials: true
}));

app.use(cookieParser());

app.use("/api/auth",authRoutes);
app.use("/api/chatbots", chatbotRoutes);
app.use("/api/chats", chatRoutes);
app.use("/api/conversations", conversationRoutes);


app.get("/",(req,res)=>{
    res.status(200).json({
        success:true,
        message:"Multiple chatbot API is running"
    });
})

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "MultiBot backend is healthy"
  });
});


export default app;
