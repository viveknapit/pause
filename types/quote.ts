export type ThemeId =
  | "ambition"
  | "calm"
  | "wisdom"
  | "happiness"
  | "discipline"
  | "reflection"
  | "courage";

export interface Quote {
  id: string;
  text: string;
  author: string;
  category: string;
  theme: ThemeId;
  source: "zenquotes" | "local";
}
