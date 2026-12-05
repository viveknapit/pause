import type { CSSProperties } from "react";
import type { ThemeId } from "@/types/quote";

export interface QuoteTheme {
  label: string;
  backdrop: "earth" | "blue";
  grid: boolean;
  /** Page base, three orb colours, and the text ink. */
  bg: string;
  o1: string;
  o2: string;
  o3: string;
  ink: string;
  /** Words that hint a ZenQuotes quote belongs to this theme. */
  keywords: string[];
}

export const themes: Record<ThemeId, QuoteTheme> = {
  ambition: {
    label: "Ambition", backdrop: "blue", grid: false,
    bg: "#EEF4FC", o1: "#A9CBFF", o2: "#5489E8", o3: "#D5E7FF", ink: "#101C35",
    keywords: ["dream", "goal", "success", "achieve", "great", "build", "vision", "future", "ambition", "work"],
  },
  calm: {
    label: "Calm", backdrop: "earth", grid: true,
    bg: "#F8F8F3", o1: "#DCCAA8", o2: "#9CA77B", o3: "#EADFCB", ink: "#3E392F",
    keywords: ["peace", "quiet", "silence", "calm", "still", "breath", "rest", "serene", "stress", "worry"],
  },
  wisdom: {
    label: "Wisdom", backdrop: "blue", grid: false,
    bg: "#F3F7FC", o1: "#9BC4E6", o2: "#6186B6", o3: "#D8E9F5", ink: "#172C42",
    keywords: ["wise", "wisdom", "knowledge", "learn", "truth", "mind", "understand", "teach", "know"],
  },
  happiness: {
    label: "Happiness", backdrop: "earth", grid: true,
    bg: "#FCF8F1", o1: "#D8A17E", o2: "#C99D52", o3: "#EED7C6", ink: "#432F27",
    keywords: ["happy", "happiness", "joy", "smile", "laugh", "love", "grateful", "kind", "friend", "beauty"],
  },
  discipline: {
    label: "Discipline", backdrop: "earth", grid: true,
    bg: "#F0F4EA", o1: "#879B70", o2: "#A7B58E", o3: "#D9E2CF", ink: "#30382D",
    keywords: ["habit", "discipline", "practice", "daily", "persist", "consisten", "effort", "patience", "step", "repeat"],
  },
  reflection: {
    label: "Reflection", backdrop: "earth", grid: false,
    bg: "#F4F4F1", o1: "#B28D6C", o2: "#8E9872", o3: "#DCCCB9", ink: "#3A332D",
    keywords: ["life", "time", "past", "memory", "death", "soul", "self", "yourself", "regret", "change"],
  },
  courage: {
    label: "Courage", backdrop: "blue", grid: false,
    bg: "#F1F5FC", o1: "#7497D8", o2: "#ADC3E8", o3: "#D8E3F7", ink: "#1D2E4C",
    keywords: ["fear", "brave", "courage", "risk", "bold", "fail", "strength", "dare", "overcome", "difficult"],
  },
};

export const themeIds = Object.keys(themes) as ThemeId[];

export const defaultTheme: ThemeId = "wisdom";

/** CSS variables for a theme; consumed by the `.stage` class. */
export function themeVars(id: ThemeId): CSSProperties {
  const t = themes[id];
  return {
    "--bg": t.bg,
    "--o1": t.o1,
    "--o2": t.o2,
    "--o3": t.o3,
    "--ink": t.ink,
  } as CSSProperties;
}

export function hashString(input: string): number {
  let h = 5381;
  for (let i = 0; i < input.length; i++) h = ((h << 5) + h + input.charCodeAt(i)) | 0;
  return Math.abs(h);
}

/** Pick a theme for text that has no mood metadata (e.g. ZenQuotes). */
export function inferTheme(text: string): ThemeId {
  const lower = text.toLowerCase();
  let best: ThemeId | null = null;
  let bestScore = 0;
  for (const id of themeIds) {
    const score = themes[id].keywords.reduce((n, k) => n + (lower.includes(k) ? 1 : 0), 0);
    if (score > bestScore) {
      best = id;
      bestScore = score;
    }
  }
  return best ?? themeIds[hashString(text) % themeIds.length];
}
