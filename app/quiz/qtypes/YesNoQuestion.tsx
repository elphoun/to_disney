import { YesNoQuestion as YesNoQuestionType } from "../types";
import Button from "../../components/Button";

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
        <Button
          text="Yes"
          onClick={() => onChange(true)}
          variant="option"
          isSelected={value === true}
          size="md"
        />
        <Button
          text="No"
          onClick={() => onChange(false)}
          variant="option"
          isSelected={value === false}
          size="md"
        />
      </div>
    </div>
  );
}
