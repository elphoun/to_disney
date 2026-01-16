import { YesNoQuestion as YesNoQuestionType } from '../types';

interface YesNoQuestionProps {
  question: YesNoQuestionType;
  value: boolean | null;
  onChange: (value: boolean) => void;
}

export default function YesNoQuestion({ question, value, onChange }: YesNoQuestionProps) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-center mb-8 text-black">{question.question}</h2>
      <div className="flex gap-6 justify-center">
        <button
          onClick={() => onChange(true)}
          className={`px-12 py-6 text-xl font-semibold rounded-lg transition-all ${
            value === true
              ? 'bg-blue-600 text-white shadow-lg scale-105'
              : 'bg-white text-gray-800 hover:bg-gray-100'
          }`}
        >
          Yes
        </button>
        <button
          onClick={() => onChange(false)}
          className={`px-12 py-6 text-xl font-semibold rounded-lg transition-all ${
            value === false
              ? 'bg-blue-600 text-white shadow-lg scale-105'
              : 'bg-white text-gray-800 hover:bg-gray-100'
          }`}
        >
          No
        </button>
      </div>
    </div>
  );
}
