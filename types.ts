
export enum SurgeCategory {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High'
}

export interface PredictionResult {
  zone: string;
  timeWindow: string;
  weatherImpact: string;
  eventImpact: string;
  predictedDemandLevel: number; // 0-100
  surgeProbability: number; // 0-100
  surgeCategory: SurgeCategory;
  explanation: string;
  hourlyPattern: { hour: string; demand: number }[];
}

export interface SimulationContext {
  address?: string;
  lat: number;
  lng: number;
  weather: string;
  temperature: number;
  eventName: string;
  eventSize: 'None' | 'Small' | 'Medium' | 'Large';
  time: string;
}
