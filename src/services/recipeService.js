import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateRecipes(ingredients) {
  const prompt = `Generate 3 creative and delicious recipes that feature these key ingredients: ${ingredients.join(", ")}. 
  You are encouraged to include other common ingredients (vegetables, seasonings, pantry staples) to make the recipes complete and professional, even if they weren't explicitly listed.
  Focus on making the provided ingredients the stars of the dish.
  Provide the response in JSON format.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          recipes: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                ingredients: { 
                  type: Type.ARRAY, 
                  items: { type: Type.STRING } 
                },
                instructions: { 
                  type: Type.ARRAY, 
                  items: { type: Type.STRING } 
                },
                prepTime: { type: Type.STRING },
                cookTime: { type: Type.STRING },
                servings: { type: Type.STRING },
                difficulty: { 
                  type: Type.STRING,
                  enum: ["Easy", "Medium", "Hard"]
                }
              },
              required: ["title", "description", "ingredients", "instructions", "prepTime", "cookTime", "servings", "difficulty"]
            }
          }
        },
        required: ["recipes"]
      }
    }
  });

  try {
    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Failed to parse AI response:", error);
    throw new Error("Failed to generate recipes. Please try again.");
  }
}
