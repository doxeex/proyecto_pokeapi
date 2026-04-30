import type { LastQuestion } from '@/types/game';

type Props = {
  score: number;
  lastQ: LastQuestion | null;
  isNewRecord: boolean;
  onMenu: () => void;
  onRetry: () => void;
};

export default function GameoverScreen({ score, lastQ, isNewRecord, onMenu, onRetry }: Props) {
  return (
    <div id="s-gameover" className="screen active">
      <div className="panel" style={{ maxWidth: 480 }}>
        <div className="gameover-title">¡PERDISTE!</div>
        <div className="go-sub" style={{ marginBottom: 4 }}>TU PUNTAJE:</div>
        <div className="score-display">{score}</div>
        {isNewRecord && (
          <div className="new-record-banner">🏆 ¡NUEVO RÉCORD!</div>
        )}
        {lastQ && (
          <div className="go-correct-box">
            <div className="go-correct-label">RESPUESTA CORRECTA</div>
            <div className="go-correct-q">{lastQ.question}</div>
            <div className="go-correct-ans">
              {lastQ.isImgOpts
                ? <img src={lastQ.correctOption} alt="respuesta correcta" />
                : lastQ.correctOption}
            </div>
          </div>
        )}
        <button className="btn" onClick={onMenu}>VOLVER AL MENÚ</button>
        <button className="btn btn-y" onClick={onRetry}>VOLVER A INTENTAR</button>
      </div>
    </div>
  );
}
