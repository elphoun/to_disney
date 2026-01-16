import { Question } from '../types';
import QuestionRenderer from './QuestionRenderer';

interface QuizContentProps {
  currentQuestion: Question;
  currentAnswer: boolean | number | string | string[] | null | undefined;
  currentQuestionIndex: number;
  totalQuestions: number;
  isAnswerValid: boolean;
  onAnswer: (value: boolean | number | string | string[]) => void;
  onNext: () => void;
  onPrevious: () => void;
  onFinish: () => void;
  onGoHome: () => void;
}

export default function QuizContent({
  currentQuestion,
  currentAnswer,
  currentQuestionIndex,
  totalQuestions,
  isAnswerValid,
  onAnswer,
  onNext,
  onPrevious,
  onFinish,
  onGoHome,
}: QuizContentProps) {
  const progressPercentage = ((currentQuestionIndex + 1) / totalQuestions) * 100;
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-cyan-100 via-blue-100 to-cyan-200">
      <div className="w-full max-w-4xl">
        {/* Home Button */}
        <div className="mb-4">
          <button
            onClick={onGoHome}
            className="text-black/80 hover:text-black transition-colors flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </button>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-black">
              Question {currentQuestionIndex + 1} of {totalQuestions}
            </span>
            <span className="text-sm font-medium text-black">
              {Math.round(progressPercentage)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-blue-600 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-8">
          <QuestionRenderer
            question={currentQuestion}
            answer={currentAnswer}
            onAnswer={onAnswer}
          />
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between gap-4">
          <button
            onClick={onPrevious}
            disabled={currentQuestionIndex === 0}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              currentQuestionIndex === 0
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-gray-300 text-gray-800 hover:bg-gray-400'
            }`}
          >
            Previous
          </button>
          {isLastQuestion ? (
            <button
              onClick={onFinish}
              disabled={!isAnswerValid}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                !isAnswerValid
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-green-600 text-white hover:bg-green-700'
              }`}
            >
              Finish
            </button>
          ) : (
            <button
              onClick={onNext}
              disabled={!isAnswerValid}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                !isAnswerValid
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              Next
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
