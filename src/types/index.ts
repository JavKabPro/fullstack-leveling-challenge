export type GameState = 'start' | 'playing' | 'gameover';

export interface BalloonProps {
  id: string;
  x: number; // percentage (0 to 100)
  speed: number; // duration in seconds (e.g. 3 to 7)
  color: string;
}
