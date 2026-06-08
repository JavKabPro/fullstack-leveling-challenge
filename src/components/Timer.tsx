import React from 'react';
import styles from '../styles/HUD.module.css';

interface Props {
  timeLeft: number;
  formattedTime: string;
}

export const Timer: React.FC<Props> = ({ timeLeft, formattedTime }) => {
  const isWarning = timeLeft <= 10;

  return (
    <div className={`${styles.hudContainer} ${styles.timer} ${isWarning ? styles.timerWarning : ''}`}>
      <span>Time:</span>
      <span>{formattedTime}</span>
    </div>
  );
};
