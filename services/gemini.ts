import { GoogleGenAI } from "@google/genai";

export const generateClayRender = async (): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    // Using Imagen 3 model for high fidelity
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: 'A matte white "clay render" style futuristic enterprise drone, industrial design, quadcopter with aerodynamic fuselage, floating, side profile, professional camera payload underneath, subtle soft shadows, clean studio lighting, pure white background, one tiny green LED light detail on the body, ultra-minimalist, high resolution, 8k.',
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: '4:3',
      },
    });

    const base64ImageBytes = response.generatedImages?.[0]?.image?.imageBytes;
    if (!base64ImageBytes) {
      throw new Error("No image generated");
    }
    
    return `data:image/jpeg;base64,${base64ImageBytes}`;
  } catch (error) {
    console.error("Gemini Image Generation Error:", error);
    throw error;
  }
};