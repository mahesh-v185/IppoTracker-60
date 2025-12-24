
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getMotivationalSummary(day: number, phase: string, stats: any) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a legendary, tough-love boxing coach. 
      The user is on Day ${day} of their 60-day "Champion Transformation". 
      Phase: ${phase}. 
      Current Training Stats: ${JSON.stringify(stats)}. 
      
      Requirements:
      1. Start with a punchy acknowledgment of their distance progress today compared to their target.
      2. Mention their current streak or the total weight/distance milestones they've hit.
      3. Give one specific, actionable tip for tomorrow (e.g., related to recovery, specific meal timing, or a mental trick).
      4. Keep the tone aggressive but encouraging. Max 3 sentences.`,
      config: {
        temperature: 0.9,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Keep pushing! Every drop of sweat is a step closer to the new you. Focus on today's distance.";
  }
}

export async function checkMealWarning(mealDescription: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze this meal: "${mealDescription}". If it's too carb-heavy, lacks protein, or is unhealthy for a weight loss plan, provide a 1-sentence warning. If it's good, say "Looks like solid fuel."`,
    });
    return response.text;
  } catch (error) {
    return null;
  }
}
