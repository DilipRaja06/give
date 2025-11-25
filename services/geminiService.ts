import { GoogleGenAI } from "@google/genai";
import { Fundraiser } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const analyzeFundraiserImpact = async (fundraiser: Fundraiser): Promise<string> => {
  try {
    if (!apiKey) {
      return "API Key is missing. Please configure the environment to use AI insights.";
    }

    const prompt = `
      Analyze the following fundraiser description for potential impact and trustworthiness. 
      Provide a 3-sentence summary highlighting:
      1. The core urgency.
      2. How the funds will be specifically used.
      3. Why this cause matters to the local community.

      Fundraiser Title: ${fundraiser.title}
      Category: ${fundraiser.category}
      Location: ${fundraiser.location}
      Description: ${fundraiser.description}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: "You are a helpful assistant for a charity vetting platform. Be empathetic but objective.",
        thinkingConfig: { thinkingBudget: 0 } // fast response
      }
    });

    return response.text || "Unable to generate analysis at this time.";
  } catch (error) {
    console.error("Error analyzing fundraiser:", error);
    return "AI analysis is currently unavailable.";
  }
};