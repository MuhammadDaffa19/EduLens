import JSZip from "jszip";

const WORD_NAMESPACE =
  "http://schemas.openxmlformats.org/wordprocessingml/2006/main";

const MAX_REASONABLE_QUESTION_NUMBER = 40;

function getWordAttribute(element, attributeName) {
  if (!element) return "";

  return (
    element.getAttribute(`w:${attributeName}`) ||
    element.getAttribute(attributeName) ||
    element.getAttributeNS(WORD_NAMESPACE, attributeName) ||
    ""
  );
}

function cleanText(text) {
  return String(text || "")
    .replace(/\r/g, "\n")
    .replace(/\t/g, " ")
    .replace(/\u00a0/g, " ")
    .replace(/[ ]+/g, " ")
    .replace(/\n[ ]+/g, "\n")
    .replace(/[ ]+\n/g, "\n")
    .trim();
}

function collapseDuplicateText(text) {
  let result = cleanText(text);

  for (let count = 0; count < 3; count += 1) {
    const length = result.length;

    if (length % 2 !== 0) break;

    const firstHalf = result.slice(0, length / 2).trim();
    const secondHalf = result.slice(length / 2).trim();

    if (firstHalf && firstHalf === secondHalf) {
      result = firstHalf;
    } else {
      break;
    }
  }

  return result;
}

function cleanQuestionText(text) {
  let result = cleanText(text)
    .replace(/Jawab\s*:\s*[.…\s]*/gi, "")
    .replace(/[.…]{4,}/g, "…")
    .replace(/\(\s*[.…\s]*\)/g, "")
    .replace(/\s+/g, " ")
    .trim();

  result = collapseDuplicateText(result);

  return result;
}

function isInstructionText(text) {
  const value = cleanQuestionText(text).toLowerCase();

  if (!value) return true;

  const blockedExact = [
    "no",
    "nomor",
    "pernyataan",
    "benar",
    "salah",
    "jawab",
    "nama",
    "kelas",
    "hari/tanggal",
    "pelajaran",
    "soal",
  ];

  const blockedPrefix = [
    "bacalah teks",
    "bacalah cerita",
    "isilah titik",
    "tulislah benar",
    "berilah tanda",
    "pasangkan",
    "jawablah pertanyaan",
    "pemerintah kota",
    "dinas pendidikan",
    "sekolah dasar",
    "soal penilaian",
    "soal sumatif",
    "tahun ajaran",
    "alamat",
    "email",
    "npsn",
    "nama ",
    "kelas/no absen",
  ];

  return (
    blockedExact.includes(value) ||
    blockedPrefix.some((prefix) => value.startsWith(prefix))
  );
}

function isQuestionInstructionText(text) {
  const value = cleanQuestionText(text).toLowerCase();

  if (!value) return false;

  return (
    value.includes("isilah titik") ||
    value.includes("berilah tanda") ||
    value.includes("tulislah benar") ||
    value.includes("tulislah b") ||
    value.includes("pasangkan") ||
    value.includes("jawablah pertanyaan")
  );
}

function isReadingStartText(text) {
  const value = cleanQuestionText(text).toLowerCase();

  if (!value) return false;

  return (
    value.startsWith("bacalah teks") ||
    value.startsWith("bacalah cerita")
  );
}

function isValidQuestionText(text) {
  const value = cleanQuestionText(text);

  if (!value) return false;
  if (value.length < 3) return false;
  if (isInstructionText(value)) return false;

  return true;
}

function getParagraphText(paragraph) {
  const textNodes = Array.from(paragraph.getElementsByTagName("w:t"));

  return cleanText(textNodes.map((node) => node.textContent || "").join(""));
}

function getCellText(cell) {
  const paragraphs = Array.from(cell.getElementsByTagName("w:p"));

  return cleanText(
    paragraphs.map((paragraph) => getParagraphText(paragraph)).join(" ")
  );
}

function shouldReplaceQuestion(currentText, nextText, forceReplace) {
  if (!currentText) return true;
  if (forceReplace) return true;

  const current = cleanQuestionText(currentText);
  const next = cleanQuestionText(nextText);

  if (!current) return true;
  if (!next) return false;
  if (current.includes("belum terbaca sempurna")) return true;

  return false;
}

function setQuestion(questionMap, number, text, source, forceReplace = false) {
  const questionNumber = Number(number);
  const questionText = cleanQuestionText(text);

  if (
    !questionNumber ||
    questionNumber < 1 ||
    questionNumber > MAX_REASONABLE_QUESTION_NUMBER
  ) {
    return;
  }

  if (!isValidQuestionText(questionText)) {
    return;
  }

  const currentQuestion = questionMap.get(questionNumber);

  if (
    !currentQuestion ||
    shouldReplaceQuestion(currentQuestion.text, questionText, forceReplace)
  ) {
    questionMap.set(questionNumber, {
      number: questionNumber,
      text: questionText,
      source,
    });
  }
}

function getNumberingDefinitionMap(numberingXmlText) {
  const definitionMap = new Map();

  if (!numberingXmlText) return definitionMap;

  const parser = new DOMParser();
  const numberingXml = parser.parseFromString(
    numberingXmlText,
    "application/xml"
  );

  const abstractMap = new Map();

  Array.from(numberingXml.getElementsByTagName("w:abstractNum")).forEach(
    (abstractNumber) => {
      const abstractId = getWordAttribute(abstractNumber, "abstractNumId");

      const levelZero = Array.from(
        abstractNumber.getElementsByTagName("w:lvl")
      ).find((level) => getWordAttribute(level, "ilvl") === "0");

      if (!abstractId || !levelZero) return;

      const startNode = levelZero.getElementsByTagName("w:start")[0];
      const numFormatNode = levelZero.getElementsByTagName("w:numFmt")[0];
      const levelTextNode = levelZero.getElementsByTagName("w:lvlText")[0];

      const start = Number(getWordAttribute(startNode, "val")) || 1;
      const numFormat = getWordAttribute(numFormatNode, "val") || "";
      const levelText = getWordAttribute(levelTextNode, "val") || "";

      abstractMap.set(abstractId, {
        start,
        numFormat,
        levelText,
      });
    }
  );

  Array.from(numberingXml.getElementsByTagName("w:num")).forEach((numNode) => {
    const numId = getWordAttribute(numNode, "numId");
    const abstractNode = numNode.getElementsByTagName("w:abstractNumId")[0];
    const abstractId = getWordAttribute(abstractNode, "val");

    if (!numId || !abstractId) return;

    const baseDefinition = abstractMap.get(abstractId) || {
      start: 1,
      numFormat: "",
      levelText: "",
    };

    const overrideStartNode =
      numNode.getElementsByTagName("w:startOverride")[0];

    const overrideStart = Number(getWordAttribute(overrideStartNode, "val"));

    definitionMap.set(numId, {
      ...baseDefinition,
      start: overrideStart || baseDefinition.start || 1,
    });
  });

  return definitionMap;
}

function isDecimalNumbering(definition) {
  if (!definition) return false;

  const numFormat = String(definition.numFormat || "").toLowerCase();
  const levelText = String(definition.levelText || "");

  return numFormat === "decimal" || levelText.includes("%1");
}

function extractParagraphs(documentXml, numberingXmlText) {
  const numberingDefinitionMap = getNumberingDefinitionMap(numberingXmlText);
  const numberingCounters = new Map();
  const seenTextByNumId = new Map();

  const paragraphs = Array.from(documentXml.getElementsByTagName("w:p"));

  return paragraphs
    .map((paragraph, index) => {
      const text = getParagraphText(paragraph);

      if (!text) return null;

      const numIdNode = paragraph.getElementsByTagName("w:numId")[0];
      const ilvlNode = paragraph.getElementsByTagName("w:ilvl")[0];

      const numId = getWordAttribute(numIdNode, "val");
      const ilvl = getWordAttribute(ilvlNode, "val") || "0";

      let listNumber = null;
      const definition = numberingDefinitionMap.get(numId);

      if (numId && ilvl === "0" && isDecimalNumbering(definition)) {
        const cleanedText = cleanQuestionText(text);

        if (!seenTextByNumId.has(numId)) {
          seenTextByNumId.set(numId, new Set());
        }

        const seenSet = seenTextByNumId.get(numId);

        if (!seenSet.has(cleanedText)) {
          if (!numberingCounters.has(numId)) {
            numberingCounters.set(numId, definition?.start || 1);
          }

          listNumber = numberingCounters.get(numId);
          numberingCounters.set(numId, listNumber + 1);
          seenSet.add(cleanedText);
        }
      }

      return {
        index,
        text,
        listNumber,
        numId,
      };
    })
    .filter(Boolean);
}

function getAllDocumentText(documentXml) {
  const paragraphs = Array.from(documentXml.getElementsByTagName("w:p"));

  return paragraphs.map((paragraph) => getParagraphText(paragraph)).join("\n");
}

function parseAutoNumberQuestions(questionMap, paragraphs) {
  let isQuestionZone = false;

  paragraphs.forEach((paragraph) => {
    const text = paragraph.text || "";

    if (isReadingStartText(text)) {
      isQuestionZone = false;
    }

    if (isQuestionInstructionText(text)) {
      isQuestionZone = true;
      return;
    }

    if (!isQuestionZone) return;
    if (!paragraph.listNumber) return;

    const number = Number(paragraph.listNumber);

    if (number < 1 || number > MAX_REASONABLE_QUESTION_NUMBER) return;

    setQuestion(questionMap, number, text, `auto-number-${number}`);
  });
}

function parseTableQuestions(questionMap, documentXml) {
  const tables = Array.from(documentXml.getElementsByTagName("w:tbl"));

  tables.forEach((table) => {
    const rows = Array.from(table.getElementsByTagName("w:tr"));

    rows.forEach((row) => {
      const cells = Array.from(row.getElementsByTagName("w:tc"));

      const cellTexts = cells
        .map((cell) => getCellText(cell))
        .map((text) => cleanQuestionText(text))
        .filter(Boolean);

      if (!cellTexts.length) return;

      const numberCellIndex = cellTexts.findIndex((cellText) =>
        /^(\d{1,2})\s*[\).:]?$/.test(cellText)
      );

      if (numberCellIndex === -1) return;

      const numberText = cellTexts[numberCellIndex];
      const number = Number(numberText.replace(/[^\d]/g, ""));

      if (number < 1 || number > MAX_REASONABLE_QUESTION_NUMBER) return;

      const questionText = cellTexts
        .slice(numberCellIndex + 1)
        .find((cellText) => isValidQuestionText(cellText));

      if (!questionText) return;

      setQuestion(questionMap, number, questionText, `table-${number}`, true);
    });
  });
}

function cleanManualCandidateText(text) {
  let result = cleanQuestionText(text);

  result = result.replace(/^\s*[\).:]\s*/, "");
  result = result.replace(/\s+Jawab\s*:.*$/i, "");
  result = result.replace(/\s+Benar\s+Salah\s*$/i, "");
  result = result.replace(/\s+/g, " ").trim();

  result = collapseDuplicateText(result);

  return cleanQuestionText(result);
}

function parseManualNumberQuestions(questionMap, allText) {
  const lines = cleanText(allText)
    .replace(/([^\n])(\d{1,2}\s*[\).:]\s*)/g, "$1\n$2")
    .split("\n")
    .map((line) => cleanText(line))
    .filter(Boolean);

  let isQuestionZone = false;

  lines.forEach((line) => {
    if (isReadingStartText(line)) {
      isQuestionZone = false;
    }

    if (isQuestionInstructionText(line)) {
      isQuestionZone = true;
    }

    if (!isQuestionZone) return;

    const matches = [];
    const markerRegex = /(\d{1,2})\s*[\).:]\s*/g;
    let match;

    while ((match = markerRegex.exec(line)) !== null) {
      const number = Number(match[1]);

      if (number >= 1 && number <= MAX_REASONABLE_QUESTION_NUMBER) {
        matches.push({
          number,
          contentStart: markerRegex.lastIndex,
          markerStart: match.index,
        });
      }
    }

    matches.forEach((currentMatch, index) => {
      const nextMatch = matches[index + 1];
      const contentEnd = nextMatch ? nextMatch.markerStart : line.length;
      const rawText = line.slice(currentMatch.contentStart, contentEnd);
      const questionText = cleanManualCandidateText(rawText);

      if (!questionText) return;

      const shouldReadManualNumber =
        currentMatch.number >= 26 ||
        !questionMap.has(currentMatch.number);

      if (!shouldReadManualNumber) return;

      setQuestion(
        questionMap,
        currentMatch.number,
        questionText,
        `manual-number-${currentMatch.number}`
      );
    });
  });
}

function detectExpectedTotalQuestions(questionMap) {
  const detectedNumbers = Array.from(questionMap.keys());

  if (!detectedNumbers.length) return 0;

  return Math.max(...detectedNumbers);
}

function createMissingQuestionText(number) {
  return `Soal nomor ${number} belum terbaca sempurna dari format Word. Silakan cek naskah Word asli.`;
}

function buildQuestions(questionMap, expectedTotalQuestions) {
  const questions = [];

  for (let number = 1; number <= expectedTotalQuestions; number += 1) {
    const question = questionMap.get(number);

    if (question) {
      questions.push({
        number: question.number,
        text: question.text,
      });
    } else {
      questions.push({
        number,
        text: createMissingQuestionText(number),
      });
    }
  }

  return questions;
}

export async function readWordQuestionFile(file) {
  if (!file) {
    throw new Error("File Word belum dipilih.");
  }

  const fileName = file.name || "";
  const isWordFile = /\.docx$/i.test(fileName);

  if (!isWordFile) {
    throw new Error("Format file harus .docx.");
  }

  const arrayBuffer = await file.arrayBuffer();

  const zip = await JSZip.loadAsync(arrayBuffer);
  const documentFile = zip.file("word/document.xml");
  const numberingFile = zip.file("word/numbering.xml");

  if (!documentFile) {
    throw new Error("Struktur file Word tidak valid.");
  }

  const documentXmlText = await documentFile.async("string");
  const numberingXmlText = numberingFile
    ? await numberingFile.async("string")
    : "";

  const parser = new DOMParser();
  const documentXml = parser.parseFromString(documentXmlText, "application/xml");

  const paragraphs = extractParagraphs(documentXml, numberingXmlText);
  const allText = getAllDocumentText(documentXml);

  const questionMap = new Map();

  parseAutoNumberQuestions(questionMap, paragraphs);
  parseTableQuestions(questionMap, documentXml);
  parseManualNumberQuestions(questionMap, allText);

  const expectedTotalQuestions = detectExpectedTotalQuestions(questionMap);

  if (!expectedTotalQuestions) {
    throw new Error(
      "Soal tidak terbaca. Pastikan format Word menggunakan nomor soal atau numbering otomatis Word."
    );
  }

  const questions = buildQuestions(questionMap, expectedTotalQuestions);

  return {
    fileName,
    totalQuestions: questions.length,
    questions,
  };
}