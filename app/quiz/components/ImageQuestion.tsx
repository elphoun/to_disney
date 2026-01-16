import { ImageQuestion as ImageQuestionType } from '../types';

interface ImageQuestionProps {
  question: ImageQuestionType;
  value: string[];
  onChange: (value: string[]) => void;
}

export default function ImageQuestion({ question, value, onChange }: ImageQuestionProps) {
  const toggleSelection = (id: string) => {
    if (value.includes(id)) {
      onChange(value.filter((item) => item !== id));
    } else {
      onChange([...value, id]);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-center mb-8 text-black">{question.question}</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {question.options.map((option) => (
          <button
            key={option.id}
            onClick={() => toggleSelection(option.id)}
            className={`relative aspect-[2/3] rounded-lg overflow-hidden border-4 transition-all ${
              value.includes(option.id)
                ? 'border-blue-600 shadow-lg scale-105'
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            <div className="w-full h-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white font-bold text-lg">
              {option.label}
            </div>
            {value.includes(option.id) && (
              <div className="absolute top-2 right-2 bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                ✓
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
