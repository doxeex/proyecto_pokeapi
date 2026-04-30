import type { GenRange } from '@/types/game';
import { G_RANGES } from './constants';

export function cap(s: string): string {
  return s.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}

export function shuffle<T>(a: T[]): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

export function rnd(genRange: GenRange | null, excl: number[] = []): number {
  const r = genRange ?? G_RANGES.all;
  const span = r.max - r.min + 1;
  let n: number;
  do { n = r.min + Math.floor(Math.random() * span); } while (excl.includes(n));
  return n;
}

export interface EvolutionChainLink {
  species: { name: string };
  evolves_to: EvolutionChainLink[];
}

export function evoNames(chain: EvolutionChainLink): string[] {
  const n: string[] = [];
  const w = (c: EvolutionChainLink) => {
    n.push(c.species.name);
    c.evolves_to.forEach(w);
  };
  w(chain);
  return n;
}
