type Props = { onStart: () => void; onOptions: () => void; highScore: number };

export default function MenuScreen({ onStart, onOptions, highScore }: Props) {
  return (
    <div id="s-menu" className="screen active">
      <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
        <div className="panel">
          <div className="panel-title">MENÚ</div>
          <button className="btn btn-y" onClick={onStart}>COMENZAR</button>
          <button className="btn" onClick={onOptions}>OPCIONES</button>
        </div>

        <div className="hs-box">
          <div className="hs-label">MEJOR</div>
          <div className="hs-label">PUNTAJE</div>
          <div className="hs-trophy">🏆</div>
          <div className="hs-value">{highScore}</div>
          {highScore === 0 && (
            <div className="hs-hint">¡Jugá para<br />establecer<br />un récord!</div>
          )}
        </div>
      </div>
    </div>
  );
}
