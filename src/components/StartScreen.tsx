import React from 'react';
import styles from '../styles/Screens.module.css';

interface Props {
  onStart: () => void;
}

export const StartScreen: React.FC<Props> = ({ onStart }) => {
  return (
    <div className={styles.screenContainer}>
      <h1 className={styles.title}>Balloon Pop</h1>
      <p className={styles.scoreText} style={{ textAlign: 'center', maxWidth: '400px', marginBottom: '2rem' }}>
        Tienes 30 segundos para explotar la mayor cantidad de globos posibles.
      </p>
      <button className={styles.primaryButton} onClick={onStart}>
        Jugar
      </button>
    </div>
  );
};
