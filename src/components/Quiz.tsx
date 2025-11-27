import { useState } from 'react';
import { ChevronLeft, ChevronRight, Send } from 'lucide-react';
import QuizQuestion from './QuizQuestion';
import Timer from './Timer';
import { QuizQuestion as QuizQuestionType, QuizResult } from '../types/quiz';
import { submitQuiz, QuizConfig } from '../services/api';

interface QuizProps {
  config: QuizConfig;
  questions: QuizQuestionType[];
  onSubmit: (result: QuizResult) => void;
}

export default function Quiz({ config, questions, onSubmit }: QuizProps) {
  const quizConfig = config.quizPage;
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Map<number, number>>(new Map());
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];

  const handleSelectOption = (optionIndex: number) => {
    setUserAnswers(new Map(userAnswers.set(currentQuestion.id, optionIndex)));
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true);
      
      // Prepare answers for API submission - include ALL questions
      // For unanswered questions, send selectedOption as null
      const answersArray = questions.map(question => {
        const userAnswer = userAnswers.get(question.id);
        return {
          questionId: question.id,
          selectedOption: userAnswer !== undefined ? userAnswer : null,
        };
      });

      console.log('Submitting quiz with answers:', {
        totalQuestions: questions.length,
        answeredQuestions: userAnswers.size,
        unansweredQuestions: questions.length - userAnswers.size,
        answers: answersArray
      });

      // Submit to backend and get validated results
      const result = await submitQuiz(answersArray);
      
      onSubmit(result);
    } catch (error) {
      console.error('Error submitting quiz:', error);
      alert('Failed to submit quiz. Please try again.');
      setIsSubmitting(false);
    }
  };

  const answeredCount = userAnswers.size;
  const allAnswered = answeredCount === questions.length;

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 mb-1">{quizConfig.title}</h1>
              <p className="text-sm text-slate-600">
                {answeredCount} of {questions.length} {quizConfig.questionsAnsweredText}
              </p>
            </div>
            <Timer 
              durationMinutes={config.durationMinutes} 
              onTimeUp={() => {
                console.log('⏰ Timer expired! Auto-submitting quiz...');
                console.log('Answered questions:', userAnswers.size, 'of', questions.length);
                handleSubmit();
              }} 
            />
          </div>
        </div>

        <QuizQuestion
          question={currentQuestion}
          questionNumber={currentQuestionIndex + 1}
          totalQuestions={questions.length}
          selectedOption={userAnswers.get(currentQuestion.id) ?? null}
          onSelectOption={handleSelectOption}
        />

        {/* Navigation */}
        <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 mt-6">
          <div className="flex flex-col gap-6">
            {/* Question Numbers */}
            <div className="flex flex-wrap gap-2 justify-center">
              {questions.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentQuestionIndex(index)}
                  className={`w-10 h-10 rounded-lg font-medium text-sm transition-all ${
                    index === currentQuestionIndex
                      ? 'bg-indigo-600 text-white shadow-md'
                      : userAnswers.has(questions[index].id)
                      ? 'bg-indigo-100 text-indigo-700 border-2 border-indigo-300'
                      : 'bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200'
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-200">
              <button
                onClick={handlePrevious}
                disabled={currentQuestionIndex === 0}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-all disabled:opacity-40 disabled:cursor-not-allowed bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200"
              >
                <ChevronLeft className="w-4 h-4" />
                {quizConfig.previousButtonText}
              </button>

              {currentQuestionIndex === questions.length - 1 ? (
                <button
                  onClick={handleSubmit}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-semibold transition-all ${
                    !isSubmitting
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-500/30'
                      : 'bg-slate-300 text-slate-500 cursor-not-allowed'
                  }`}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? quizConfig.submittingButtonText : quizConfig.submitButtonText}
                  <Send className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-lg font-semibold transition-all bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-500/30"
                >
                  {quizConfig.nextButtonText}
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>

            {!allAnswered && currentQuestionIndex === questions.length - 1 && (
              <div className="text-center text-sm text-amber-600 pt-2">
                You can submit with unanswered questions. Unanswered questions will be marked as "Not Attempted".
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
