// geminiClient.js
import dotenv from 'dotenv';
dotenv.config();
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Puedes usar el modelo Gemini Pro
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

export { model };
