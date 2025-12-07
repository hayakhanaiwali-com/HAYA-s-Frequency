export interface RadioStation {
  id: string;
  name: string;
  country: string;
  lat: number;
  lng: number;
  frequency: string;
  genre: string;
}

export interface SignalAnalysis {
  timestamp: string;
  frequency: string;
  origin: string;
  content: string;
  mood: string;
  unityScore: number;
}

export enum ViewMode {
  ORBIT = 'ORBIT',
  SCAN = 'SCAN',
  BROADCAST = 'BROADCAST'
}
