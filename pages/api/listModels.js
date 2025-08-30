import { GoogleGenerativeAI } from "@google/generative-ai";

export default async function handler(req, res) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: "API configuration error",
        details: "GEMINI_API_KEY environment variable is not configured",
      });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const models = await genAI.listModels();

    res.status(200).json({ models });
  } catch (error) {
    console.error("Error listing models:", error);
    res.status(500).json({
      error: "Failed to list models",
      details: error.message,
    });
  }
}
