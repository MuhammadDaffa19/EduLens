export const DIFFICULTY_LABELS = {
  EASY: "Mudah",
  MEDIUM: "Cukup Sulit",
  HARD: "Sulit",
};

export function getDifficultyCategory(percentage) {
  const value = Number(percentage) || 0;

  if (value >= 71) {
    return DIFFICULTY_LABELS.EASY;
  }

  if (value >= 31) {
    return DIFFICULTY_LABELS.MEDIUM;
  }

  return DIFFICULTY_LABELS.HARD;
}

export function getDifficultyVariant(category) {
  if (category === DIFFICULTY_LABELS.EASY) {
    return "easy";
  }

  if (category === DIFFICULTY_LABELS.MEDIUM) {
    return "medium";
  }

  return "hard";
}