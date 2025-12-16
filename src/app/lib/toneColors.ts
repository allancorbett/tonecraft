import { ToneParameters } from "@/app/types";

export const toneOrder: (keyof ToneParameters)[] = [
  "formal",
  "serious",
  "friendly",
  "enthusiastic",
  "dramatic",
  "mysterious",
  "whimsical",
  "fantastical",
];

export const toneColors: Record<keyof ToneParameters, string> = {
  friendly: "oklch(65% 0.25 142)", // green
  formal: "oklch(45% 0.20 255)", // blue
  fantastical: "oklch(70% 0.25 310)", // purple
  mysterious: "oklch(40% 0.15 285)", // dark purple
  enthusiastic: "oklch(70% 0.25 45)", // orange
  serious: "oklch(35% 0.10 240)", // dark blue
  whimsical: "oklch(75% 0.20 85)", // yellow
  dramatic: "oklch(50% 0.25 0)", // red
};
