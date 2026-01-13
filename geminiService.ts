
import { GoogleGenAI, Type } from "@google/genai";
import { PredictionResult, SimulationContext, SurgeCategory } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getDemandPrediction(context: SimulationContext): Promise<PredictionResult> {
  const locationContext = context.address 
    ? `Address: "${context.address}"` 
    : `Coordinates: Lat ${context.lat}, Lng ${context.lng}`;

  const prompt = `
    Analyze demand surge for ride-hailing services.
    Location Context: ${locationContext}
    Current Time: ${context.time}
    Weather: ${context.weather}, ${context.temperature}°C
    Events nearby: ${context.eventName} (Size: ${context.eventSize})

    Follow this pipeline:
    1. Resolve the location context to a specific urban city zone (e.g. "Financial District", "Tech Hub", "Residential West"). If an address is provided, use your internal knowledge of city layouts to determine the most likely zone.
    2. Analyze typical historical trip patterns for this zone given the day/time.
    3. Adjust for weather: rain/storms or extreme temperatures increase demand.
    4. Adjust for events: large events cause massive spikes.
    5. Estimate 30-minute demand level.
    6. Provide a 24-hour demand pattern (array of objects with hour and demand 0-100).
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          zone: { type: Type.STRING },
          timeWindow: { type: Type.STRING },
          weatherImpact: { type: Type.STRING },
          eventImpact: { type: Type.STRING },
          predictedDemandLevel: { type: Type.NUMBER },
          surgeProbability: { type: Type.NUMBER },
          surgeCategory: { 
            type: Type.STRING,
            description: "Must be 'Low', 'Medium', or 'High'"
          },
          explanation: { type: Type.STRING },
          hourlyPattern: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                hour: { type: Type.STRING },
                demand: { type: Type.NUMBER }
              },
              required: ["hour", "demand"]
            }
          }
        },
        required: [
          "zone", "timeWindow", "weatherImpact", "eventImpact", 
          "predictedDemandLevel", "surgeProbability", "surgeCategory", 
          "explanation", "hourlyPattern"
        ]
      }
    }
  });

  const result = JSON.parse(response.text);
  return result as PredictionResult;
}
