import { useState, useEffect } from 'react';
import Welcome from './components/Welcome';
import Quiz from './components/Quiz';
import Result from './components/Result';
import { fetchQuestions, fetchQuizConfig, QuizConfig } from './services/api';
import { QuizResult, QuizQuestion } from './types/quiz';

type AppState = 'welcome' | 'quiz' | 'result' | 'loading' | 'error';

function App() {
  const [appState, setAppState] = useState<AppState>('loading');
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [config, setConfig] = useState<QuizConfig | null>(null);
  const [error, setError] = useState<string>('');

  // Fetch questions and config from API on component mount
  useEffect(() => {
    const loadData = async () => {
      try {
        setAppState('loading');
        const [fetchedQuestions, fetchedConfig] = await Promise.all([
          fetchQuestions(),
          fetchQuizConfig()
        ]);
        setQuestions(fetchedQuestions);
        setConfig(fetchedConfig);
        setAppState('welcome');
      } catch (err) {
        console.error('Failed to load data:', err);
        setError(err instanceof Error ? err.message : 'Failed to load quiz data');
        setAppState('error');
      }
    };

    loadData();
  }, []);

  const handleStartQuiz = () => {
    setAppState('quiz');
  };

  const handleSubmitQuiz = (result: QuizResult) => {
    setQuizResult(result);
    setAppState('result');
  };

  const handleRetakeQuiz = () => {
    setQuizResult(null);
    setAppState('welcome');
  };

  const handleRetry = () => {
    setError('');
    setAppState('loading');
    // Reload the page to fetch questions again
    window.location.reload();
  };

  return (
    <>
      {appState === 'loading' && (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-slate-200 border-t-indigo-600 mx-auto mb-4"></div>
            <p className="text-base text-slate-600">
              {config?.loadingPage?.loadingText || 'Loading quiz questions...'}
            </p>
          </div>
        </div>
      )}

      {appState === 'error' && (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-8 max-w-md w-full text-center">
            <div className="text-red-500 text-5xl mb-4">⚠️</div>
            <h2 className="text-xl font-bold text-slate-900 mb-3">
              {config?.errorPage?.errorTitle || 'Error Loading Quiz'}
            </h2>
            <p className="text-slate-600 mb-6 text-sm">{error}</p>
            <button
              onClick={handleRetry}
              className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors duration-200 font-semibold text-sm"
            >
              {config?.errorPage?.tryAgainButtonText || 'Try Again'}
            </button>
            <p className="text-xs text-slate-500 mt-4">
              {config?.errorPage?.serverCheckMessage || 'Make sure the backend server is running on port 5000'}
            </p>
          </div>
        </div>
      )}

      {appState === 'welcome' && questions.length > 0 && config && (
        <Welcome
          config={config}
          totalQuestions={questions.length}
          onStart={handleStartQuiz}
        />
      )}

      {appState === 'quiz' && questions.length > 0 && config && (
        <Quiz
          config={config}
          questions={questions}
          onSubmit={handleSubmitQuiz}
        />
      )}

      {appState === 'result' && quizResult && config && (
        <Result config={config} result={quizResult} onRetake={handleRetakeQuiz} />
      )}
    </>
  );
}

export default App;
