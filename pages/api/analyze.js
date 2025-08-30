import { GoogleGenerativeAI } from "@google/generative-ai";

// In-memory storage
let analysisHistory = [];

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { text, texts } = req.body;

    if (!text && !texts) {
      return res.status(400).json({ error: "Text or texts array required" });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: "API configuration error",
        details: "GEMINI_API_KEY not configured",
      });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({
      model: "models/gemini-1.5-flash",
    });

    const inputTexts = texts || [text];
    const results = [];

    for (const inputText of inputTexts) {
      try {
        // 🔥 STRONG Prompt
        const prompt = `
You are a strict multilingual sentiment analyzer.
Analyze the sentiment of the given text.

Rules:
- If text contains praise, positive words (good, nice, excellent, love, happy, amazing, awesome, great, etc.) → sentiment = "Positive".
- If text contains criticism, negative words (bad, hate, horrible, sad, terrible, angry, worst, etc.) → sentiment = "Negative".
- If text is unclear, very short with no sentiment → sentiment = "Neutral".
- Confidence must be HIGH (70-100) if any clear positive or negative word is present.
- Always reply in JSON only.

JSON format:
{
  "detectedLanguage": "English name of language",
  "translatedText": "English translation (or same if already English)",
  "sentiment": "Positive | Negative | Neutral",
  "confidence": number (0-100),
  "insight": "Short 1-2 sentence summary about sentiment."
}

Text: "${inputText}"
        `;

        const result = await model.generateContent(prompt);
        const generatedText = result.response.text();

        // Extract JSON
        let analysisResult;
        const jsonMatch = generatedText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          analysisResult = JSON.parse(jsonMatch[0]);
        } else {
          throw new Error("No JSON found in response");
        }

        const finalResult = {
          id: Date.now() + Math.random(),
          originalText: inputText,
          detectedLanguage: analysisResult.detectedLanguage || "Unknown",
          translatedText: analysisResult.translatedText || inputText,
          sentiment: analysisResult.sentiment || "Neutral",
          confidence: Number(analysisResult.confidence) || 75,
          insight: analysisResult.insight || "Sentiment analysis done.",
          timestamp: new Date().toISOString(),
        };

        results.push(finalResult);
        analysisHistory.push(finalResult);
        if (analysisHistory.length > 100) {
          analysisHistory = analysisHistory.slice(-100);
        }
      } catch (err) {
        results.push({
          id: Date.now() + Math.random(),
          originalText: inputText,
          detectedLanguage: "English",
          translatedText: inputText,
          sentiment: "Neutral",
          confidence: 50,
          insight: "Unable to analyze sentiment accurately.",
          timestamp: new Date().toISOString(),
          error: true,
        });
      }
    }

    // Summary
    const summary = {
      total: results.length,
      positive: results.filter((r) => r.sentiment === "Positive").length,
      negative: results.filter((r) => r.sentiment === "Negative").length,
      neutral: results.filter((r) => r.sentiment === "Neutral").length,
      avgConfidence:
        results.reduce((sum, r) => sum + r.confidence, 0) / results.length,
    };

    res.status(200).json({
      results: results.length === 1 ? results[0] : results,
      summary: results.length > 1 ? summary : null,
    });
  } catch (error) {
    res.status(500).json({
      error: "Sentiment Analysis Failed",
      details: error.message,
    });
  }
}
