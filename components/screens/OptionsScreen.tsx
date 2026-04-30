'use client';
import VolumeBar from '@/components/ui/VolumeBar';

type Props = {
  vol: number;
  onVolumeChange: (v: number) => void;
};

export default function OptionsScreen({ vol, onVolumeChange }: Props) {
  const pct = Math.round(vol * 100);
  return (
    <div id="s-options" className="screen active">
      <div className="panel" style={{ minWidth: 420 }}>
        <div className="panel-title" style={{ fontSize: '.82rem' }}>MENÚ · OPCIONES</div>
        <div className="sound-section">
          <span className="sound-label">VOLUMEN</span>
          <VolumeBar pct={pct} onSegmentClick={onVolumeChange} />
          <div className="vol-slider-wrap">
            <input
              type="range" id="vol-slider" min={0} max={100} value={pct}
              onChange={e => onVolumeChange(Number(e.target.value))}
            />
            <div className="vol-pct">{pct}%</div>
          </div>
        </div>
      </div>
    </div>
  );
}
