import { GoogleGenerativeAI } from "@google/generative-ai";
import { GEMINI_API_KEY } from "@env";

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

export async function getFashionIdea(prompt) {
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const res = await model.generateContent(`
    You are a fashion design assistant.
    Based on this request: "${prompt}"
    Respond in JSON with:
    {
      "styleName": "",
      "recommendedFabrics": "",
      "colorPalette": "",
      "patternDescription": ""
    }
  `);

  try {
    return JSON.parse(res.response.text());
  } catch (err) {
    throw new Error("Could not parse Gemini response");
  }
}
