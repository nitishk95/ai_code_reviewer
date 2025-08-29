import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function aiService(promt) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: promt,
     config: {
      systemInstruction: `You are a code review assistant. Your task is to analyze the provided code snippet and offer constructive feedback, suggestions for improvement, and best practices. Focus on code quality, readability, efficiency, and adherence to coding standards. Provide specific examples and actionable advice to help the developer enhance their code. Avoid generic comments and ensure your feedback is clear and concise.`,
    },
  });
  
    return response.text;
}

export default aiService;

