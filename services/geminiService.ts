import { GoogleGenAI, GenerateContentResponse } from '@google/genai';
import { BDADMI_TEXT, SYSTEM_INSTRUCTION, EMERGENCY_KEYWORDS } from '../constants';

// Initialize Gemini API client (API_KEY is assumed to be available from process.env)
// A new instance is created on each call to ensure the latest API key is used if it changes.

export const generateChatResponse = async (userMessage: string): Promise<string> => {
  // Check for emergency keywords first, before calling Gemini
  const lowerCaseMessage = userMessage.toLowerCase();
  for (const keyword of EMERGENCY_KEYWORDS) {
    if (lowerCaseMessage.includes(keyword)) {
      // Use Tailwind class for styling the alert message in the UI
      return '<span class="text-alertRed font-bold">🚨 ALERTA: Esto puede ser una emergencia. Llama al 113 (MINSA) o acude a un centro de salud. No puedo dar consejos médicos.</span>';
    }
  }

  // The prompt mentions 'Fast AI responses' and model 'gemini-2.5-flash-lite',
  // and then later 'gemini-1.5-flash' for the RAG part.
  // We'll use 'gemini-2.5-flash' as it's a current, fast model suitable for this task.
  const MODEL_NAME = 'gemini-2.5-flash';

  try {
    // Create a new GoogleGenAI instance right before making an API call
    // The API key is expected to be available via process.env.API_KEY
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const prompt = `CONTEXTO: ${BDADMI_TEXT}\n\nPREGUNTA: ${userMessage}`;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        // Using `maxOutputTokens` with `thinkingBudget` to ensure some output
        // The effective token limit for the response is `maxOutputTokens` minus the `thinkingBudget`.
        maxOutputTokens: 500, // Reasonable limit for a chat response
        thinkingConfig: { thinkingBudget: 50 }, // Reserve some tokens for thinking
        temperature: 0.7, // Moderate creativity for chat
        topP: 0.95,
        topK: 64,
      },
    });

    const textOutput = response.text;
    if (textOutput) {
      return textOutput;
    } else {
      console.warn("Gemini API returned an empty response.");
      return 'Lo siento, no pude generar una respuesta en este momento. Por favor, inténtalo de nuevo.';
    }
  } catch (error: any) {
    console.error('Error calling Gemini API:', error);

    // General error message for API issues
    return 'Lo siento, hubo un error al procesar tu solicitud. Por favor, inténtalo de nuevo más tarde.';
  }
};