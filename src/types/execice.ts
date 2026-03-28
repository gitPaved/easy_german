export type Question = {
  adjective: string;
  noun: string;
  gender: string;
  determiner: string | null;
  caseType: string;
};

export type Feedback = {
  correct: boolean;
  expected: string;
  declension: string;
};