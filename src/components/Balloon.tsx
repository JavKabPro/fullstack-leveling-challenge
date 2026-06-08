import React, { useState } from 'react';
import type { BalloonProps } from '../types';
import styles from '../styles/Balloon.module.css';

interface Props extends BalloonProps {
  onPop: (id: string) => void;
  onEscape: (id: string) => void;
}

export const Balloon: React.FC<Props> = ({ id, x, speed, color, onPop, onEscape }) => {
  const [isPopped, setIsPopped] = useState(false);

  const handleAnimationEnd = () => {
    if (!isPopped) {
      onEscape(id);
    }
  };

  const handleClick = (e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation();
    if (isPopped) return;

    setIsPopped(true);

    setTimeout(() => {
      onPop(id);
    }, 200);
  };

  return (
    <div
      className={`${styles.balloonContainer} ${isPopped ? styles.popping : ''}`}
      style={{
        left: `${x}%`,
        animationDuration: `${speed}s`,
      }}
      onClick={handleClick}
      onTouchStart={handleClick}
      onAnimationEnd={handleAnimationEnd} // <-- ¡El nuevo sensor maestro!
    >
      <div
        className={styles.balloon}
        style={{ backgroundColor: color }}
      >
        <div style={{
          position: 'absolute',
          bottom: '-8px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '10px',
          height: '12px',
          clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
          backgroundColor: color
        }} />
      </div>
    </div>
  );
};