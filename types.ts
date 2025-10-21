
export enum GameState {
  Setup = 'setup',
  Loading = 'loading',
  Playing = 'playing',
  GameOver = 'gameover',
  Error = 'error',
}

export interface GameTurn {
  narrative: string;
  question: string;
  options: string[];
  correctAnswer: string;
  isGameOver: boolean;
}

export interface GameHistoryEntry {
  role: 'user' | 'model';
  parts: { text: string }[];
}
