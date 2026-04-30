import type { Question, GenRange } from '@/types/game';
import { api, purl, surl, artUrl, spriteUrl, tipoES, movimientoES, objetoES, getNombreES } from './pokeapi';
import { rnd, shuffle, evoNames, cap } from './utils';

export type QuestionGenerator = (genRange: GenRange | null) => Promise<Question>;

interface PokemonData {
  id: number; name: string;
  types: { type: { name: string; url: string } }[];
  moves: { move: { name: string; url: string } }[];
}
interface PokemonSpecies {
  names: { name: string; language: { name: string } }[];
  evolution_chain: { url: string };
}
interface EvolutionChainLink { species: { name: string }; evolves_to: EvolutionChainLink[] }
interface EvolutionChainData { chain: EvolutionChainLink }
interface ItemData {
  id: number; sprites: { default: string | null };
  names: { name: string; language: { name: string } }[];
}
interface NatureData { names: { name: string; language: { name: string } }[] }

async function qImageToName(g: GenRange | null): Promise<Question> {
  const id = rnd(g), main = await api<PokemonData>(purl(id));
  const correct = await getNombreES(id, main.name);
  const wids: number[] = [];
  while (wids.length < 3) wids.push(rnd(g, [id, ...wids]));
  const ws = await Promise.all(wids.map(async i => {
    const p = await api<PokemonData>(purl(i));
    return getNombreES(i, p.name);
  }));
  const opts = shuffle([correct, ...ws]);
  return { leftType: 'image', imgUrl: artUrl(id), question: '¿Cuál es el nombre de este Pokémon?', options: opts, correctIdx: opts.indexOf(correct) };
}

async function qNameToImage(g: GenRange | null): Promise<Question> {
  const id = rnd(g), main = await api<PokemonData>(purl(id));
  const nombre = await getNombreES(id, main.name);
  const wids: number[] = [];
  while (wids.length < 3) wids.push(rnd(g, [id, ...wids]));
  const allIds = shuffle([id, ...wids]);
  return {
    leftType: 'name', pokeName: nombre,
    question: `¿A cuál imagen corresponde ${nombre}?`,
    options: allIds.map(i => spriteUrl(i)), correctIdx: allIds.indexOf(id), isImgOpts: true,
  };
}

async function qImageToType(g: GenRange | null): Promise<Question> {
  const id = rnd(g), main = await api<PokemonData>(purl(id));
  const typeUrl = main.types[0].type.url;
  const correct = (await tipoES(typeUrl)) ?? cap(main.types[0].type.name);
  const allTypeIds = shuffle([...Array(18)].map((_, i) => i + 1));
  const wrongs: string[] = [];
  for (const tid of allTypeIds) {
    if (wrongs.length >= 3) break;
    const n = await tipoES(`https://pokeapi.co/api/v2/type/${tid}/`);
    if (n && n !== correct) wrongs.push(n);
  }
  while (wrongs.length < 3) wrongs.push('Fuego');
  const opts = shuffle([correct, ...wrongs]);
  return { leftType: 'image', imgUrl: artUrl(id), question: '¿A qué tipo pertenece este Pokémon?', options: opts, correctIdx: opts.indexOf(correct) };
}

async function qImageToMove(g: GenRange | null): Promise<Question> {
  const id = rnd(g), main = await api<PokemonData>(purl(id));
  if (!main.moves.length) return qImageToName(g);
  const movePool = shuffle(main.moves).slice(0, 15);
  let correctName: string | null = null;
  for (const mv of movePool) {
    const n = await movimientoES(mv.move.url);
    if (n) { correctName = n; break; }
  }
  if (!correctName) return qImageToName(g);
  const wps = await Promise.all([rnd(g, [id]), rnd(g, [id]), rnd(g, [id])].map(i => api<PokemonData>(purl(i))));
  const used = new Set([correctName.toLowerCase()]);
  const wrongs: string[] = [];
  for (const p of wps) {
    for (const mv of shuffle(p.moves).slice(0, 10)) {
      const n = await movimientoES(mv.move.url);
      if (n && !used.has(n.toLowerCase())) { wrongs.push(n); used.add(n.toLowerCase()); break; }
    }
  }
  while (wrongs.length < 3) wrongs.push('Placaje');
  const opts = shuffle([correctName, ...wrongs.slice(0, 3)]);
  return { leftType: 'image', imgUrl: artUrl(id), question: '¿Cuál movimiento puede aprender este Pokémon?', options: opts, correctIdx: opts.indexOf(correctName) };
}

async function qImageToEvolution(g: GenRange | null): Promise<Question> {
  let tries = 0, id = 0, mainName = '', names: string[] = [];
  do {
    id = rnd(g);
    const main = await api<PokemonData>(purl(id));
    mainName = main.name;
    const sp = await api<PokemonSpecies>(surl(id));
    const ev = await api<EvolutionChainData>(sp.evolution_chain.url);
    names = evoNames(ev.chain as Parameters<typeof evoNames>[0]);
    tries++;
  } while (names.length < 2 && tries < 6);
  if (names.length < 2) return qImageToName(g);
  const others = names.filter(n => n !== mainName);
  const rawCorrect = others[Math.floor(Math.random() * others.length)];
  const correctPkmn = await api<PokemonData>(purl(rawCorrect));
  const correct = await getNombreES(correctPkmn.id, rawCorrect);
  const wids = [rnd(g), rnd(g), rnd(g)];
  const wrongs = await Promise.all(wids.map(async i => {
    const p = await api<PokemonData>(purl(i));
    return getNombreES(p.id, p.name);
  }));
  const wrongsFiltered = wrongs.filter(n => n !== correct).slice(0, 3);
  while (wrongsFiltered.length < 3) wrongsFiltered.push('Rattata');
  const opts = shuffle([correct, ...wrongsFiltered]);
  return { leftType: 'image', imgUrl: artUrl(id), question: '¿Cuál Pokémon pertenece a la misma línea evolutiva?', options: opts, correctIdx: opts.indexOf(correct) };
}

let _natsCache: string[] | null = null;
async function getNaturasES(): Promise<string[]> {
  if (_natsCache) return _natsCache;
  const all: string[] = [];
  for (let i = 1; i <= 25; i++) {
    try {
      const nat = await api<NatureData>(`https://pokeapi.co/api/v2/nature/${i}/`);
      const entry = nat.names.find(n => n.language.name === 'es');
      if (entry) all.push(entry.name);
    } catch { /* skip */ }
  }
  if (all.length < 5) all.push('Fuerte', 'Audaz', 'Osado', 'Firme', 'Pícaro', 'Dócil', 'Sereno', 'Plácido', 'Atrevido', 'Relajado');
  _natsCache = [...new Set(all)];
  return _natsCache;
}

async function qNature(g: GenRange | null): Promise<Question> {
  const id = rnd(g);
  const allNats = await getNaturasES();
  if (allNats.length < 4) return qImageToName(g);
  const shuffled = shuffle(allNats);
  const correct = shuffled[0];
  const opts = shuffle([correct, ...shuffled.slice(1, 4)]);
  return { leftType: 'image', imgUrl: artUrl(id), question: '¿Cuál de estas es una naturaleza real de Pokémon?', options: opts, correctIdx: opts.indexOf(correct) };
}

async function qItem(g: GenRange | null): Promise<Question> {
  const tryList = shuffle([...Array(100)].map((_, i) => i + 1));
  let ci: ItemData | null = null, ciNameES: string | null = null;
  for (const iid of tryList.slice(0, 12)) {
    try {
      const it = await api<ItemData>(`https://pokeapi.co/api/v2/item/${iid}/`);
      if (it.sprites?.default) {
        const n = await objetoES(it);
        if (n) { ci = it; ciNameES = n; break; }
      }
    } catch { /* skip */ }
  }
  if (!ci || !ciNameES) return qNature(g);
  const used = [ci.id];
  const wrongs: string[] = [];
  for (const iid of tryList.slice(12, 25)) {
    if (wrongs.length >= 3) break;
    try {
      const it = await api<ItemData>(`https://pokeapi.co/api/v2/item/${iid}/`);
      if (!used.includes(iid)) {
        const n = await objetoES(it);
        if (n && n !== ciNameES) { wrongs.push(n); used.push(iid); }
      }
    } catch { /* skip */ }
  }
  while (wrongs.length < 3) wrongs.push('Piedra Agua');
  const opts = shuffle([ciNameES, ...wrongs]);
  return { leftType: 'item', itemImgUrl: ci.sprites.default!, question: '¿Cómo se llama este objeto?', options: opts, correctIdx: opts.indexOf(ciNameES) };
}

export const GEN: Record<string, QuestionGenerator> = {
  'image-to-name':      qImageToName,
  'name-to-image':      qNameToImage,
  'image-to-type':      qImageToType,
  'image-to-move':      qImageToMove,
  'image-to-evolution': qImageToEvolution,
  'nature':             qNature,
  'item':               qItem,
};
