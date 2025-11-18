import { GoogleGenAI, GenerateContentResponse } from '@google/genai';
import { BDADMI_TEXT, SYSTEM_INSTRUCTION, EMERGENCY_KEYWORDS } from '../constants';

// Initialize Gemini API client (API_KEY is assumed to be available from process.env)
// A new instance is created on each call to ensure the latest API key is used if it changes.

// The `window.aistudio` object is assumed to be pre-configured and globally available.
// No need to redeclare it here.

export const generateChatResponse = async (userMessage: string): Promise<string> => {
  // Check for emergency keywords first, before calling Gemini
  const lowerCaseMessage = userMessage.toLowerCase();
  for (const keyword of EMERGENCY_KEYWORDS) {
    if (lowerCaseMessage.includes(keyword)) {
      // Use Tailwind class for styling the alert message in the UI
      return '<span class="text-alertRed font-bold">🚨 ALERTA: Esto puede ser una emergencia. Llama al 113 (MINSA) o acude a un centro de salud. No puedo dar consejos médicos.</span>';
    }
  }

  // Ensure API key is selected for Veo models (though we use gemini-2.5-flash here, it's good practice)
  // The prompt mentions 'Fast AI responses' and model 'gemini-2.5-flash-lite',
  // and then later 'gemini-1.5-flash' for the RAG part.
  // We'll use 'gemini-2.5-flash' as it's a current, fast model suitable for this task.
  const MODEL_NAME = 'gemini-2.5-flash';

  try {
    // Check if window.aistudio exists before attempting to use it
    if (typeof window !== 'undefined' && window.aistudio && typeof window.aistudio.hasSelectedApiKey === 'function') {
      const hasKey = await window.aistudio.hasSelectedApiKey();
      if (!hasKey) {
        // Assume key selection was successful after triggering openSelectKey
        await window.aistudio.openSelectKey();
      }
    }
    
    // Create a new GoogleGenAI instance right before making an API call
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

    // Specific error handling for API key issues in Veo/GenerateModels context
    if (error.message && error.message.includes("Requested entity was not found.")) {
      console.error("API Key might be invalid or not selected. Prompting user to select key.");
      // Check if window.aistudio exists before attempting to use it
      if (typeof window !== 'undefined' && window.aistudio && typeof window.aistudio.openSelectKey === 'function') {
        await window.aistudio.openSelectKey();
      }
      return 'Hubo un problema con la clave API. Por favor, selecciona tu clave API de nuevo y vuelve a intentarlo. Puedes encontrar información sobre la facturación en ai.google.dev/gemini-api/docs/billing';
    }

    return 'Lo siento, hubo un error al procesar tu solicitud. Por favor, inténtalo de nuevo más tarde.';
  }
};