export type ThemeMode = "cream" | "noir";

export type FontRole = "regular" | "bold" | "script" | "italicSerif";

export interface WordToken {
  text: string;
  startMs: number;
  endMs: number;
  role: FontRole;
}

export interface CaptionLine {
  align?: "center" | "left" | "right";
  tokens: WordToken[];
}

export interface PhraseCard {
  id: string;
  startMs: number;
  endMs: number;
  displayEndMs: number;
  lines: CaptionLine[];
  textureSnippet?: string;
}

export type SceneMode =
  | "broll-cream"
  | "broll-noir"
  | "speaker-full"
  | "speaker-card"
  | "speaker-noir-card"
  | "split-showcase"
  | "noir-outro";

export interface R1Scene {
  id: string;
  startFrame: number;
  endFrame: number;
  mode: SceneMode;
  brollFile?: string;
  zoomFrom: number;
  zoomTo: number;
  panXFrom?: number;
  panXTo?: number;
  panYFrom?: number;
  panYTo?: number;
  tagLabel: string;
  indexLabel: string;
  textureQuote: string;
  captionSlot: "top" | "bottom" | "split-top";
  splitAccentWord?: string;
  splitGhostWord?: string;
}

export const PALETTE = {
  creamBg: "#FAF1E4",
  creamDeep: "#F1E3CE",
  noirBg: "#090A0D",
  noirCard: "#121318",
  accentOrange: "#E85B25",
  accentOrangeBright: "#FF6E35",
  inkDark: "#181615",
  inkLight: "#FAF6F0",
  mutedDark: "rgba(24, 22, 21, 0.42)",
  mutedLight: "rgba(250, 246, 240, 0.42)",
} as const;
