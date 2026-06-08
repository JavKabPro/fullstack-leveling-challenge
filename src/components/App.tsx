import React, { useState } from 'react';
import type { GameState } from '../types';
import { StartScreen } from './StartScreen';
import { GameScreen } from './GameScreen';
import { GameOverScreen } from './GameOverScreen';
import '../styles/index.css'; // Load global styles

export const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('start');
  const [finalScore, setFinalScore] = useState(0);
  const [finalPopped, setFinalPopped] = useState(0);
  const [finalEscaped, setFinalEscaped] = useState(0);

  const startGame = () => {
    setGameState('playing');
  };

  const handleGameOver = (score: number, popped: number, escaped: number) => {
    setFinalScore(score);
    setFinalPopped(popped);
    setFinalEscaped(escaped);
    setGameState('gameover');
  };

  return (
    <>
      {gameState === 'start' && <StartScreen onStart={startGame} />}
      {gameState === 'playing' && <GameScreen onGameOver={handleGameOver} />}
      {gameState === 'gameover' && <GameOverScreen score={finalScore} popped={finalPopped} escaped={finalEscaped} onRestart={startGame} />}
    </>
  );
};

export default App;
