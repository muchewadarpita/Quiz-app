import { Play, Clock, FileQuestion } from 'lucide-react';
import { QuizConfig } from '../services/api';

interface WelcomeProps {
  config: QuizConfig;
  totalQuestions: number;
  onStart: () => void;
}

export default function Welcome({ config, totalQuestions, onStart }: WelcomeProps) {
  const welcomeConfig = config.welcomePage;

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 rounded-2xl mb-6 shadow-lg">
            <FileQuestion className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-3 tracking-tight">
            {welcomeConfig.title}
          </h1>
          <p className="text-lg text-slate-600 max-w-md mx-auto">
            {welcomeConfig.subtitle}
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-8 md:p-10">
          {/* Info Cards */}
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <div className="flex items-center gap-4 p-5 bg-slate-50 rounded-lg border border-slate-200">
              <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                <FileQuestion className="w-6 h-6 text-indigo-600" />
              </div>
              <div>
                <div className="text-sm font-medium text-slate-500 mb-1">{welcomeConfig.totalQuestionsLabel}</div>
                <div className="text-xl font-semibold text-slate-900">{totalQuestions} {welcomeConfig.totalQuestionsDescription}</div>
              </div>
            </div>

            <div className="flex items-center gap-4 p-5 bg-slate-50 rounded-lg border border-slate-200">
              <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-indigo-600" />
              </div>
              <div>
                <div className="text-sm font-medium text-slate-500 mb-1">{welcomeConfig.timeLimitLabel}</div>
                <div className="text-xl font-semibold text-slate-900">{config.durationMinutes} {welcomeConfig.timeLimitDescription}</div>
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 mb-8">
            <h3 className="font-semibold text-slate-900 mb-4 text-base">{welcomeConfig.instructionsTitle}</h3>
            <ul className="space-y-2.5">
              {welcomeConfig.instructions.map((instruction, index) => (
                <li key={index} className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-indigo-600 mt-2"></span>
                  <span>{instruction}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Start Button */}
          <button
            onClick={onStart}
            className="w-full bg-indigo-600 text-white py-4 rounded-lg font-semibold text-base hover:bg-indigo-700 transition-colors duration-200 flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/30"
          >
            <Play className="w-5 h-5" />
            {welcomeConfig.startButtonText}
          </button>
        </div>
      </div>
    </div>
  );
}
