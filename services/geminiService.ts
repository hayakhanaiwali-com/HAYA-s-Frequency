import { GoogleGenAI, Type } from "@google/genai";
import { SignalAnalysis } from '../types';

let genAI: GoogleGenAI | null = null;

const getGenAI = () => {
  if (!genAI && process.env.API_KEY) {
    genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return genAI;
};

export const analyzeFrequency = async (country: string, genre: string): Promise<SignalAnalysis> => {
  const ai = getGenAI();
  if (!ai) {
    // Fallback mock if no API key
    return {
      timestamp: new Date().toLocaleTimeString(),
      frequency: 'ERR-404',
      origin: country,
      content: "Uplink failed: No API Key detected. Simulating local buffer only.",
      mood: "Static",
      unityScore: 0
    };
  }

  const prompt = `
    You are the AI onboard an advanced interstellar radio station orbiting Earth. 
    You have just intercepted a broadcast from ${country} featuring ${genre}.
    
    1. Decode the "vibe" of this broadcast into a poetic, sci-fi log entry (max 2 sentences).
    2. Assign a "Unity Score" (0-100) based on how harmonious or connecting the content feels.
    3. Determine the "Mood" (one word, e.g., 'Electric', 'Melancholic', 'Hopeful').
    
    Output JSON only.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            content: { type: Type.STRING },
            unityScore: { type: Type.NUMBER },
            mood: { type: Type.STRING }
          }
        }
      }
    });

    const data = JSON.parse(response.text || '{}');
    
    return {
      timestamp: new Date().toISOString(),
      frequency: 'LIVE-FEED',
      origin: country,
      content: data.content || "Signal deciphering incomplete due to atmospheric interference.",
      mood: data.mood || "Unknown",
      unityScore: data.unityScore || 50,
    };
  } catch (error) {
    console.error("Gemini uplink error:", error);
    return {
      timestamp: new Date().toISOString(),
      frequency: 'ERR-500',
      origin: country,
      content: "Interference detected. Unable to decode signal at this time.",
      mood: "Interrupted",
      unityScore: 0
    };
  }
};

export const generateUnityMessage = async (stations: string[]): Promise<string> => {
    const ai = getGenAI();
    if (!ai) return "Unity Uplink Offline.";

    const prompt = `
      The station is simultaneously broadcasting signals from: ${stations.join(', ')}.
      Synthesize a short, inspiring "Universal Message of Unity" that combines the spirits of these locations.
      Keep it under 30 words. Futuristic and hopeful tone.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text.trim();
    } catch (e) {
        return "Broadcasting universal peace signal...";
    }
}
