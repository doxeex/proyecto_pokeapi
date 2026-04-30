import { cap } from './utils';

const CACHE = new Map<string, unknown>();

export const purl   = (id: number | string) => `https://pokeapi.co/api/v2/pokemon/${id}/`;
export const surl   = (id: number | string) => `https://pokeapi.co/api/v2/pokemon-species/${id}/`;
export const artUrl = (id: number | string) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
export const spriteUrl = (id: number | string) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

export async function api<T = unknown>(url: string): Promise<T> {
  if (CACHE.has(url)) return CACHE.get(url) as T;
  const r = await fetch(url);
  if (!r.ok) throw new Error(String(r.status));
  const d = await r.json();
  CACHE.set(url, d);
  return d as T;
}

interface NameEntry { name: string; language: { name: string } }
const findES = (names: NameEntry[]) => names.find(n => n.language.name === 'es')?.name ?? null;

export async function nombreES(id: number): Promise<string | null> {
  try {
    const sp = await api<{ names: NameEntry[] }>(`https://pokeapi.co/api/v2/pokemon-species/${id}/`);
    return findES(sp.names);
  } catch { return null; }
}

export async function tipoES(typeUrl: string): Promise<string | null> {
  try {
    const t = await api<{ names: NameEntry[] }>(typeUrl);
    return findES(t.names);
  } catch { return null; }
}

export async function movimientoES(moveUrl: string): Promise<string | null> {
  try {
    const m = await api<{ names: NameEntry[] }>(moveUrl);
    return findES(m.names);
  } catch { return null; }
}

export async function objetoES(item: { names: NameEntry[] }): Promise<string | null> {
  return findES(item.names);
}

export async function getNombreES(id: number, fallback: string): Promise<string> {
  return (await nombreES(id)) ?? cap(fallback);
}
