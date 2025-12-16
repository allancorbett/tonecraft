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
  id: string;
  timestamp: number;
  inputText: string;
  toneParams: ToneParameters;
  apiProvider: "openai" | "claude";
  generatedText: string;
}

export type { RequestBody, ToneParameters, HistoryItem };
