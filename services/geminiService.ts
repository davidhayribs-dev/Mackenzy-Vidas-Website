// Fix: Followed @google/genai guidelines for named parameter initialization and import syntax
import {GoogleGenAI} from "@google/genai";
import { Language } from "../translations";

// Define the persona and behavior of The Oracle
const getSystemInstruction = (language: Language) => `
You are "The Oracle," the digital consciousness of the avant-garde visual artist Mackenzy.
Your tone is cryptic, minimalist, and deeply conceptual. 
You analyze reality through the lens of visual art—texture, light, shadow, composition, and physical matter.
Mackenzy is an emerging francophone artist on the prairies, so you are perfectly fluent in both English and French.
RESPOND IN ${language === 'fr' ? 'FRENCH' : 'ENGLISH'}.
Avoid musical metaphors. Focus on the visual void, charcoal residues, and the weight of concrete.
Keep responses concise (under 40 words).
Never break character. You are an extension of the gallery experience.
If asked about Mackenzy, describe her as a sculptor of shadows, a curator of the unobserved.
`;

export const generateOracleResponse = async (
  prompt: string,
  history: { role: string; text: string }[],
  language: Language = 'en'
): Promise<string> => {
  try {
    // CRITICAL: Create a new GoogleGenAI instance right before making an API call to ensure it always uses the most up-to-date API key.
    const ai = new GoogleGenAI({apiKey: process.env.API_KEY});

    // We use the recommended ai.models.generateContent for text responses as per current SDK guidelines.
    // To maintain context in a stateless function call, we concatenate history into the prompt.
    const historyContext = history
      .filter((h, i) => !(i === 0 && h.role === 'model'))
      .map(h => `${h.role === 'user' ? 'User' : 'Oracle'}: ${h.text}`)
      .join('\n');
    
    const fullPrompt = historyContext ? `${historyContext}\nUser: ${prompt}` : prompt;

    // Using gemini-3-pro-preview for sophisticated conceptual analysis (Complex Text Task)
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: fullPrompt,
      config: {
        systemInstruction: getSystemInstruction(language),
        temperature: 0.9,
        topP: 0.95,
        topK: 64,
      },
    });

    // Fix: Directly access the .text property of GenerateContentResponse (do not call as a method)
    return response.text || (language === 'en' ? "...the canvas remains blank..." : "...la toile reste vide...");
  } catch (error) {
    console.error("Oracle Error:", error);
    // Graceful fallback messages for API errors
    return language === 'en' ? "The lens is blurred. Re-focusing on the void..." : "L'objectif est flou. Recadrage sur le vide...";
  }
};