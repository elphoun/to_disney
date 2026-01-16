import { Question } from "./types";
import YesNoQuestion from "./qtypes/YesNoQuestion";
import SliderQuestion from "./qtypes/SliderQuestion";
import TextQuestion from "./qtypes/TextQuestion";
import ImageQuestion from "./qtypes/ImageQuestion";

interface QuestionRendererProps {
  question: Question;
  answer: boolean | number | string | string[] | null | undefined;
  onAnswer: (value: boolean | number | string | string[]) => void;
}

export default function QuestionRenderer({ question, answer, onAnswer }: QuestionRendererProps) {
  switch (question.type) {
    case "yesno":
      return (
        <YesNoQuestion
          question={question}
          value={(typeof answer === "boolean" ? answer : null)}
          onChange={onAnswer}
        />
      );
    case "slider":
      return (
        <SliderQuestion
          question={question}
          value={(typeof answer === "number" ? answer : null)}
          onChange={onAnswer}
        />
      );
    case "text":
      return (
        <TextQuestion
          question={question}
          value={(typeof answer === "string" ? answer : "")}
          onChange={onAnswer}
        />
      );
    case "images":
      return (
        <ImageQuestion
          question={question}
          value={(Array.isArray(answer) ? answer : [])}
          onChange={onAnswer}
        />
      );
  }
}
