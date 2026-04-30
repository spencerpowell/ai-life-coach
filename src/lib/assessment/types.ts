export type ValueType =
  | "structural"
  | "expressive"
  | "relational"
  | "operational"
  | "strategic";

export type OceanTrait = "O" | "C" | "E" | "A" | "N";

export type OceanScores = Record<OceanTrait, number>;

export type TypeScores = Record<ValueType, number>;

export type ScoreLevel = "Low" | "Moderate" | "High";

export type ConfidenceLabel = "high" | "moderate" | "blended";

export type AnswerOption = {
  id: string;
  label: string;
  ocean: Partial<OceanScores>;
  types: Partial<TypeScores>;
};

export type Question = {
  id: string;
  prompt: string;
  options: AnswerOption[];
};

export type ScoreResult = {
  primary: ValueType;
  secondary: ValueType | null;
  closeCall: boolean;
  confidenceLabel: ConfidenceLabel;
  typeScores: TypeScores;
  oceanScores: OceanScores;
  oceanLabels: Record<OceanTrait, ScoreLevel>;
};

export type StoredResultPayload = {
  completedAt: string;
  questionCount: number;
  answers: Record<string, string>;
  score: ScoreResult;
};

export type ResultCopy = {
  type: ValueType;
  name: string;
  shortLabel: string;
  howYouCreateValue: string;
  aiInterpretation: string;
  directions: string[];
  nextStep: string;
};
