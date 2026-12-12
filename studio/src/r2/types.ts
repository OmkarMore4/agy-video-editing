export type R2SceneMode =
  | "hero-behind-text"
  | "speaker-punch"
  | "split-horizontal"
  | "split-vertical"
  | "pip-broll"
  | "broll-full-photo"
  | "broll-full-video"
  | "freeze-highlight";

export type WordStyleRole = "support" | "heroGold" | "editorialItalic";

export interface R2WordToken {
  text: string;
  startMs: number;
  endMs: number;
  role: WordStyleRole;
  slideDir?: "left" | "right" | "up";
}

export interface R2CaptionLine {
  tokens: R2WordToken[];
}

export interface R2PhraseCard {
  id: string;
  startMs: number;
  endMs: number;
  displayEndMs: number;
  lines: R2CaptionLine[];
}

export interface BehindHeroSpec {
  primaryWord: string;
  secondaryWord?: string;
  gradient?: "gold" | "lemon" | "metallicWhite";
  fontSize?: number;
  yOffset?: number;
  tiltDeg?: number;
  slideDirection?: "left" | "right" | "zoom";
}

export interface R2Scene {
  id: string;
  startFrame: number;
  endFrame: number;
  mode: R2SceneMode;
  brollImage?: string;
  brollVideo?: string;
  brollVideoStartFrame?: number;
  alphaClip?: string;
  alphaFreezeImage?: string;
  zoomFrom: number;
  zoomTo: number;
  panXFrom?: number;
  panXTo?: number;
  cameraShake?: number;
  blurBg?: boolean;
  behindHero?: BehindHeroSpec;
  sectionTag?: string;
  transitionType?: "dissolve" | "whip" | "flash" | "wipe-left" | "wipe-up";
  sfx?: "drop" | "whoosh" | "riser";
}
