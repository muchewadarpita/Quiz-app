import { QuizQuestion, QuizResult } from '../types/quiz';

// Get API base URL from environment variable, fallback to default
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

interface QuestionsResponse {
  success: boolean;
  count: number;
  data: QuizQuestion[];
}

interface SubmitQuizResponse {
  success: boolean;
  data: QuizResult;
  resultId: string;
}

// Fetch all quiz questions
export const fetchQuestions = async (): Promise<QuizQuestion[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/questions`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const result: QuestionsResponse = await response.json();
    
    if (result.success && result.data) {
      return result.data;
    } else {
      throw new Error(result.message || 'Failed to fetch questions');
    }
  } catch (error) {
    console.error('Error fetching questions:', error);
    throw new Error(error instanceof Error ? error.message : 'Failed to fetch questions. Please ensure the backend server is running.');
  }
};

// Submit quiz answers
export const submitQuiz = async (
  answers: { questionId: number; selectedOption: number | null }[]
): Promise<QuizResult> => {
  try {
    const response = await fetch(`${API_BASE_URL}/results/submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ answers }),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const result: SubmitQuizResponse = await response.json();
    
    if (result.success && result.data) {
      return result.data;
    } else {
      throw new Error('Failed to submit quiz');
    }
  } catch (error) {
    console.error('Error submitting quiz:', error);
    throw new Error(error instanceof Error ? error.message : 'Failed to submit quiz. Please ensure the backend server is running.');
  }
};

// Quiz configuration interface
export interface QuizConfig {
  quizTitle: string;
  quizSubtitle: string;
  durationMinutes: number;
  welcomePage: {
    title: string;
    subtitle: string;
    totalQuestionsLabel: string;
    totalQuestionsDescription: string;
    timeLimitLabel: string;
    timeLimitDescription: string;
    instructionsTitle: string;
    instructions: string[];
    startButtonText: string;
  };
  quizPage: {
    title: string;
    questionsAnsweredText: string;
    previousButtonText: string;
    nextButtonText: string;
    submitButtonText: string;
    submittingButtonText: string;
    answerAllMessage: string;
  };
  resultPage: {
    outstandingMessage: string;
    greatJobMessage: string;
    goodEffortMessage: string;
    keepLearningMessage: string;
    completedMessage: string;
    correctAnswersLabel: string;
    scoreLabel: string;
    totalQuestionsLabel: string;
    detailedReviewTitle: string;
    correctLabel: string;
    wrongLabel: string;
    correctAnswerLabel: string;
    yourAnswerLabel: string;
    explanationLabel: string;
    retakeButtonText: string;
  };
  loadingPage: {
    loadingText: string;
  };
  errorPage: {
    errorTitle: string;
    tryAgainButtonText: string;
    serverCheckMessage: string;
  };
}

interface ConfigResponse {
  success: boolean;
  data: QuizConfig;
}

// Fetch quiz configuration
export const fetchQuizConfig = async (): Promise<QuizConfig> => {
  try {
    const response = await fetch(`${API_BASE_URL}/config`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const result: ConfigResponse = await response.json();
    
    if (result.success && result.data) {
      return result.data;
    } else {
      throw new Error('Failed to fetch quiz configuration');
    }
  } catch (error) {
    console.error('Error fetching quiz config:', error);
    throw new Error(error instanceof Error ? error.message : 'Failed to fetch quiz configuration. Please ensure the backend server is running.');
  }
};

// Legacy export for backward compatibility (will be removed after migration)
export const QUIZ_DURATION_MINUTES = 10;

