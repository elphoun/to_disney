"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Question, Answers } from "../quiz/types";
import Button from "../components/Button";

interface FinishScreenProps {
  questions: Question[];
  answers: Answers;
  onRetake: () => void;
}

type Step = "finish" | "review" | "results";

export default function FinishScreen({ questions, answers, onRetake }: FinishScreenProps) {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<Step>("finish");

  const handleGoHome = () => {
    router.push("/");
  };

  const formatAnswer = (question: Question, answer: boolean | number | string | string[] | null | undefined): string => {
    if (answer === null || answer === undefined) return "Not answered";
    
    switch (question.type) {
      case "yesno":
        return typeof answer === "boolean" ? (answer ? "Yes" : "No") : "Not answered";
      case "slider":
        if (typeof answer === "number") {
          if (question.id === "money-spend") {
            return `$${answer.toLocaleString()}`;
          }
          return answer.toString();
        }
        return "Not answered";
      case "text":
        return typeof answer === "string" ? (answer || "Not answered") : "Not answered";
      case "images":
        if (Array.isArray(answer) && answer.length > 0) {
          const selectedMovies = question.options
            .filter(opt => answer.includes(opt.id))
            .map(opt => opt.label);
          return selectedMovies.join(", ");
        }
        return "None selected";
      default:
        return String(answer);
    }
  };

  const calculateResults = () => {
    const totalQuestions = questions.length;
    const answeredQuestions = questions.filter(q => answers[q.id] !== null && answers[q.id] !== undefined).length;
    const completionRate = Math.round((answeredQuestions / totalQuestions) * 100);
    
    // Calculate some fun results based on answers
    const hasDisneyPlus = answers["disney-plus"] === true;
    const watchedDisney = answers["disney-childhood"] === true;
    const moneySpend = typeof answers["money-spend"] === "number" ? answers["money-spend"] : 0;
    const moviesWatched = Array.isArray(answers["movies-watched"]) ? answers["movies-watched"].length : 0;
    
    let disneyLevel = "Casual Fan";
    if (watchedDisney && hasDisneyPlus && moviesWatched >= 5) {
      disneyLevel = "Disney Superfan! 🎭";
    } else if (watchedDisney && (hasDisneyPlus || moviesWatched >= 3)) {
      disneyLevel = "Disney Enthusiast! ✨";
    } else if (watchedDisney || moviesWatched >= 2) {
      disneyLevel = "Disney Fan 🌟";
    }

    return {
      completionRate,
      answeredQuestions,
      totalQuestions,
      disneyLevel,
      moneySpend,
      moviesWatched,
    };
  };

  const results = calculateResults();

  const renderFinishStep = () => (
    <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
      <div className="text-center mb-8">
        <div className="text-6xl mb-4">🎉</div>
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Quiz Complete!</h1>
        <p className="text-xl text-gray-600">Thank you for completing the quiz!</p>
      </div>

      <div className="mt-8 flex justify-center">
        <Button
          text="Review Your Answers"
          onClick={() => setCurrentStep("review")}
          variant="primary"
          size="lg"
        />
      </div>
    </div>
  );

  const renderReviewStep = () => (
    <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Review Your Answers</h1>
        <p className="text-xl text-gray-600">Take a look at what you answered</p>
      </div>

      <div className="border-t border-gray-200 pt-8 mt-8">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800">Your Answers:</h2>
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {questions.map((question) => (
            <div key={question.id} className="border-b border-gray-100 pb-4 last:border-b-0">
              <div className="font-semibold text-gray-700 mb-2">{question.question}</div>
              <div className="text-gray-600 pl-4">{formatAnswer(question, answers[question.id])}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex justify-center gap-4">
        <Button
          text="Back"
          onClick={() => setCurrentStep("finish")}
          variant="gray"
          size="md"
        />
        <Button
          text="See Results"
          onClick={() => setCurrentStep("results")}
          variant="primary"
          size="md"
        />
      </div>
    </div>
  );

  const renderResultsStep = () => (
    <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
      <div className="text-center mb-8">
        <div className="text-6xl mb-4">🏆</div>
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Your Results</h1>
      </div>

      <div className="space-y-6">
        <div className="bg-linear-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-700 mb-2">{results.disneyLevel}</div>
            <p className="text-gray-600">Your Disney Profile</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-sm text-gray-600 mb-1">Completion Rate</div>
            <div className="text-2xl font-bold text-gray-800">{results.completionRate}%</div>
            <div className="text-xs text-gray-500 mt-1">
              {results.answeredQuestions} of {results.totalQuestions} questions answered
            </div>
          </div>

          {typeof answers["money-spend"] === "number" && (
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-sm text-gray-600 mb-1">Budget</div>
              <div className="text-2xl font-bold text-gray-800">
                ${results.moneySpend.toLocaleString()}
              </div>
            </div>
          )}

          {Array.isArray(answers["movies-watched"]) && (
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-sm text-gray-600 mb-1">Movies Watched</div>
              <div className="text-2xl font-bold text-gray-800">{results.moviesWatched}</div>
              <div className="text-xs text-gray-500 mt-1">Disney movies selected</div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 flex justify-center gap-4">
        <Button
          text="Back to Home"
          onClick={handleGoHome}
          variant="gray"
          size="md"
        />
        <Button
          text="Retake Quiz"
          onClick={onRetake}
          variant="primary"
          size="md"
        />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-linear-to-br from-cyan-100 via-blue-100 to-cyan-200">
      <div className="w-full max-w-4xl">
        {/* Home Button */}
        <div className="mb-4">
          <Button variant="redirect" onClick={handleGoHome}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </Button>
        </div>

        {currentStep === "finish" && renderFinishStep()}
        {currentStep === "review" && renderReviewStep()}
        {currentStep === "results" && renderResultsStep()}
      </div>
    </div>
  );
}
