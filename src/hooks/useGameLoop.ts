import { useState, useEffect, useCallback } from 'react';
import type { BalloonProps } from '../types';

const COLORS = ['#c01818ff', '#285aa9ff', '#1d8a65ff', '#a67114ff', '#a682f8ff', '#b3236bff'];

export const useGameLoop = (isPlaying: boolean) => {
  const [balloons, setBalloons] = useState<BalloonProps[]>([]);

  const addBalloons = useCallback(() => {
    const count = Math.floor(Math.random() * 3) + 1; // 1 to 3 balloons
    const newBalloons: BalloonProps[] = [];

    for (let i = 0; i < count; i++) {
      newBalloons.push({
        id: Math.random().toString(36).substring(2, 9),
        x: Math.floor(Math.random() * 80) + 10, // 10% to 90%
        speed: Math.random() * 4 + 3, // 3s to 7s duration
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
    }

    setBalloons((prev) => [...prev, ...newBalloons]);
  }, []);

  useEffect(() => {
    let interval: number | undefined;

    if (isPlaying) {
      // Create balloons every 1 to 2 seconds
      const scheduleNextBalloons = () => {
        const nextDelay = Math.random() * 1000 + 1000; // 1s to 2s
        interval = window.setTimeout(() => {
          addBalloons();
          scheduleNextBalloons();
        }, nextDelay);
      };

      scheduleNextBalloons();
    }

    return () => {
      if (interval) clearTimeout(interval);
    };
  }, [isPlaying, addBalloons]);

  const removeBalloon = useCallback((id: string) => {
    setBalloons((prev) => prev.filter((b) => b.id !== id));
  }, []);

  const resetBalloons = useCallback(() => {
    setBalloons([]);
  }, []);

  return { balloons, removeBalloon, resetBalloons };
};
