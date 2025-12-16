import { GoogleGenAI, Type } from "@google/genai";
import { Category, AIParseResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const parseTaskInput = async (input: string, categories: Category[]): Promise<AIParseResult | null> => {
  if (!process.env.API_KEY) {
    console.warn("API Key not found, skipping AI parsing");
    return null;
  }

  const categoryLabels = categories.map(c => c.label).join(", ");
  const categoryIds = categories.map(c => c.id);

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Parse this task input into a structured format: "${input}". 
      Available Categories: [${categoryLabels}].
      Infer the best matching category ID from the list: [${categoryIds.join(', ')}].
      If a date is mentioned (e.g., 'tomorrow', 'next friday', 'dec 25'), convert it to YYYY-MM-DD format.
      If no date is mentioned, leave it null.
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "The main task description, cleaned of date/category keywords" },
            categoryId: { 
              type: Type.STRING, 
              enum: categoryIds,
              description: "The ID of the most appropriate category" 
            },
            date: { type: Type.STRING, description: "YYYY-MM-DD date string if detected", nullable: true },
            description: { type: Type.STRING, description: "Any additional details inferred", nullable: true }
          },
          required: ["title", "categoryId"],
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as AIParseResult;
    }
    return null;

  } catch (error) {
    console.error("Gemini Parse Error:", error);
    return null;
  }
};
