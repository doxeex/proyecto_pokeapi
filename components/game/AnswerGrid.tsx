'use client';
import { useState } from 'react';
import type { Question } from '@/types/game';
import { artUrl } from '@/lib/pokeapi';

type Props = {
  question: Question;
  answered: boolean;
  onAnswer: (idx: number) => void;
};

export default function AnswerGrid({ question, answered, onAnswer }: Props) {
  const [chosen, setChosen] = useState<number | null>(null);

  const handleClick = (idx: number) => {
    if (answered) return;
    setChosen(idx);
    onAnswer(idx);
  };

  // Reset chosen when question changes
  if (chosen !== null && !answered) setChosen(null);

  return (
    <div className="answers-grid">
      {question.options.map((opt, i) => {
        let cls = 'ans-btn';
        if (answered) {
          if (i === question.correctIdx) cls += ' correct';
          else if (i === chosen) cls += ' wrong';
        }
        return (
          <button key={i} className={cls} disabled={answered} onClick={() => handleClick(i)}>
            {question.isImgOpts ? (
              <img
                src={opt} alt={`opción ${i + 1}`}
                onError={e => {
                  const m = opt.match(/\/(\d+)\.png/);
                  if (m) (e.target as HTMLImageElement).src = artUrl(m[1]);
                }}
              />
            ) : opt}
          </button>
        );
      })}
    </div>
  );
}
