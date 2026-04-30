import type { Difficulty } from '@/types/game';

type Props = { onSelect: (diff: Difficulty) => void };

const options: { diff: Difficulty; icon: string; name: string; desc: string; style: React.CSSProperties }[] = [
  { diff: 'easy',   icon: '⭐', name: 'FÁCIL',   desc: 'Identifica por nombre o imagen',    style: { background: 'linear-gradient(180deg,#78c850,#4a8830)', borderBottom: '4px solid #2a5818' } },
  { diff: 'normal', icon: '⚡', name: 'NORMAL',  desc: '+ Tipos, movimientos y evoluciones', style: { background: 'linear-gradient(180deg,#6888e0,#3858b0)', borderBottom: '4px solid #1a3880' } },
  { diff: 'hard',   icon: '🔥', name: 'DIFÍCIL', desc: '+ Naturalezas y objetos',            style: { background: 'linear-gradient(180deg,#e85040,#a02010)', borderBottom: '4px solid #601008' } },
];

export default function DifficultyScreen({ onSelect }: Props) {
  return (
    <div id="s-difficulty" className="screen active">
      <div className="panel" style={{ minWidth: 560 }}>
        <div className="panel-title" style={{ fontSize: '.8rem' }}>MENÚ · COMENZAR</div>
        <p style={{ color: '#80c050', fontFamily: 'var(--font-pixel)', fontSize: '.55rem', marginBottom: 20 }}>ELEGIR DIFICULTAD</p>
        <div className="diff-grid">
          {options.map(({ diff, icon, name, desc, style }) => (
            <button key={diff} className="btn btn-diff" style={style} onClick={() => onSelect(diff)}>
              <span className="diff-icon">{icon}</span>
              <span className="diff-name">{name}</span>
              <span className="diff-desc">{desc}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
