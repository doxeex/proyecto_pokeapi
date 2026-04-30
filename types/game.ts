export type Screen =
  | 's-menu'
  | 's-options'
  | 's-difficulty'
  | 's-generation'
  | 's-game'
  | 's-gameover';

export type Difficulty = 'easy' | 'normal' | 'hard';
export type GenKey = 'gen1' | 'gen2' | 'gen3' | 'gen4' | 'all';
export type QuestionType =
  | 'image-to-name'
  | 'name-to-image'
  | 'image-to-type'
  | 'image-to-move'
  | 'image-to-evolution'
  | 'nature'
  | 'item';

export type LeftType = 'image' | 'name' | 'item';
export type FlashType = 'ok' | 'no' | null;

export interface GenRange {
  min: number;
  max: number;
  label: string;
}

export interface Question {
  leftType: LeftType;
  question: string;
  options: string[];
  correctIdx: number;
  imgUrl?: string;
  pokeName?: string;
  itemImgUrl?: string;
  isImgOpts?: boolean;
}

export interface LastQuestion {
  question: string;
  correctOption: string;
  isImgOpts: boolean;
}

export interface GameState {
  screen: Screen;
  diff: Difficulty;
  score: number;
  answered: boolean;
  question: Question | null;
  genRange: GenRange | null;
  lastQ: LastQuestion | null;
}
