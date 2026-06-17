import * as XLSX from "xlsx-js-style";

function cleanFileName(text) {
  return String(text || "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]/g, "")
    .toLowerCase();
}

function numberToColumnLetter(columnNumber) {
  let temp = "";
  let letter = "";

  while (columnNumber > 0) {
    temp = (columnNumber - 1) % 26;
    letter = String.fromCharCode(temp + 65) + letter;
    columnNumber = (columnNumber - temp - 1) / 26;
  }

  return letter;
}

const borderStyle = {
  top: { style: "thin", color: { rgb: "000000" } },
  bottom: { style: "thin", color: { rgb: "000000" } },
  left: { style: "thin", color: { rgb: "000000" } },
  right: { style: "thin", color: { rgb: "000000" } },
};

const titleStyle = {
  font: {
    bold: true,
    sz: 16,
    color: { rgb: "0F172A" },
  },
  alignment: {
    horizontal: "center",
    vertical: "center",
  },
};

const infoStyle = {
  font: {
    bold: true,
    sz: 11,
    color: { rgb: "334155" },
  },
  alignment: {
    horizontal: "center",
    vertical: "center",
  },
};

const headerBlueStyle = {
  font: {
    bold: true,
    color: { rgb: "000000" },
  },
  fill: {
    fgColor: { rgb: "B7D7F0" },
  },
  alignment: {
    horizontal: "center",
    vertical: "center",
    wrapText: true,
  },
  border: borderStyle,
};

const questionHeaderStyle = {
  font: {
    bold: true,
    color: { rgb: "000000" },
  },
  fill: {
    fgColor: { rgb: "FFF200" },
  },
  alignment: {
    horizontal: "center",
    vertical: "center",
  },
  border: borderStyle,
};

const questionCellStyle = {
  fill: {
    fgColor: { rgb: "FFF200" },
  },
  alignment: {
    horizontal: "center",
    vertical: "center",
  },
  border: borderStyle,
};

const normalCellStyle = {
  alignment: {
    horizontal: "center",
    vertical: "center",
  },
  border: borderStyle,
};

const nameCellStyle = {
  alignment: {
    horizontal: "left",
    vertical: "center",
  },
  border: borderStyle,
};

const valueCellStyle = {
  font: {
    bold: true,
  },
  alignment: {
    horizontal: "center",
    vertical: "center",
  },
  border: borderStyle,
};

const guideTitleStyle = {
  font: {
    bold: true,
    sz: 14,
    color: { rgb: "FFFFFF" },
  },
  fill: {
    fgColor: { rgb: "2563EB" },
  },
  alignment: {
    horizontal: "center",
    vertical: "center",
  },
};

const guideCellStyle = {
  alignment: {
    vertical: "center",
    wrapText: true,
  },
  border: {
    bottom: { style: "thin", color: { rgb: "E2E8F0" } },
  },
};

function applyStyleToRange(worksheet, range, style) {
  const decodedRange = XLSX.utils.decode_range(range);

  for (let row = decodedRange.s.r; row <= decodedRange.e.r; row += 1) {
    for (let col = decodedRange.s.c; col <= decodedRange.e.c; col += 1) {
      const cellAddress = XLSX.utils.encode_cell({ r: row, c: col });

      if (!worksheet[cellAddress]) {
        worksheet[cellAddress] = { t: "s", v: "" };
      }

      worksheet[cellAddress].s = style;
    }
  }
}

function normalizeStudentNames(studentNames = [], totalStudents = 0) {
  if (Array.isArray(studentNames) && studentNames.length > 0) {
    return studentNames.map((name) => String(name || "").trim());
  }

  return Array.from({ length: totalStudents }, (_, index) => {
    return `Nama Siswa ${index + 1}`;
  });
}

export function generateExcelTemplate({
  subject,
  className,
  totalQuestions,
  totalStudents,
  studentNames = [],
}) {
  const questionCount = Number(totalQuestions);
  const studentNameList = normalizeStudentNames(studentNames, Number(totalStudents));
  const studentCount = studentNameList.length;

  if (!subject || !className || !questionCount || !studentCount) {
    throw new Error("Data template belum lengkap.");
  }

  if (questionCount < 1) {
    throw new Error("Jumlah soal minimal 1.");
  }

  if (studentCount < 1) {
    throw new Error("Jumlah siswa minimal 1.");
  }

  const totalColumns = 2 + questionCount + 1;
  const firstQuestionColumnIndex = 3;
  const lastQuestionColumnIndex = 2 + questionCount;

  const firstQuestionColumnLetter = numberToColumnLetter(firstQuestionColumnIndex);
  const lastQuestionColumnLetter = numberToColumnLetter(lastQuestionColumnIndex);

  const rows = [];

  const titleRow = Array(totalColumns).fill("");
  titleRow[0] = "TEMPLATE INPUT SKOR SISWA - EDULENS";
  rows.push(titleRow);

  const infoRow = Array(totalColumns).fill("");
  infoRow[0] = `Mata Pelajaran: ${subject} | Kelas: ${className} | Jumlah Soal: ${questionCount} | Jumlah Siswa: ${studentCount}`;
  rows.push(infoRow);

  rows.push(Array(totalColumns).fill(""));

  const headerTopRow = Array(totalColumns).fill("");
  headerTopRow[0] = "NO";
  headerTopRow[1] = "Nama Siswa";
  headerTopRow[2] = String(subject).toUpperCase();
  headerTopRow[totalColumns - 1] = "NILAI";
  rows.push(headerTopRow);

  const questionNumberRow = Array(totalColumns).fill("");
  for (let i = 0; i < questionCount; i += 1) {
    questionNumberRow[2 + i] = i + 1;
  }
  rows.push(questionNumberRow);

  studentNameList.forEach((studentName, index) => {
    const studentNumber = index + 1;
    const excelRowNumber = 5 + studentNumber;
    const row = Array(totalColumns).fill("");

    row[0] = studentNumber;
    row[1] = studentName;

    row[totalColumns - 1] = {
      f: `SUM(${firstQuestionColumnLetter}${excelRowNumber}:${lastQuestionColumnLetter}${excelRowNumber})`,
    };

    rows.push(row);
  });

  const worksheet = XLSX.utils.aoa_to_sheet(rows);

  worksheet["!merges"] = [
    { s: { r: 0, c: 0 }, e: { r: 0, c: totalColumns - 1 } },
    { s: { r: 1, c: 0 }, e: { r: 1, c: totalColumns - 1 } },
    { s: { r: 3, c: 0 }, e: { r: 4, c: 0 } },
    { s: { r: 3, c: 1 }, e: { r: 4, c: 1 } },
    { s: { r: 3, c: 2 }, e: { r: 3, c: totalColumns - 2 } },
    { s: { r: 3, c: totalColumns - 1 }, e: { r: 4, c: totalColumns - 1 } },
  ];

  worksheet["!cols"] = [
    { wch: 6 },
    { wch: 32 },
    ...Array(questionCount).fill({ wch: 5 }),
    { wch: 10 },
  ];

  worksheet["!rows"] = [
    { hpt: 26 },
    { hpt: 22 },
    { hpt: 10 },
    { hpt: 24 },
    { hpt: 22 },
    ...Array(studentCount).fill({ hpt: 22 }),
  ];

  worksheet["!freeze"] = {
    xSplit: 2,
    ySplit: 5,
  };

  const lastColumnLetter = numberToColumnLetter(totalColumns);
  const lastDataRow = 5 + studentCount;

  applyStyleToRange(worksheet, `A1:${lastColumnLetter}1`, titleStyle);
  applyStyleToRange(worksheet, `A2:${lastColumnLetter}2`, infoStyle);

  applyStyleToRange(worksheet, `A4:A5`, headerBlueStyle);
  applyStyleToRange(worksheet, `B4:B5`, headerBlueStyle);
  applyStyleToRange(
    worksheet,
    `${firstQuestionColumnLetter}4:${lastQuestionColumnLetter}4`,
    headerBlueStyle
  );
  applyStyleToRange(
    worksheet,
    `${lastColumnLetter}4:${lastColumnLetter}5`,
    headerBlueStyle
  );

  applyStyleToRange(
    worksheet,
    `${firstQuestionColumnLetter}5:${lastQuestionColumnLetter}5`,
    questionHeaderStyle
  );

  applyStyleToRange(worksheet, `A6:A${lastDataRow}`, normalCellStyle);
  applyStyleToRange(worksheet, `B6:B${lastDataRow}`, nameCellStyle);
  applyStyleToRange(
    worksheet,
    `${firstQuestionColumnLetter}6:${lastQuestionColumnLetter}${lastDataRow}`,
    questionCellStyle
  );
  applyStyleToRange(
    worksheet,
    `${lastColumnLetter}6:${lastColumnLetter}${lastDataRow}`,
    valueCellStyle
  );

  const guideRows = [
    ["PANDUAN PENGISIAN TEMPLATE EDULENS", ""],
    ["", ""],
    ["1.", "Nama siswa sudah otomatis terisi sesuai daftar kelas."],
    ["2.", "Isi skor siswa pada kolom nomor soal."],
    ["3.", "Jangan mengubah struktur header tabel."],
    ["4.", "File Word naskah soal diupload terpisah di EduLens."],
    ["5.", "Skor maksimal tiap soal diinput manual di website EduLens."],
    ["", ""],
    ["Mata Pelajaran", subject],
    ["Kelas", className],
    ["Jumlah Soal", questionCount],
    ["Jumlah Siswa", studentCount],
  ];

  const guideSheet = XLSX.utils.aoa_to_sheet(guideRows);

  guideSheet["!merges"] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 1 } }];

  guideSheet["!cols"] = [{ wch: 20 }, { wch: 60 }];
  guideSheet["!rows"] = [
    { hpt: 28 },
    { hpt: 8 },
    ...Array(10).fill({ hpt: 24 }),
  ];

  applyStyleToRange(guideSheet, "A1:B1", guideTitleStyle);
  applyStyleToRange(guideSheet, "A3:B12", guideCellStyle);

  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "Skor Siswa");
  XLSX.utils.book_append_sheet(workbook, guideSheet, "Panduan");

  const fileSubject = cleanFileName(subject);
  const fileClass = cleanFileName(className);
  const fileName = `template-edulens-${fileSubject}-${fileClass}.xlsx`;

  XLSX.writeFile(workbook, fileName);
}