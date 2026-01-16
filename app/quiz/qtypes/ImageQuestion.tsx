import { ImageQuestion as ImageQuestionType } from "../types";
import Button from "../../components/Button";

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
          <Button
            key={option.id}
            onClick={() => toggleSelection(option.id)}
            variant="image-select"
            isSelected={value.includes(option.id)}
          >
            {option.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
