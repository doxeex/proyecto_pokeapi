'use client';
import { useReducer, useCallback, useState, useRef, useEffect } from 'react';
import type { GameState, Screen, Difficulty, GenKey, Question, LastQuestion, GenRange } from '@/types/game';
import { G_RANGES, Q_TYPES, INITIAL_TIME, MAX_TIME } from '@/lib/constants';
import { GEN } from '@/lib/questions';

type GameAction =
  | { type: 'NAV'; id: Screen }
  | { type: 'START_GAME'; diff: Difficulty }
  | { type: 'CHOOSE_GEN'; genRange: GenRange }
  | { type: 'SET_QUESTION'; question: Question }
  | { type: 'ANSWER_CORRECT' }
  | { type: 'ANSWER_WRONG'; lastQ: LastQuestion }
;

const initial: GameState = {
  screen: 's-menu', diff: 'easy', score: 0,
  answered: false, question: null, genRange: null, lastQ: null,
};

function reducer(s: GameState, a: GameAction): GameState {
  switch (a.type) {
    case 'NAV':           return { ...s, screen: a.id };
    case 'START_GAME':    return { ...s, diff: a.diff, screen: 's-generation' };
    case 'CHOOSE_GEN':    return { ...s, genRange: a.genRange, score: 0, answered: false, lastQ: null, question: null, screen: 's-game' };
    case 'SET_QUESTION':  return { ...s, question: a.question, answered: false };
    case 'ANSWER_CORRECT':return { ...s, score: s.score + 1, answered: true };
    case 'ANSWER_WRONG':  return { ...s, answered: true, lastQ: a.lastQ };
    default:              return s;
  }
}

export function useGame() {
  const [state, dispatch] = useReducer(reducer, initial);
  const [loading, setLoading] = useState(false);
  const [flash, setFlash] = useState<'ok' | 'no' | null>(null);
  const [timeLeft, setTimeLeft] = useState(INITIAL_TIME);
  const [bonusKey, setBonusKey] = useState(0);

  // Always-current ref — avoids stale closures in async callbacks
  const ctxRef = useRef<{ genRange: GenRange | null; diff: Difficulty; question: Question | null }>({
    genRange: null, diff: 'easy', question: null,
  });
  ctxRef.current = { genRange: state.genRange, diff: state.diff, question: state.question };

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const stopTimer = useCallback(() => {
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
  }, []);

  const startTimer = useCallback(() => {
    stopTimer();
    timerRef.current = setInterval(() => {
      setTimeLeft(t => Math.max(0, t - 1));
    }, 1000);
  }, [stopTimer]);

  // Handle timer expiry — triggers game over when time runs out
  useEffect(() => {
    if (timeLeft === 0 && state.screen === 's-game' && !state.answered) {
      stopTimer();
      setFlash('no');
      setTimeout(() => setFlash(null), 300);
      const q = ctxRef.current.question;
      if (q) {
        dispatch({
          type: 'ANSWER_WRONG',
          lastQ: {
            question: q.question,
            correctOption: q.options[q.correctIdx],
            isImgOpts: q.isImgOpts ?? false,
          },
        });
        setTimeout(() => dispatch({ type: 'NAV', id: 's-gameover' }), 1750);
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, state.screen, state.answered, stopTimer]);

  // Manage timer: run only while in-game, not answered, not loading
  useEffect(() => {
    if (state.screen === 's-game' && !state.answered && !loading) {
      startTimer();
    } else {
      stopTimer();
    }
    return stopTimer;
  }, [state.screen, state.answered, loading, startTimer, stopTimer]);

  const loadNextQuestion = useCallback(async (overrideRange?: GenRange | null) => {
    const genRange = overrideRange !== undefined ? overrideRange : ctxRef.current.genRange;
    const { diff } = ctxRef.current;
    setLoading(true);
    try {
      const types = Q_TYPES[diff];
      const type = types[Math.floor(Math.random() * types.length)];
      const question = await GEN[type](genRange);
      dispatch({ type: 'SET_QUESTION', question });
    } catch (e) {
      console.warn(e);
      setTimeout(() => loadNextQuestion(), 900);
    } finally {
      setLoading(false);
    }
  }, []);

  const nav = useCallback((id: Screen) => dispatch({ type: 'NAV', id }), []);

  const goBackFromScreen = useCallback((screen: Screen) => {
    const map: Partial<Record<Screen, Screen>> = {
      's-options': 's-menu', 's-difficulty': 's-menu',
      's-generation': 's-difficulty', 's-gameover': 's-menu',
    };
    nav(map[screen] ?? 's-menu');
  }, [nav]);

  const startGame = useCallback((diff: Difficulty) => {
    dispatch({ type: 'START_GAME', diff });
    ctxRef.current.diff = diff;
  }, []);

  const chooseGen = useCallback(async (genKey: GenKey) => {
    const genRange = G_RANGES[genKey];
    ctxRef.current.genRange = genRange;
    setTimeLeft(INITIAL_TIME);
    dispatch({ type: 'CHOOSE_GEN', genRange });
    await loadNextQuestion(genRange);
  }, [loadNextQuestion]);

  const answer = useCallback(async (idx: number, question: Question) => {
    const ok = idx === question.correctIdx;
    stopTimer();
    setFlash(ok ? 'ok' : 'no');
    setTimeout(() => setFlash(null), 300);
    if (ok) {
      setTimeLeft(t => Math.min(t + 3, MAX_TIME)); // +3 seconds bonus, capped at MAX_TIME
      setBonusKey(k => k + 1);
      dispatch({ type: 'ANSWER_CORRECT' });
      setTimeout(() => loadNextQuestion(), 1100);
    } else {
      dispatch({
        type: 'ANSWER_WRONG',
        lastQ: {
          question: question.question,
          correctOption: question.options[question.correctIdx],
          isImgOpts: question.isImgOpts ?? false,
        },
      });
      setTimeout(() => dispatch({ type: 'NAV', id: 's-gameover' }), 1750);
    }
  }, [loadNextQuestion, stopTimer]);

  const retryGame = useCallback(() => {
    nav('s-difficulty');
  }, [nav]);

  return { state, loading, flash, bonusKey, nav, goBackFromScreen, startGame, chooseGen, answer, retryGame, timeLeft };
}
