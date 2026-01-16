'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { questions } from './questions';
import { Answers } from './types';
import QuizContent from './components/QuizContent';
import FinishScreen from '../finish/FinishScreen';

export default function Quiz() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const questionParam = searchParams.get('q');
  
  // Initialize question index from URL or default to 0
  const initialIndex = questionParam ? Math.max(0, Math.min(parseInt(questionParam) - 1, questions.length - 1)) : 0;
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(initialIndex);
  const [answers, setAnswers] = useState<Answers>({});
  const [isFinished, setIsFinished] = useState(searchParams.get('finish') === 'true');

  // Sync URL when question index changes
  useEffect(() => {
    if (!isFinished && currentQuestionIndex >= 0 && currentQuestionIndex < questions.length) {
      const newUrl = `/quiz?q=${currentQuestionIndex + 1}`;
      router.replace(newUrl, { scroll: false });
    }
  }, [currentQuestionIndex, isFinished, router]);

  const currentQuestion = questions[currentQuestionIndex];
  const currentAnswer = answers[currentQuestion.id];

  const handleAnswer = (value: boolean | number | string | string[]) => {
    setAnswers({ ...answers, [currentQuestion.id]: value });
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handleFinish = () => {
    setIsFinished(true);
    router.replace('/quiz?finish=true', { scroll: false });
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
    router.replace('/quiz?q=1', { scroll: false });
  };

  const handleGoHome = () => {
    router.push('/');
  };

  const isAnswerValid = () => {
    if (currentAnswer === null || currentAnswer === undefined) return false;
    if (currentQuestion.type === 'text' && typeof currentAnswer === 'string' && !currentAnswer.trim()) return false;
    if (currentQuestion.type === 'images' && Array.isArray(currentAnswer) && currentAnswer.length === 0) return false;
    return true;
  };

  // Finish Screen
  if (isFinished || searchParams.get('finish') === 'true') {
    return <FinishScreen questions={questions} answers={answers} onRetake={handleRetake} />;
  }

  return (
    <QuizContent
      currentQuestion={currentQuestion}
      currentAnswer={currentAnswer}
      currentQuestionIndex={currentQuestionIndex}
      totalQuestions={questions.length}
      isAnswerValid={isAnswerValid()}
      onAnswer={handleAnswer}
      onNext={handleNext}
      onPrevious={handlePrevious}
      onFinish={handleFinish}
      onGoHome={handleGoHome}
    />
  );
}
