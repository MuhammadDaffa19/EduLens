import {
  DIFFICULTY_LABELS,
  getDifficultyVariant,
} from "../utils/difficultyRules.js";

function toNumber(value) {
  if (value === null || value === undefined || value === "") {
    return 0;
  }

  if (typeof value === "string") {
    const cleanedValue = value.replace("%", "").replace(",", ".");
    const numberValue = Number(cleanedValue);

    if (Number.isNaN(numberValue)) {
      return 0;
    }

    return numberValue;
  }

  const numberValue = Number(value);

  if (Number.isNaN(numberValue)) {
    return 0;
  }

  return numberValue;
}

function roundNumber(value, digits = 2) {
  const numberValue = Number(value) || 0;
  return Number(numberValue.toFixed(digits));
}

function getFixedDifficultyCategory(percentage) {
  const percent = toNumber(percentage);

  if (percent >= 80) {
    return DIFFICULTY_LABELS.EASY;
  }

  if (percent >= 60) {
    return DIFFICULTY_LABELS.MEDIUM;
  }

  return DIFFICULTY_LABELS.HARD;
}

function getStudentPredicate(finalScore) {
  const score = toNumber(finalScore);

  if (score >= 90) return "Sangat Baik";
  if (score >= 80) return "Baik";
  if (score >= 70) return "Cukup";
  if (score >= 60) return "Perlu Penguatan";
  return "Perlu Pendampingan";
}

function getStudentScoreGroup(finalScore) {
  const score = toNumber(finalScore);

  if (score >= 100) return "100";
  if (score >= 90) return "90 - 99";
  if (score >= 80) return "80 - 89";
  if (score >= 70) return "70 - 79";
  if (score >= 60) return "60 - 69";
  if (score >= 50) return "50 - 59";
  return "< 50";
}

function validateAnalysisInput({ excelData, wordData, maxScores }) {
  if (!excelData) {
    throw new Error("File Excel skor siswa belum diupload.");
  }

  if (!wordData) {
    throw new Error("File Word naskah soal belum diupload.");
  }

  if (!excelData.students?.length) {
    throw new Error("Data siswa pada Excel belum terbaca.");
  }

  if (!excelData.totalQuestions) {
    throw new Error("Jumlah soal pada Excel belum terbaca.");
  }

  for (
    let questionNumber = 1;
    questionNumber <= excelData.totalQuestions;
    questionNumber += 1
  ) {
    const maxScore = Number(maxScores[questionNumber]);

    if (!maxScore || Number.isNaN(maxScore) || maxScore < 1) {
      throw new Error(`Skor maksimal Soal ${questionNumber} belum valid.`);
    }
  }

  const hasEmptyStudentScore = excelData.students.some((student) =>
    student.scores.some(
      (score) => score === "" || score === null || score === undefined
    )
  );

  if (hasEmptyStudentScore) {
    throw new Error(
      "Masih ada skor siswa yang kosong di file Excel. Lengkapi skor siswa di Excel terlebih dahulu, lalu upload ulang file tersebut."
    );
  }
}

function normalizeWordQuestions(wordData) {
  const questions = wordData?.questions || [];

  return questions.map((question, index) => {
    const number = Number(
      question.number ??
        question.no ??
        question.nomor ??
        question.nomorSoal ??
        index + 1
    );

    return {
      number,
      text:
        question.text ||
        question.questionText ||
        question.content ||
        question.soal ||
        `Teks Soal ${number} belum tersedia.`,
    };
  });
}

function createQuestionTextMap(wordQuestions) {
  const questionTextMap = new Map();

  wordQuestions.forEach((question) => {
    questionTextMap.set(Number(question.number), question.text);
  });

  return questionTextMap;
}

function calculateTotalMaxScore(maxScores, totalQuestions) {
  let totalMaxScore = 0;

  for (
    let questionNumber = 1;
    questionNumber <= totalQuestions;
    questionNumber += 1
  ) {
    totalMaxScore += toNumber(maxScores[questionNumber]);
  }

  return totalMaxScore;
}

function calculateStudentResults({ students, maxScores, totalQuestions }) {
  const totalMaxScore = calculateTotalMaxScore(maxScores, totalQuestions);

  return students.map((student, index) => {
    const scores = Array.isArray(student.scores)
      ? student.scores.slice(0, totalQuestions).map((score) => toNumber(score))
      : [];

    const totalScore = scores.reduce((total, score) => {
      return total + toNumber(score);
    }, 0);

    const finalScore =
      totalMaxScore > 0
        ? roundNumber((totalScore / totalMaxScore) * 100)
        : 0;

    return {
      no: student.no ?? index + 1,
      name:
        student.name ||
        student.nama ||
        student.namaSiswa ||
        `Nama Siswa ${index + 1}`,
      scores,
      totalScore: roundNumber(totalScore),
      totalMaxScore,
      finalScore,
      predicate: getStudentPredicate(finalScore),
      scoreGroup: getStudentScoreGroup(finalScore),
    };
  });
}

function calculateQuestionResults({
  excelData,
  wordQuestions,
  maxScores,
  totalQuestions,
}) {
  const questionTextMap = createQuestionTextMap(wordQuestions);
  const totalStudents = excelData.students.length;

  const questionResults = [];

  for (
    let questionIndex = 0;
    questionIndex < totalQuestions;
    questionIndex += 1
  ) {
    const questionNumber = questionIndex + 1;
    const maxScore = toNumber(maxScores[questionNumber]);

    const totalScore = excelData.students.reduce((total, student) => {
      return total + toNumber(student.scores[questionIndex]);
    }, 0);

    const maxPossibleScore = maxScore * totalStudents;

    const averageScore =
      totalStudents > 0 ? roundNumber(totalScore / totalStudents) : 0;

    const percentage =
      maxPossibleScore > 0
        ? roundNumber((totalScore / maxPossibleScore) * 100)
        : 0;

    const category = getFixedDifficultyCategory(percentage);

    questionResults.push({
      number: questionNumber,
      text:
        questionTextMap.get(questionNumber) ||
        `Teks Soal ${questionNumber} belum tersedia.`,
      maxScore,
      totalScore: roundNumber(totalScore),
      maxPossibleScore,
      averageScore,
      percentage,
      category,
      variant: getDifficultyVariant(category),
    });
  }

  return questionResults;
}

function countByCategory(questionResults, category) {
  return questionResults.filter((question) => question.category === category)
    .length;
}

function calculateCategoryPercentage(count, totalQuestions) {
  if (!totalQuestions) {
    return 0;
  }

  return roundNumber((count / totalQuestions) * 100, 0);
}

export function analyzeQuestionDifficulty({ excelData, wordData, maxScores }) {
  validateAnalysisInput({ excelData, wordData, maxScores });

  const totalQuestions = excelData.totalQuestions;
  const totalStudents =
    excelData.totalStudents || excelData.students?.length || 0;

  const totalMaxScore = calculateTotalMaxScore(maxScores, totalQuestions);
  const wordQuestions = normalizeWordQuestions(wordData);

  const studentResults = calculateStudentResults({
    students: excelData.students,
    maxScores,
    totalQuestions,
  });

  const questionResults = calculateQuestionResults({
    excelData,
    wordQuestions,
    maxScores,
    totalQuestions,
  });

  const easyQuestions = countByCategory(
    questionResults,
    DIFFICULTY_LABELS.EASY
  );

  const mediumQuestions = countByCategory(
    questionResults,
    DIFFICULTY_LABELS.MEDIUM
  );

  const hardQuestions = countByCategory(
    questionResults,
    DIFFICULTY_LABELS.HARD
  );

  const difficultQuestions = questionResults.filter(
    (question) => question.category === DIFFICULTY_LABELS.HARD
  );

  const mediumDifficultyQuestions = questionResults.filter(
    (question) => question.category === DIFFICULTY_LABELS.MEDIUM
  );

  const needFollowUpQuestions = questionResults.filter(
    (question) =>
      question.category === DIFFICULTY_LABELS.MEDIUM ||
      question.category === DIFFICULTY_LABELS.HARD
  );

  return {
    hasAnalysis: true,
    createdAt: new Date().toISOString(),

    totalStudents,
    totalQuestions,
    totalMaxScore,

    easyQuestions,
    mediumQuestions,
    hardQuestions,

    easyPercentage: calculateCategoryPercentage(easyQuestions, totalQuestions),
    mediumPercentage: calculateCategoryPercentage(
      mediumQuestions,
      totalQuestions
    ),
    hardPercentage: calculateCategoryPercentage(hardQuestions, totalQuestions),

    maxScores: { ...maxScores },

    studentResults,
    wordQuestions,
    questionResults,

    difficultQuestions,
    mediumDifficultyQuestions,
    needFollowUpQuestions,
  };
}