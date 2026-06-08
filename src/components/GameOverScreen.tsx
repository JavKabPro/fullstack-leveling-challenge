import React from 'react';
import styles from '../styles/Screens.module.css';

interface Props {
  score: number;
  popped: number;
  escaped: number;
  onRestart: () => void;
}

export const GameOverScreen: React.FC<Props> = ({ score, popped, escaped, onRestart }) => {
  return (
    <div className={styles.screenContainer}>
      <h1 className={styles.title}>Game Over</h1>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <p className={styles.scoreText} style={{ marginBottom: '0.5rem', fontWeight: 800 }}>Puntuación Final: {score}</p>
        <p className={styles.scoreText} style={{ marginBottom: '0.5rem', fontSize: '1.25rem', color: '#10b981' }}>Globos Explotados: {popped}</p>
        <p className={styles.scoreText} style={{ marginBottom: '0', fontSize: '1.25rem', color: '#ef4444' }}>Globos Perdidos: {escaped}</p>
      </div>
      <button className={styles.primaryButton} onClick={onRestart}>
        Jugar de nuevo
      </button>
    </div>
  );
};
