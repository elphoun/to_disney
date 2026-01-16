"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { questions } from "./questions";
import { Answers } from "./types";
import QuizContent from "./QuizContent";
import FinishScreen from "../finish/FinishScreen";

// Fisher-Yates shuffle algorithm
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export default function Quiz() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const questionParam = searchParams.get("q");
  
  // Shuffle questions once per quiz session
  const [shuffledQuestions, setShuffledQuestions] = useState<typeof questions>(() => shuffleArray(questions));
  
  // Initialize question index from URL or default to 0
  const initialIndex = questionParam ? Math.max(0, Math.min(parseInt(questionParam) - 1, shuffledQuestions.length - 1)) : 0;
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(initialIndex);
  const [answers, setAnswers] = useState<Answers>({});
  const [isFinished, setIsFinished] = useState(searchParams.get("finish") === "true");

  // Sync URL when question index changes
  useEffect(() => {
    if (!isFinished && currentQuestionIndex >= 0 && currentQuestionIndex < shuffledQuestions.length) {
      const newUrl = `/quiz?q=${currentQuestionIndex + 1}`;
      router.replace(newUrl, { scroll: false });
    }
  }, [currentQuestionIndex, isFinished, router, shuffledQuestions.length]);

  const currentQuestion = shuffledQuestions[currentQuestionIndex];
  const currentAnswer = answers[currentQuestion.id];

  const handleAnswer = (value: boolean | number | string | string[]) => {
    setAnswers({ ...answers, [currentQuestion.id]: value });
  };

  const handleNext = () => {
    if (currentQuestionIndex < shuffledQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handleFinish = () => {
    setIsFinished(true);
    router.replace("/quiz?finish=true", { scroll: false });
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleRetake = () => {
    setCurrentQuestionIndex(0);
    setAnswers({});
    setIsFinished(false);
    setShuffledQuestions(shuffleArray(questions)); // Shuffle questions for retake
    router.replace("/quiz?q=1", { scroll: false });
  };

  const handleGoHome = () => {
    router.push("/");
  };

  const isAnswerValid = () => {
    if (currentAnswer === null || currentAnswer === undefined) return false;
    if (currentQuestion.type === "text" && typeof currentAnswer === "string" && !currentAnswer.trim()) return false;
    if (currentQuestion.type === "images" && Array.isArray(currentAnswer) && currentAnswer.length === 0) return false;
    return true;
  };

  // Finish Screen
  if (isFinished || searchParams.get("finish") === "true") {
    return <FinishScreen questions={shuffledQuestions} answers={answers} onRetake={handleRetake} />;
  }

  return (
    <QuizContent
      currentQuestion={currentQuestion}
      currentAnswer={currentAnswer}
      currentQuestionIndex={currentQuestionIndex}
      totalQuestions={shuffledQuestions.length}
      isAnswerValid={isAnswerValid()}
      onAnswer={handleAnswer}
      onNext={handleNext}
      onPrevious={handlePrevious}
      onFinish={handleFinish}
      onGoHome={handleGoHome}
    />
  );
}
