import { Question } from "./types";

export const questions: Question[] = [
  // Yes/No questions
  {
    type: "yesno",
    id: "disney-childhood",
    question: "Did you watch Disney in your childhood?",
  },
  {
    type: "yesno",
    id: "disney-plus",
    question: "Do you have Disney plus?",
  },
  {
    type: "yesno",
    id: "long-walks",
    question: "Do you enjoy long walks (on the beach)?",
  },
  // Slider questions
  {
    type: "slider",
    id: "money-spend",
    question: "How much money are you willing to spend?",
    min: 0,
    max: 10000,
    step: 100,
    labels: ["$0", "$2,500", "$5,000", "$7,500", "$10,000+"],
  },
  {
    type: "slider",
    id: "architecture-wow",
    question: "How easily are you wowed by cool architecture?",
    min: 1,
    max: 10,
    step: 1,
    labels: ["Not easily", "", "", "", "Very easily"],
  },
  // Text question
  {
    type: "text",
    id: "food-preference",
    question: "What kind of food do you like?",
    placeholder: "e.g., Italian, Mexican, Asian, etc.",
  },
  // Image selection question
  {
    type: "images",
    id: "movies-watched",
    question: "Select the movies that you have watched",
    options: [
      { id: "lion-king", label: "The Lion King", imageUrl: "" },
      { id: "frozen", label: "Frozen", imageUrl: "" },
      { id: "moana", label: "Moana", imageUrl: "" },
      { id: "toy-story", label: "Toy Story", imageUrl: "" },
      { id: "finding-nemo", label: "Finding Nemo", imageUrl: "" },
      { id: "aladdin", label: "Aladdin", imageUrl: "" },
      { id: "beauty-beast", label: "Beauty and the Beast", imageUrl: "" },
      { id: "little-mermaid", label: "The Little Mermaid", imageUrl: "" },
      { id: "coco", label: "Coco", imageUrl: "" },
      { id: "encanto", label: "Encanto", imageUrl: "" },
      { id: "zootopia", label: "Zootopia", imageUrl: "" },
      { id: "inside-out", label: "Inside Out", imageUrl: "" },
    ],
  },
];
