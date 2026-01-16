import { SliderQuestion as SliderQuestionType } from "../types";

interface SliderQuestionProps {
  question: SliderQuestionType;
  value: number | null;
  onChange: (value: number) => void;
}

export default function SliderQuestion({ question, value, onChange }: SliderQuestionProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(Number(e.target.value));
  };

  // Calculate breakpoints for stop areas
  const numStops = question.labels.length;
  const stopPositions = Array.from({ length: numStops }, (_, i) => {
    return question.min + (i * (question.max - question.min)) / (numStops - 1);
  });

  const currentValue = value ?? question.min;
  const percentage = ((currentValue - question.min) / (question.max - question.min)) * 100;

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-center mb-8 text-black">{question.question}</h2>
      <div className="px-4">
        <div className="relative">
          {/* Stop area indicators */}
          <div className="absolute top-0 left-0 right-0 h-3 flex">
            {stopPositions.map((stop, index) => (
              <div
                key={index}
                className="flex-1 border-r-2 border-gray-300 last:border-r-0"
              />
            ))}
          </div>
          <input
            type="range"
            min={question.min}
            max={question.max}
            step={question.step}
            value={currentValue}
            onChange={handleChange}
            className="relative w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600 z-10"
            style={{
              background: `linear-gradient(to right, #2563eb 0%, #2563eb ${percentage}%, #e5e7eb ${percentage}%, #e5e7eb 100%)`
            }}
          />
        </div>
        <div className="flex justify-between mt-4 text-sm text-black">
          {question.labels.map((label, index) => (
            <span key={index} className="text-center flex-1">{label}</span>
          ))}
        </div>
        {value !== null && (
          <div className="text-center mt-4">
            <span className="text-xl font-semibold text-black">
              {question.id === "money-spend" ? `$${value.toLocaleString()}` : value}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
