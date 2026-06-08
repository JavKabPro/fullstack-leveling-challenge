import { useState, useEffect, useCallback, useRef } from 'react';

export const useTimer = (initialTime: number, isPlaying: boolean, onTimeUp: () => void) => {
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const savedOnTimeUp = useRef(onTimeUp);

  useEffect(() => {
    savedOnTimeUp.current = onTimeUp;
  }, [onTimeUp]);

  useEffect(() => {
    let timer: number | undefined;

    if (isPlaying && timeLeft > 0) {
      timer = window.setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            savedOnTimeUp.current();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isPlaying]);

  const resetTimer = useCallback(() => {
    setTimeLeft(initialTime);
  }, [initialTime]);

  // Format time as MM:SS
  const formatTime = () => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return { timeLeft, formatTime, resetTimer };
};
