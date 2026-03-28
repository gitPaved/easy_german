import data from "../data/declensions.json";

export function getDeclensionType(determiner) {
  if (!determiner) return "forte";

  if (data.determiners.definite.includes(determiner)) {
    return "faible";
  }

  if (data.determiners.indefinite.includes(determiner)) {
    return "moyenne";
  }

  return "forte";
}

export function getCorrectForm({ adjective, gender, caseType, determiner }) {
  const declension = getDeclensionType(determiner);
  const ending = data.declensions[declension][caseType][gender];
  return adjective + ending;
}

export function checkAnswer(params) {
  const correct = getCorrectForm(params);

  return {
    correct: correct === params.userAnswer,
    expected: correct,
    declension: getDeclensionType(params.determiner)
  };
}