import { BDADMI_TEXT, SYSTEM_INSTRUCTION, EMERGENCY_KEYWORDS } from '../constants';

// Initialize Ollama API client (no API key needed, runs locally)

export const generateChatResponse = async (userMessage: string): Promise<string> => {
  // Check for emergency keywords first, before calling Ollama
  const lowerCaseMessage = userMessage.toLowerCase();
  for (const keyword of EMERGENCY_KEYWORDS) {
    if (lowerCaseMessage.includes(keyword)) {
      // Use Tailwind class for styling the alert message in the UI
      return '<span class="text-alertRed font-bold">🚨 ALERTA: Esto puede ser una emergencia. Llama al 113 (MINSA) o acude a un centro de salud. No puedo dar consejos médicos.</span>';
    }
  }

  // Ollama model to use locally
  const MODEL_NAME = 'deepseek-r1'; // CAMBIADO a 'deepseek-r1'
  const OLLAMA_API_URL = 'http://localhost:11434/api/generate';

  try {
    // Combine system instruction, RAG context, and user message for Ollama
    const fullPrompt = `${SYSTEM_INSTRUCTION}\n\nCONTEXTO: ${BDADMI_TEXT}\n\nPREGUNTA: ${userMessage}`;

    const response = await fetch(OLLAMA_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: MODEL_NAME,
        prompt: fullPrompt,
        stream: false, // Get the full response at once
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Error calling Ollama API:', errorData);
      throw new Error(`Ollama API error: ${errorData.error || response.statusText}`);
    }

    const data = await response.json();
    const textOutput = data.response; // Ollama's response is in the 'response' field

    if (textOutput) {
      return textOutput;
    } else {
      console.warn("Ollama API returned an empty response.");
      return 'Lo siento, no pude generar una respuesta en este momento. Por favor, inténtalo de nuevo.';
    }
  } catch (error: any) {
    console.error('Error connecting to Ollama API:', error);

    // Provide a more specific message if Ollama might not be running
    if (error.message.includes('Failed to fetch')) {
        return 'Lo siento, no puedo conectar con Ollama. Asegúrate de que Ollama esté instalado, ejecutándose localmente en http://localhost:11434 y el modelo deepseek-r1 esté disponible (ej: ollama pull deepseek-r1).'; // Actualizado el mensaje de error para deepseek-r1
    }
    return 'Lo siento, hubo un error al procesar tu solicitud con Ollama. Por favor, inténtalo de nuevo más tarde.';
  }
};