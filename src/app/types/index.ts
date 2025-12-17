interface ToneParameters {
  formal: number;
  serious: number;
  friendly: number;
  enthusiastic: number;
  dramatic: number;
  mysterious: number;
  whimsical: number;
  fantastical: number;
}

interface RequestBody {
  toneParams: ToneParameters;
  inputText: string;
  apiKey: string;
  apiProvider: "openai" | "claude";
}

interface HistoryItem {
  preset?: {
    name: string;
    icon: string;
  };
  id: string;
  timestamp: number;
  inputText: string;
  toneParams: ToneParameters;
  apiProvider: "openai" | "claude";
  generatedText: string;
}

interface TonePreset {
  id: string;
  name: string;
  description: string;
  icon: string;
  toneParams: ToneParameters;
}

export type { HistoryItem, RequestBody, ToneParameters, TonePreset };
