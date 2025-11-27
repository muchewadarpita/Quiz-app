export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface UserAnswer {
  questionId: number;
  selectedOption: number;
}

export interface QuizResult {
  score: number;
  totalQuestions: number;
  answers: {
    question: QuizQuestion;
    userAnswer: number | null;
    isCorrect: boolean | null;
    isAttempted: boolean;
  }[];
}
