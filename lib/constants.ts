import type { GenKey, GenRange, Difficulty, QuestionType } from '@/types/game';

export const INITIAL_TIME = 12; // seconds per question
export const MAX_TIME     = 12; // cap for accumulated bonuses

export const G_RANGES: Record<GenKey, GenRange> = {
  gen1: { min: 1,   max: 151, label: 'Gen I (Kanto)'   },
  gen2: { min: 152, max: 251, label: 'Gen II (Johto)'  },
  gen3: { min: 252, max: 386, label: 'Gen III (Hoenn)' },
  gen4: { min: 387, max: 493, label: 'Gen IV (Sinnoh)' },
  all:  { min: 1,   max: 493, label: 'Todas (1-4)'     },
};

export const Q_TYPES: Record<Difficulty, QuestionType[]> = {
  easy:   ['image-to-name', 'name-to-image'],
  normal: ['image-to-name', 'name-to-image', 'image-to-type', 'image-to-move', 'image-to-evolution'],
  hard:   ['image-to-name', 'name-to-image', 'image-to-type', 'image-to-move', 'image-to-evolution', 'nature', 'item'],
};
