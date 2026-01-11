
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const extractFunctionFromImage = async (base64Image: string): Promise<string> => {
  try {
    // Detect MIME type from the base64 data URL
    const mimeType = base64Image.split(';')[0].split(':')[1] || 'image/jpeg';
    
    // Using gemini-3-pro-preview for complex math extraction and reasoning task
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Image.split(',')[1] || base64Image,
            },
          },
          {
            text: "Extract the mathematical function f(x,y) from this image. Only return the function expression itself (e.g., 'x^2 + y^2' or 'sin(x) * cos(y)'). Do not include 'f(x,y)=' or any other text.",
          },
        ],
      },
    });

    return response.text?.trim() || "x^2 + y^2";
  } catch (error) {
    console.error("Error extracting function:", error);
    throw error;
  }
};
