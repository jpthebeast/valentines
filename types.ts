export enum AppStage {
  QUESTION = 0,
  CELEBRATION = 1,
  LETTER = 2,
  FINAL = 3
}

export interface PhotoMemory {
  id: string;
  url: string;
  caption: string;
  rotation: number;
}

export interface AudioConfig {
  backgroundMusic: string;
  popSound: string;
  whooshSound: string;
  fireworkSound: string;
  shutterSound: string;
  heartbeatSound: string;
  paperSound: string; // Added for the letter experience
}