
import { GoogleGenAI, Type } from "@google/genai";
import { ActivityResult } from "../types";

/**
 * Analyse le contenu d'une vidéo en utilisant le modèle Gemini de Google.
 * @param base64Video - La vidéo encodée en base64.
 * @returns Une promesse qui se résout en un tableau de résultats d'activité.
 */
export const analyzeVideoContent = async (base64Video: string): Promise<ActivityResult[]> => {
  // Initialise le client de l'API Google GenAI avec la clé d'API.
  // La clé est récupérée depuis les variables d'environnement.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Le prompt détaillé qui instruit le modèle sur la manière d'analyser la vidéo.
  // Il demande une décomposition chronologique des actions, avec des détails spécifiques
  // pour chaque segment détecté.
  const prompt = `Perform a comprehensive Human Activity Recognition (HAR) analysis on this video. 
  Break down the video into a CHRONOLOGICAL sequence of actions. 
  For each distinct segment where the activity changes or a new event occurs:
  1. Identify the activity (use Kinetics-400 categories if applicable).
  2. Provide a specific timestamp range (e.g., 0:00-0:03, 0:03-0:07).
  3. Assign a confidence score (0.0 to 1.0).
  4. Write a brief description of the visual features supporting this classification.
  
  Provide a detailed list of all segments found in the entire duration of the video.`;

  try {
    // Appel à l'API de Gemini pour générer du contenu basé sur le prompt et la vidéo.
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview", // Spécifie le modèle à utiliser.
      contents: [
        {
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType: "video/mp4",
                // Extrait les données base64 pures de la chaîne d'en-tête.
                data: base64Video.split(',')[1] || base64Video,
              }
            }
          ]
        }
      ],
      // Configuration pour s'assurer que la réponse est un JSON structuré.
      config: {
        responseMimeType: "application/json",
        // Définit le schéma JSON attendu pour la réponse, ce qui garantit
        // que les données sont formatées comme le type ActivityResult.
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              label: { type: Type.STRING, description: "Action name" },
              confidence: { type: Type.NUMBER, description: "Confidence probability" },
              description: { type: Type.STRING, description: "Detailed visual cue description" },
              timestamp: { type: Type.STRING, description: "Timeframe range (e.g. 0:02-0:06)" }
            },
            required: ["label", "confidence", "description", "timestamp"]
          }
        }
      }
    });

    // Extrait et parse la réponse JSON. Retourne un tableau vide en cas de réponse non valide.
    const jsonStr = response.text || "[]";
    return JSON.parse(jsonStr);
  } catch (error) {
    // Gère les erreurs potentielles de l'appel API et log l'erreur pour le débogage.
    console.error("Gemini Analysis Error:", error);
    return []; // Retourne un tableau vide en cas d'erreur pour éviter de faire planter l'application.
  }
};
