import { GoogleGenAI, GenerateContentResponse } from '@google/genai';
import { BDADMI_TEXT, SYSTEM_INSTRUCTION, EMERGENCY_KEYWORDS } from '../constants';

// Initialize Gemini API client
// The API key is injected via vite.config.ts define from the .env file

export const generateChatResponse = async (
  userMessage: string,
  edadMeses?: number,
  alergias?: string
): Promise<string> => {
  // Check for emergency keywords first, before calling Gemini
  const lowerCaseMessage = userMessage.toLowerCase();
  for (const keyword of EMERGENCY_KEYWORDS) {
    if (lowerCaseMessage.includes(keyword)) {
      // Use Tailwind class for styling the alert message in the UI
      return '🚨 ALERTA: Esto puede ser una emergencia. Llama al 113 (MINSA) o acude a un centro de salud. No puedo dar consejos médicos.';
    }
  }

  // Using 'gemini-2.5-flash' for fast, efficient responses
  const MODEL_NAME = 'gemini-2.5-flash';

  try {
    const apiKey = process.env.API_KEY;
    
    // Explicit check to ensure .env is connecting correctly
    if (!apiKey) {
      console.error("❌ Error Crítico: No se encontró la API KEY. Asegúrate de tener un archivo .env con GEMINI_API_KEY definido.");
      return 'Error de configuración: No se pudo conectar con la API (Clave no encontrada).';
    }

    // Create a new GoogleGenAI instance right before making an API call
    const ai = new GoogleGenAI({ apiKey: apiKey });

    // Construir el prompt incluyendo edad y alergias si están disponibles
    let datosExtra = '';
    if (edadMeses) {
      datosExtra += `Edad del bebé: ${edadMeses} meses.\n`;
    }
    if (alergias) {
      datosExtra += `Alergias: ${alergias}.\n`;
    }
    const prompt = `CONTEXTO: ${BDADMI_TEXT}\n${datosExtra}\nPREGUNTA: ${userMessage}`;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        // Config optimization for Gemini 2.5 Flash
        maxOutputTokens: 500, 
        // Set thinkingBudget to 0 to disable "thinking" process for faster direct responses
        // A budget of 50 is too low for effective thinking and consumes tokens unnecessarily
        thinkingConfig: { thinkingBudget: 0 }, 
        temperature: 0.7, 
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
    
    // Check for specific error types (like 403/401) to hint at key issues
    if (error.toString().includes('401') || error.toString().includes('403')) {
       return 'Error de autenticación con Gemini. Por favor verifica que tu API KEY sea válida.';
    }

    return 'Lo siento, hubo un error al procesar tu solicitud. Por favor, inténtalo de nuevo más tarde.';
  }
};