import type { GenKey } from '@/types/game';

type Props = { onSelect: (key: GenKey) => void };

const gens: { key: GenKey; num: string; name: string; range: string; all?: boolean }[] = [
  { key: 'gen1', num: 'I',   name: 'Kanto',  range: '#1 – 151'   },
  { key: 'gen2', num: 'II',  name: 'Johto',  range: '#152 – 251' },
  { key: 'gen3', num: 'III', name: 'Hoenn',  range: '#252 – 386' },
  { key: 'gen4', num: 'IV',  name: 'Sinnoh', range: '#387 – 493' },
  { key: 'all',  num: '★',   name: 'Todas',  range: '#1 – 493',  all: true },
];

export default function GenerationScreen({ onSelect }: Props) {
  return (
    <div id="s-generation" className="screen active">
      <div className="panel" style={{ minWidth: 520 }}>
        <div className="panel-title" style={{ fontSize: '.78rem' }}>MENÚ · GENERACIÓN</div>
        <p style={{ color: '#80c050', fontFamily: 'var(--font-pixel)', fontSize: '.55rem', marginBottom: 20 }}>ELEGIR GENERACIÓN</p>
        <div className="gen-grid">
          {gens.map(({ key, num, name, range, all }) => (
            <button
              key={key}
              className={`btn btn-gen${all ? ' btn-gen-all' : ''}`}
              onClick={() => onSelect(key)}
            >
              <span className="gen-num">{num}</span>
              <span className="gen-name">{name}</span>
              <span className="gen-range">{range}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
