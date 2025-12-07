import { GoogleGenAI, Type } from "@google/genai";
import { HealthGoal, FlavorProfile, MixRecipe } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateCustomMix = async (
  goal: HealthGoal,
  flavor: FlavorProfile,
  allergies: string,
  preferredBase: string
): Promise<MixRecipe> => {
  const prompt = `Create a custom gourmet dry fruit and nut trail mix recipe.
  Target Health Goal: ${goal}.
  Flavor Profile: ${flavor}.
  Allergies to avoid: ${allergies || "None"}.
  Preferred Base Ingredient: ${preferredBase}.
  
  Provide a fancy name for the mix, a marketing description, a breakdown of ingredients with percentages, nutritional highlights, and an estimated price per 500g in USD.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            description: { type: Type.STRING },
            ingredients: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  percentage: { type: Type.STRING },
                  benefits: { type: Type.STRING },
                },
                required: ["name", "percentage", "benefits"],
              },
            },
            nutritionalHighlights: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            estimatedPrice: { type: Type.STRING },
          },
          required: ["name", "description", "ingredients", "nutritionalHighlights", "estimatedPrice"],
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    return JSON.parse(text) as MixRecipe;
  } catch (error) {
    console.error("Error generating mix:", error);
    throw error;
  }
};

export const askNutritionAssistant = async (
  query: string
): Promise<{ text: string; links: { title: string; url: string }[] }> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `You are a nutrition expert for a premium dry fruit company called 'Royal Harvest'. Answer the following question about nuts, dried fruits, seeds, and health. Question: ${query}`,
      config: {
        tools: [
            { googleSearch: {} }
        ],
      },
    });

    const text = response.text || "I couldn't find an answer for that.";
    
    const links: { title: string; url: string }[] = [];
    const searchChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (searchChunks) {
      searchChunks.forEach((chunk: any) => {
        if (chunk.web?.uri) {
          links.push({
            title: chunk.web.title || "Nutrition Source",
            url: chunk.web.uri,
          });
        }
      });
    }

    return { text, links };
  } catch (error) {
    console.error("Error asking assistant:", error);
    return { 
      text: "Sorry, I encountered an error while searching for that information.", 
      links: [] 
    };
  }
};