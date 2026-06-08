import React from 'react';
import styles from '../styles/HUD.module.css';

interface Props {
  score: number;
}

export const Score: React.FC<Props> = ({ score }) => {
  return (
    <div className={`${styles.hudContainer} ${styles.score}`}>
      <span>Score:</span>
      <span>{score}</span>
    </div>
  );
};
