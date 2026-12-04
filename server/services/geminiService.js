
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;
const model = process.env.GEMINI_MODEL;

if (!apiKey) {
  throw new Error("GEMINI_API_KEY is missing from .env");
}

if (!model) {
  throw new Error("GEMINI_MODEL is missing from .env");
}

const ai = new GoogleGenAI({ apiKey });

const generateAIResponse = async (systemPrompt, messages) => {
  try {
    if (!messages) {
      throw new Error("Message content is missing");
    }

    let contents;

    if (typeof messages === "string") {
      if (!messages.trim()) {
        throw new Error("Message cannot be empty");
      }

      contents = messages.trim();
    } else if (Array.isArray(messages)) {
      contents = messages
        .filter(
          (msg) =>
            msg &&
            typeof msg.content === "string" &&
            msg.content.trim()
        )
        .map((msg) => ({
          role: msg.role === "assistant" ? "model" : "user",
          parts: [{ text: msg.content.trim() }]
        }));

      if (contents.length === 0) {
        throw new Error("No valid messages found");
      }
    } else {
      throw new Error("Messages must be a string or an array");
    }

    console.log("Selected Gemini Model:", model);
    console.log("Gemini input:", contents);

    const response = await ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.5
      }
    });

    return response.text;

  } catch (error) {
    console.error("Gemini Service Error:", {
      status: error.status,
      message: error.message
    });

    throw error;
  }
};

export default generateAIResponse;
