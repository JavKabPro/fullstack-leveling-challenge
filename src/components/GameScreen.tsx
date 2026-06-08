import React, { useEffect, useState } from 'react';
import { Balloon } from './Balloon';
import { Timer } from './Timer';
import { Score } from './Score';
import { useGameLoop } from '../hooks/useGameLoop';
import { useTimer } from '../hooks/useTimer';
import styles from '../styles/GameScreen.module.css';

interface Props {
  onGameOver: (score: number, popped: number, escaped: number) => void;
}

export const GameScreen: React.FC<Props> = ({ onGameOver }) => {
  const [score, setScore] = useState(0);
  const [escapedCount, setEscapedCount] = useState(0);

  const { balloons, removeBalloon, resetBalloons } = useGameLoop(true);

  const handleTimeUp = () => {
    onGameOver(score, score / 10, escapedCount);
  };

  const { timeLeft, formatTime, resetTimer } = useTimer(30, true, handleTimeUp);

  useEffect(() => {
    // Cleanup on unmount just in case
    return () => {
      resetBalloons();
      resetTimer();
    };
  }, [resetBalloons, resetTimer]);

  const handlePop = (id: string) => {
    setScore(s => s + 10);
    removeBalloon(id);
  };

  const handleEscape = (id: string) => {
    setEscapedCount(c => c + 1);
    removeBalloon(id);
  };

  useEffect(() => {
    if (score >= 100) {
      console.log("¡Felicidades! Alcanzaste los 100 puntos");
    }
  }, [score]);

  return (
    <div className={` ${styles.gameContainer} ${score >= 100 ? styles.celebration : ''}`}>
      <Score score={score} />
      <Timer timeLeft={timeLeft} formattedTime={formatTime()} />

      {balloons.map(b => (
        <Balloon
          key={b.id}
          {...b}
          onPop={handlePop}
          onEscape={handleEscape}
        />
      ))}
    </div>
  );
};
