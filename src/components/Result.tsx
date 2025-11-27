import { Trophy, CheckCircle, XCircle, RotateCcw, Award } from 'lucide-react';
import { QuizResult } from '../types/quiz';
import { QuizConfig } from '../services/api';

interface ResultProps {
  config: QuizConfig;
  result: QuizResult;
  onRetake: () => void;
}

export default function Result({ config, result, onRetake }: ResultProps) {
  const answeredCount = result.answers.filter(a => a.isAttempted).length;
  const unansweredCount = result.answers.filter(a => !a.isAttempted).length;
  const percentage = answeredCount > 0 ? (result.score / answeredCount) * 100 : 0;
  const resultConfig = config.resultPage;

  const getPerformanceMessage = () => {
    if (percentage >= 90) return { message: resultConfig.outstandingMessage, color: "text-emerald-600", icon: Award };
    if (percentage >= 75) return { message: resultConfig.greatJobMessage, color: "text-indigo-600", icon: Trophy };
    if (percentage >= 60) return { message: resultConfig.goodEffortMessage, color: "text-amber-600", icon: Trophy };
    return { message: resultConfig.keepLearningMessage, color: "text-slate-600", icon: Trophy };
  };

  const performance = getPerformanceMessage();
  const PerformanceIcon = performance.icon;

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Result Summary Card */}
        <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-8 md:p-10 mb-8">
          <div className="text-center mb-8">
            <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 ${
              percentage >= 90 ? 'bg-emerald-100' : 
              percentage >= 75 ? 'bg-indigo-100' : 
              percentage >= 60 ? 'bg-amber-100' : 'bg-slate-100'
            }`}>
              <PerformanceIcon className={`w-8 h-8 ${
                percentage >= 90 ? 'text-emerald-600' : 
                percentage >= 75 ? 'text-indigo-600' : 
                percentage >= 60 ? 'text-amber-600' : 'text-slate-600'
              }`} />
            </div>
            <h1 className={`text-3xl font-bold mb-2 ${
              percentage >= 90 ? 'text-emerald-600' : 
              percentage >= 75 ? 'text-indigo-600' : 
              percentage >= 60 ? 'text-amber-600' : 'text-slate-600'
            }`}>
              {performance.message}
            </h1>
            <p className="text-slate-600">{resultConfig.completedMessage}</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-slate-50 rounded-lg p-6 text-center border border-slate-200">
              <div className="text-3xl font-bold text-slate-900 mb-2">
                {result.score}
              </div>
              <div className="text-sm font-medium text-slate-600">{resultConfig.correctAnswersLabel}</div>
            </div>
            <div className="bg-indigo-50 rounded-lg p-6 text-center border border-indigo-200">
              <div className="text-3xl font-bold text-indigo-600 mb-2">
                {answeredCount > 0 ? percentage.toFixed(0) : 0}%
              </div>
              <div className="text-sm font-medium text-slate-600">{resultConfig.scoreLabel}</div>
            </div>
            <div className="bg-slate-50 rounded-lg p-6 text-center border border-slate-200">
              <div className="text-3xl font-bold text-slate-900 mb-2">
                {result.totalQuestions}
              </div>
              <div className="text-sm font-medium text-slate-600">{resultConfig.totalQuestionsLabel}</div>
            </div>
            {unansweredCount > 0 && (
              <div className="bg-amber-50 rounded-lg p-6 text-center border border-amber-200">
                <div className="text-3xl font-bold text-amber-600 mb-2">
                  {unansweredCount}
                </div>
                <div className="text-sm font-medium text-slate-600">Not Attempted</div>
              </div>
            )}
          </div>

          <button
            onClick={onRetake}
            className="w-full bg-indigo-600 text-white py-3.5 rounded-lg font-semibold hover:bg-indigo-700 transition-colors duration-200 flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/30"
          >
            <RotateCcw className="w-4 h-4" />
            {resultConfig.retakeButtonText}
          </button>
        </div>

        {/* Detailed Review */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900 mb-6">{resultConfig.detailedReviewTitle}</h2>

          {result.answers.map((answer, index) => {
            const isUnattempted = !answer.isAttempted;
            const isCorrect = answer.isCorrect === true;
            const isWrong = answer.isCorrect === false;

            return (
              <div
                key={answer.question.id}
                className={`bg-white rounded-lg shadow-sm border p-6 ${
                  isCorrect ? 'border-emerald-200' : 
                  isWrong ? 'border-red-200' : 
                  'border-amber-200'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">
                    {isCorrect ? (
                      <CheckCircle className="w-6 h-6 text-emerald-600" />
                    ) : isWrong ? (
                      <XCircle className="w-6 h-6 text-red-600" />
                    ) : (
                      <div className="w-6 h-6 rounded-full border-2 border-amber-400 flex items-center justify-center">
                        <span className="text-xs font-bold text-amber-600">?</span>
                      </div>
                    )}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-sm font-medium text-slate-500">
                        Question {index + 1}
                      </span>
                      <span
                        className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
                          isCorrect
                            ? 'bg-emerald-100 text-emerald-700'
                            : isWrong
                            ? 'bg-red-100 text-red-700'
                            : 'bg-amber-100 text-amber-700'
                        }`}
                      >
                        {isCorrect 
                          ? resultConfig.correctLabel 
                          : isWrong 
                          ? resultConfig.wrongLabel 
                          : 'Not Attempted'}
                      </span>
                    </div>

                    <h3 className="text-base font-semibold text-slate-900 mb-4 leading-relaxed">
                      {answer.question.question}
                    </h3>

                    <div className="space-y-2 mb-4">
                      {answer.question.options.map((option, optionIndex) => {
                        const isCorrectOption = optionIndex === answer.question.correctAnswer;
                        const isUserAnswer = optionIndex === answer.userAnswer;
                        const showCorrectBadge = isCorrectOption && (isUnattempted || isWrong);
                        const showUserAnswerBadge = isUserAnswer && isWrong;

                        return (
                          <div
                            key={optionIndex}
                            className={`p-3 rounded-lg border ${
                              isCorrectOption
                                ? 'border-emerald-300 bg-emerald-50'
                                : isUserAnswer && isWrong
                                ? 'border-red-300 bg-red-50'
                                : isUnattempted && isCorrectOption
                                ? 'border-amber-300 bg-amber-50'
                                : 'border-slate-200 bg-slate-50'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium text-slate-700">{option}</span>
                              {showCorrectBadge && (
                                <span className="text-xs font-semibold text-emerald-600 px-2 py-1 bg-emerald-100 rounded">
                                  {resultConfig.correctAnswerLabel}
                                </span>
                              )}
                              {showUserAnswerBadge && (
                                <span className="text-xs font-semibold text-red-600 px-2 py-1 bg-red-100 rounded">
                                  {resultConfig.yourAnswerLabel}
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {(isWrong || isUnattempted) && (
                      <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                        <div className="flex items-start gap-2">
                          <span className="text-sm font-semibold text-slate-700 flex-shrink-0">
                            {resultConfig.explanationLabel}
                          </span>
                          <p className="text-sm text-slate-600 leading-relaxed">
                            {answer.question.explanation}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
