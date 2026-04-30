'use client';
const SEGS = 12;
const HEIGHTS = [18, 22, 26, 30, 34, 36, 38, 40, 42, 44, 46, 50];

type Props = { pct: number; onSegmentClick: (v: number) => void };

export default function VolumeBar({ pct, onSegmentClick }: Props) {
  const lit = Math.round(pct / 100 * SEGS);
  return (
    <div className="vol-bar-wrap">
      {HEIGHTS.map((h, i) => {
        let cls = 'vol-seg';
        if (i < lit) { cls += ' lit'; if (i >= 9) cls += ' peak'; else if (i >= 7) cls += ' high'; }
        return (
          <div
            key={i} className={cls} style={{ height: h }}
            onClick={() => onSegmentClick(Math.round((i + 1) / SEGS * 100))}
          />
        );
      })}
    </div>
  );
}
