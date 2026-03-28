import data from "../data/declensions.json";

// Types du JSON
type Noun = {
  word: string;
  gender: string;
};

type DeclensionsData = {
  adjectives: string[];
  nouns: Noun[];
  determiners: {
    definite: string[];
    indefinite: string[];
  };
};

// Typage du retour
export type Question = {
  adjective: string;
  noun: string;
  gender: string;
  determiner: string | null;
  caseType: string;
};

// Cast du JSON
const typedData = data as DeclensionsData;

// Fonction générique typée
function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Générateur d'exercice
export function generateExercise(): Question {
  const adjective = randomItem(typedData.adjectives);
  const noun = randomItem(typedData.nouns);

  const determiners: (string | null)[] = [
    null,
    ...typedData.determiners.definite,
    ...typedData.determiners.indefinite
  ];

  const determiner = randomItem(determiners);

  return {
    adjective,
    noun: noun.word,
    gender: noun.gender,
    determiner,
    caseType: "accusatif"
  };
}