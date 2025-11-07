
import { GoogleGenAI } from "@google/genai";
import { AspectRatio } from '../types';

export const generateWallpapers = async (
  prompt: string,
  aspectRatio: AspectRatio
): Promise<string[]> => {
  try {
    if (!process.env.API_KEY) {
      throw new Error("API key is not configured.");
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: `phone wallpaper, ${prompt}, high-resolution, cinematic, stunning, highly detailed`,
      config: {
        numberOfImages: 4,
        outputMimeType: 'image/png',
        aspectRatio: aspectRatio,
      },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      return response.generatedImages.map(img => `data:image/png;base64,${img.image.imageBytes}`);
    }
    
    return [];
  } catch (error) {
    console.error("Error generating images:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate wallpapers: ${error.message}`);
    }
    throw new Error("An unknown error occurred while generating wallpapers.");
  }
};
