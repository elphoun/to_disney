import { TextQuestion as TextQuestionType } from "../types";

interface TextQuestionProps {
  question: TextQuestionType;
  value: string;
  onChange: (value: string) => void;
}

export default function TextQuestion({ question, value, onChange }: TextQuestionProps) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-center mb-8 text-black">{question.question}</h2>
      <div className="max-w-2xl mx-auto">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={question.placeholder || "Type your answer..."}
          className="w-full px-6 py-4 text-lg text-black border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200"
        />
      </div>
    </div>
  );
}
