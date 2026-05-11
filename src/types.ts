
export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
  difficulty: Difficulty;
  fact?: string;
}

export interface PlayerScore {
  name: string;
  score: number;
  date: string;
  difficulty: Difficulty;
}

export interface QuizState {
  currentQuestionIndex: number;
  score: number;
  isFinished: boolean;
  timeLeft: number;
  selectedOption: string | null;
  history: PlayerScore[];
  questions: Question[];
  difficulty: Difficulty;
}
