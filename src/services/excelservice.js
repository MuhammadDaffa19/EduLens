import * as XLSX from "xlsx-js-style";

function normalizeText(value) {
  return String(value || "")
    .trim()
    .toUpperCase();
}

function parseScore(value) {
  if (value === "" || value === null || value === undefined) {
    return "";
  }

  const numberValue = Number(value);

  if (Number.isNaN(numberValue)) {
    return value;
  }

  return numberValue;
}

function findHeaderRowIndex(rows) {
  return rows.findIndex((row) => {
    const firstCell = normalizeText(row[0]);
    const secondCell = normalizeText(row[1]);

    return firstCell === "NO" && secondCell.includes("NAMA SISWA");
  });
}

function findNilaiColumnIndex(headerRow) {
  return headerRow.findIndex((cell) => normalizeText(cell).includes("NILAI"));
}

export async function readExcelScoreFile(file) {
  if (!file) {
    throw new Error("File Excel belum dipilih.");
  }

  const fileName = file.name || "";
  const isExcelFile = /\.(xlsx|xls)$/i.test(fileName);

  if (!isExcelFile) {
    throw new Error("Format file harus .xlsx atau .xls.");
  }

  const buffer = await file.arrayBuffer();

  const workbook = XLSX.read(buffer, {
    type: "array",
  });

  const sheetName = workbook.SheetNames.includes("Skor Siswa")
    ? "Skor Siswa"
    : workbook.SheetNames[0];

  const worksheet = workbook.Sheets[sheetName];

  if (!worksheet) {
    throw new Error("Sheet Excel tidak ditemukan.");
  }

  const rows = XLSX.utils.sheet_to_json(worksheet, {
    header: 1,
    defval: "",
    raw: false,
  });

  const headerRowIndex = findHeaderRowIndex(rows);

  if (headerRowIndex === -1) {
    throw new Error(
      "Format Excel tidak sesuai. Pastikan file menggunakan template EduLens."
    );
  }

  const headerRow = rows[headerRowIndex] || [];
  const questionNumberRow = rows[headerRowIndex + 1] || [];

  const nilaiColumnIndex = findNilaiColumnIndex(headerRow);

  if (nilaiColumnIndex === -1) {
    throw new Error("Kolom NILAI tidak ditemukan pada template Excel.");
  }

  const questionStartColumn = 2;
  const questionEndColumn = nilaiColumnIndex - 1;

  const questions = [];

  for (let col = questionStartColumn; col <= questionEndColumn; col += 1) {
    const questionNumber = questionNumberRow[col];

    questions.push({
      columnIndex: col,
      number: questionNumber || col - 1,
      label: `Soal ${questionNumber || col - 1}`,
    });
  }

  const studentRows = rows
    .slice(headerRowIndex + 2)
    .map((row) => {
      const no = row[0];
      const name = String(row[1] || "").trim();

      const scores = questions.map((question) =>
        parseScore(row[question.columnIndex])
      );

      const totalScore = scores.reduce((total, score) => {
        const numberScore = Number(score);
        return Number.isNaN(numberScore) ? total : total + numberScore;
      }, 0);

      return {
        no,
        name,
        scores,
        totalScore,
      };
    })
    .filter((student) => student.no || student.name);

  return {
    fileName,
    sheetName,
    totalStudents: studentRows.length,
    totalQuestions: questions.length,
    questions,
    students: studentRows,
  };
}