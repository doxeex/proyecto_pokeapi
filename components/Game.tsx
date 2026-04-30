'use client';
import { useEffect, useRef, useState } from 'react';
import { useGame } from '@/hooks/useGame';
import { useAudio } from '@/hooks/useAudio';
import Background from './Background';
import FlashOverlay from './FlashOverlay';
import MenuScreen from './screens/MenuScreen';
import OptionsScreen from './screens/OptionsScreen';
import DifficultyScreen from './screens/DifficultyScreen';
import GenerationScreen from './screens/GenerationScreen';
import GameScreen from './screens/GameScreen';
import GameoverScreen from './screens/GameoverScreen';

const HS_KEY = 'pkmn-highscore';

export default function Game() {
  const { state, loading, flash, bonusKey, nav, goBackFromScreen, startGame, chooseGen, answer, retryGame, timeLeft } = useGame();
  const { vol, soundOn, bgmRef, startBGM, toggleMusic, updateVolume } = useAudio();
  const [highScore, setHighScore] = useState(0);

  // Load high score from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(HS_KEY);
    if (saved) setHighScore(parseInt(saved, 10));
  }, []);

  // Update high score when reaching game over with a new record
  useEffect(() => {
    if (state.screen === 's-gameover' && state.score > highScore) {
      setHighScore(state.score);
      localStorage.setItem(HS_KEY, String(state.score));
    }
  }, [state.screen, state.score, highScore]);

  // Start BGM on first user interaction
  useEffect(() => {
    const handler = () => startBGM();
    document.addEventListener('click', handler, { once: true });
    return () => document.removeEventListener('click', handler);
  }, [startBGM]);

  const screen = state.screen;

  return (
    <>
      <Background />
      <FlashOverlay flash={flash} />

      {/* Back button */}
      {screen !== 's-menu' && screen !== 's-game' && (
        <button id="back-btn" style={{ display: 'block' }} onClick={() => goBackFromScreen(screen)}>
          ◀ VOLVER
        </button>
      )}

      {/* Music button */}
      <button
        id="music-btn" className={screen === 's-game' ? 'show' : ''}
        onClick={toggleMusic} title="Música ON/OFF"
        style={{ color: soundOn ? '#a0e070' : '#556655' }}
      >
        {soundOn ? '🎵' : '🔇'}
      </button>

      {/* Audio element */}
      <audio ref={bgmRef} loop preload="auto">
        <source src="/bgm.mp3" type="audio/mpeg" />
      </audio>

      {/* Screens */}
      {screen === 's-menu' && (
        <MenuScreen
          highScore={highScore}
          onStart={() => nav('s-difficulty')}
          onOptions={() => nav('s-options')}
        />
      )}
      {screen === 's-options' && (
        <OptionsScreen vol={vol} onVolumeChange={updateVolume} />
      )}
      {screen === 's-difficulty' && (
        <DifficultyScreen onSelect={startGame} />
      )}
      {screen === 's-generation' && (
        <GenerationScreen onSelect={chooseGen} />
      )}
      {screen === 's-game' && (
        <GameScreen
          score={state.score}
          diff={state.diff}
          question={state.question}
          answered={state.answered}
          loading={loading}
          timeLeft={timeLeft}
          bonusKey={bonusKey}
          onAnswer={(idx) => state.question && answer(idx, state.question)}
        />
      )}
      {screen === 's-gameover' && (
        <GameoverScreen
          score={state.score}
          lastQ={state.lastQ}
          isNewRecord={state.score > 0 && state.score >= highScore}
          onMenu={() => nav('s-menu')}
          onRetry={retryGame}
        />
      )}

      <footer id="game-footer">
        Proyecto de portafolio · construido con{' '}
        <a href="https://pokeapi.co/" target="_blank" rel="noopener">PokéAPI</a>
        {' '}y{' '}
        <a href="https://nextjs.org/" target="_blank" rel="noopener">Next.js</a>
        <span className="disclaimer">Pokémon © Nintendo / Game Freak / The Pokémon Company. Proyecto fan no oficial sin fines de lucro.</span>
      </footer>
    </>
  );
}
