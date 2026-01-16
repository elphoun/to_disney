export interface YesNoQuestion {
  type: 'yesno';
  id: string;
  question: string;
}

export interface SliderQuestion {
  type: 'slider';
  id: string;
  question: string;
  min: number;
  max: number;
  step: number;
  labels: string[];
}

export interface TextQuestion {
  type: 'text';
  id: string;
  question: string;
  placeholder?: string;
}

export interface ImageQuestion {
  type: 'images';
  id: string;
  question: string;
  options: { id: string; label: string; imageUrl: string }[];
}

export type Question = YesNoQuestion | SliderQuestion | TextQuestion | ImageQuestion;

export interface Answers {
  [key: string]: boolean | number | string | string[] | null | undefined;
}
