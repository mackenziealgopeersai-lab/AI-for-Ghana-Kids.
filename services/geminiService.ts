
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";
import { SYSTEM_INSTRUCTION } from "../constants";

export class GeminiService {
  private ai: any;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async sendMessage(history: ChatMessage[], message: string): Promise<string> {
    try {
      // Map history to the format expected by the SDK
      const formattedContents = history.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.text }]
      }));

      // Add the new user message
      formattedContents.push({
        role: 'user',
        parts: [{ text: message }]
      });

      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: formattedContents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        },
      });

      return response.text || "I am sorry, I am having trouble thinking right now. Please try again.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "Oh no! My internet connection is slow. Can you please ask me again?";
    }
  }
}

export const geminiService = new GeminiService();
