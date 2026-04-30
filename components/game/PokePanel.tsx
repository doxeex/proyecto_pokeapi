import type { Question } from '@/types/game';

type Props = { question: Question | null; loading: boolean };

export default function PokePanel({ question, loading }: Props) {
  const showImage = !loading && question?.leftType === 'image';
  const showName  = !loading && question?.leftType === 'name';
  const showItem  = !loading && question?.leftType === 'item';

  return (
    <div className="poke-panel">
      <div className="cat-label">{question?.leftType === 'item' ? 'OBJETO' : 'POKÉMON'}</div>

      {showImage && (
        <img
          id="poke-img" src={question!.imgUrl} alt="Pokémon"
          style={{ width: 200, height: 200, objectFit: 'contain', filter: 'drop-shadow(0 8px 20px rgba(0,0,0,.65))', transition: 'opacity .3s' }}
        />
      )}

      {showName && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, width: '100%' }}>
          <div style={{ fontSize: '2.5rem' }}>❓</div>
          <div className="poke-name-big">{question!.pokeName}</div>
        </div>
      )}

      {showItem && question!.itemImgUrl && (
        <img
          src={question!.itemImgUrl} alt="Objeto"
          style={{ width: 110, height: 110, objectFit: 'contain', imageRendering: 'pixelated' }}
        />
      )}

      {loading && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <div className="spinner" />
          <div className="loading-label">CARGANDO...</div>
        </div>
      )}
    </div>
  );
}
