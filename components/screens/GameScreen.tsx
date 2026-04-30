import type { Question, Difficulty } from '@/types/game';
import PokePanel from '@/components/game/PokePanel';
import QuestionPanel from '@/components/game/QuestionPanel';

type Props = {
  score: number;
  diff: Difficulty;
  question: Question | null;
  answered: boolean;
  loading: boolean;
  timeLeft: number;
  bonusKey: number;
  onAnswer: (idx: number) => void;
};

export default function GameScreen({ score, diff, question, answered, loading, timeLeft, bonusKey, onAnswer }: Props) {
  return (
    <div id="s-game" className="screen active">
      <div className="game-layout">
        <PokePanel question={question} loading={loading} />
        <QuestionPanel
          score={score}
          diff={diff}
          question={question}
          answered={answered}
          timeLeft={timeLeft}
          bonusKey={bonusKey}
          onAnswer={onAnswer}
        />
      </div>
    </div>
  );
}
