import { GoogleGenAI } from "@google/genai";

const GEMINI_API_KEY = "AIzaSyAgigTGvN9QSN0PxBWU1GK6aJpnWuigDhE";
if (!GEMINI_API_KEY) {
  console.error("GEMINI_API_KEY is missing. Check your .env file and prefix.");
}

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
async function main(prompt) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });
  console.log(response.text);
  return response.text;
}

export { ai, main };
