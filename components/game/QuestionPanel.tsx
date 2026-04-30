import type { Question, Difficulty } from '@/types/game';
import { INITIAL_TIME } from '@/lib/constants';
import AnswerGrid from './AnswerGrid';

type Props = {
  score: number;
  diff: Difficulty;
  question: Question | null;
  answered: boolean;
  timeLeft: number;
  bonusKey: number;
  onAnswer: (idx: number) => void;
};

function scoreTierClass(score: number) {
  if (score >= 40) return 'score-box tier-4';
  if (score >= 30) return 'score-box tier-3';
  if (score >= 20) return 'score-box tier-2';
  if (score >= 10) return 'score-box tier-1';
  return 'score-box';
}

function timerColorClass(t: number) {
  if (t <= 5)  return 'timer-bar danger';
  if (t <= 10) return 'timer-bar warning';
  return 'timer-bar';
}

const diffLabel: Record<Difficulty, string> = { easy: 'FÁCIL', normal: 'NORMAL', hard: 'DIFÍCIL' };

export default function QuestionPanel({ score, diff, question, answered, timeLeft, bonusKey, onAnswer }: Props) {
  const pct = Math.min((timeLeft / INITIAL_TIME) * 100, 100);

  return (
    <div className="q-panel">
      <div className="score-row">
        <div className={scoreTierClass(score)}>PUNTAJE: <span>{score}</span></div>
        <div className={`diff-tag ${diff}`}>{diffLabel[diff]}</div>
      </div>

      {/* Timer */}
      <div className="timer-wrap">
        <div className="timer-track">
          <div className={timerColorClass(timeLeft)} style={{ width: `${pct}%` }} />
        </div>
        <span className={`timer-label ${timeLeft <= 5 ? 'danger' : ''}`}>
          {timeLeft}s
        </span>
        <div className="timer-bonus-wrap">
          {bonusKey > 0 && <span key={bonusKey} className="timer-bonus">+3s</span>}
        </div>
      </div>

      <div className="q-text">{question?.question ?? ''}</div>
      {question && (
        <AnswerGrid question={question} answered={answered} onAnswer={onAnswer} />
      )}
    </div>
  );
}
