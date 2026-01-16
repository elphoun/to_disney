'use client';

import { useRouter } from 'next/navigation';
import { Question, Answers } from '../quiz/types';

interface FinishScreenProps {
  questions: Question[];
  answers: Answers;
  onRetake: () => void;
}

export default function FinishScreen({ questions, answers, onRetake }: FinishScreenProps) {
  const router = useRouter();

  const handleGoHome = () => {
    router.push('/');
  };

  const formatAnswer = (question: Question, answer: boolean | number | string | string[] | null | undefined): string => {
    if (answer === null || answer === undefined) return 'Not answered';
    
    switch (question.type) {
      case 'yesno':
        return typeof answer === 'boolean' ? (answer ? 'Yes' : 'No') : 'Not answered';
      case 'slider':
        if (typeof answer === 'number') {
          if (question.id === 'money-spend') {
            return `$${answer.toLocaleString()}`;
          }
          return answer.toString();
        }
        return 'Not answered';
      case 'text':
        return typeof answer === 'string' ? (answer || 'Not answered') : 'Not answered';
      case 'images':
        if (Array.isArray(answer) && answer.length > 0) {
          const selectedMovies = question.options
            .filter(opt => answer.includes(opt.id))
            .map(opt => opt.label);
          return selectedMovies.join(', ');
        }
        return 'None selected';
      default:
        return String(answer);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-cyan-100 via-blue-100 to-cyan-200">
      <div className="w-full max-w-4xl">
        {/* Home Button */}
        <div className="mb-4">
          <button
            onClick={handleGoHome}
            className="text-black/80 hover:text-black transition-colors flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">🎉</div>
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Quiz Complete!</h1>
            <p className="text-xl text-gray-600">Thank you for completing the quiz!</p>
          </div>

          <div className="border-t border-gray-200 pt-8 mt-8">
            <h2 className="text-2xl font-semibold mb-6 text-gray-800">Your Answers:</h2>
            <div className="space-y-4">
              {questions.map((question) => (
                <div key={question.id} className="border-b border-gray-100 pb-4 last:border-b-0">
                  <div className="font-semibold text-gray-700 mb-2">{question.question}</div>
                  <div className="text-gray-600 pl-4">{formatAnswer(question, answers[question.id])}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex justify-center gap-4">
            <button
              onClick={handleGoHome}
              className="px-8 py-3 bg-gray-300 text-gray-800 rounded-lg font-semibold hover:bg-gray-400 transition-all"
            >
              Back to Home
            </button>
            <button
              onClick={onRetake}
              className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all"
            >
              Retake Quiz
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
