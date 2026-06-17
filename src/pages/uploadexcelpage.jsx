import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import ExcelPreviewTable from "../components/upload/excelpreviewtable.jsx";
import ExcelUploadBox from "../components/upload/exceluploadbox.jsx";
import MaxScoreForm from "../components/upload/maxscoreform.jsx";
import QuestionPreviewList from "../components/upload/questionpreviewlist.jsx";
import TemplateGenerator from "../components/upload/templategenerator.jsx";
import UploadStepIndicator from "../components/upload/uploadstepindicator.jsx";
import WordUploadBox from "../components/upload/worduploadbox.jsx";
import MainLayout from "../components/layout/mainlayout.jsx";
import useExcelReader from "../hooks/useexcelreader.js";
import useWordReader from "../hooks/usewordreader.js";
import { analyzeQuestionDifficulty } from "../services/analysisservice.js";
import { saveAnalysisResult } from "../services/storageservice.js";

function createMissingQuestionText(number) {
  return `Soal nomor ${number} belum terbaca sempurna dari format Word. Silakan perbaiki teks soal ini sebelum proses analisis.`;
}

function getQuestionText(question, number) {
  return String(
    question?.text ||
      question?.questionText ||
      question?.content ||
      question?.soal ||
      createMissingQuestionText(number)
  ).trim();
}

function normalizeFinalWordData(wordData) {
  const parsedQuestions = Array.isArray(wordData?.questions)
    ? wordData.questions
    : [];

  const normalizedQuestions = parsedQuestions.map((question, index) => {
    const number = index + 1;

    return {
      number,
      text: getQuestionText(question, number),
    };
  });

  return {
    ...wordData,
    totalQuestions: normalizedQuestions.length,
    questions: normalizedQuestions,
  };
}

function getFinalWordQuestionCount(wordData) {
  if (Array.isArray(wordData?.questions)) {
    return wordData.questions.length;
  }

  return Number(wordData?.totalQuestions) || 0;
}

function isUnresolvedQuestionText(text) {
  return String(text || "")
    .toLowerCase()
    .includes("belum terbaca sempurna");
}

function getUnresolvedQuestionNumbers(wordData) {
  const questions = Array.isArray(wordData?.questions) ? wordData.questions : [];

  return questions
    .filter((question) => isUnresolvedQuestionText(question.text))
    .map((question, index) => Number(question.number ?? index + 1));
}

function UploadExcelPage() {
  const navigate = useNavigate();

  const [maxScores, setMaxScores] = useState({});
  const [teacherName, setTeacherName] = useState("");
  const [subjectName, setSubjectName] = useState("");
  const [classLabel, setClassLabel] = useState("");
  const [processErrorMessage, setProcessErrorMessage] = useState("");
  const [processSuccessMessage, setProcessSuccessMessage] = useState("");

  const {
    excelData,
    selectedFileName: selectedExcelFileName,
    errorMessage: excelErrorMessage,
    isReading: isReadingExcel,
    handleExcelFileChange,
  } = useExcelReader();

  const {
    wordData,
    selectedFileName: selectedWordFileName,
    errorMessage: wordErrorMessage,
    isReading: isReadingWord,
    handleWordFileChange,
    updateWordData,
  } = useWordReader();

  const totalQuestions = excelData?.totalQuestions || 0;
  const finalWordQuestionCount = getFinalWordQuestionCount(wordData);
  const unresolvedQuestionNumbers = getUnresolvedQuestionNumbers(wordData);

  useEffect(() => {
    if (!totalQuestions) {
      setMaxScores({});
      return;
    }

    setMaxScores((currentScores) => {
      const nextScores = {};

      for (
        let questionNumber = 1;
        questionNumber <= totalQuestions;
        questionNumber += 1
      ) {
        nextScores[questionNumber] = currentScores[questionNumber] || "";
      }

      return nextScores;
    });
  }, [totalQuestions]);

  function handleReportInfoChange(setValue, value) {
    setValue(value);
    setProcessErrorMessage("");
    setProcessSuccessMessage("");
  }

  function handleMaxScoreChange(questionNumber, value) {
    setMaxScores((currentScores) => ({
      ...currentScores,
      [questionNumber]: value,
    }));

    setProcessErrorMessage("");
    setProcessSuccessMessage("");
  }

  function handleFillAllScores(scoreValue) {
    if (!totalQuestions) return;

    const nextScores = {};

    for (
      let questionNumber = 1;
      questionNumber <= totalQuestions;
      questionNumber += 1
    ) {
      nextScores[questionNumber] = String(scoreValue);
    }

    setMaxScores(nextScores);
    setProcessErrorMessage("");
    setProcessSuccessMessage("");
  }

  const isMaxScoreComplete = useMemo(() => {
    if (!totalQuestions) return false;

    for (
      let questionNumber = 1;
      questionNumber <= totalQuestions;
      questionNumber += 1
    ) {
      const score = Number(maxScores[questionNumber]);

      if (!score || Number.isNaN(score) || score < 1) {
        return false;
      }
    }

    return true;
  }, [maxScores, totalQuestions]);

  const isReportInfoComplete = Boolean(
    teacherName.trim() && subjectName.trim() && classLabel.trim()
  );

  const wordQuestionValidationMessage = useMemo(() => {
    if (!wordData || !totalQuestions) {
      return "";
    }

    if (finalWordQuestionCount !== totalQuestions) {
      return `Jumlah soal naskah saat ini ${finalWordQuestionCount}, sedangkan Excel berisi ${totalQuestions} soal. Buka Detail / Edit Naskah Soal, lalu hapus atau tambah soal sampai jumlahnya sama.`;
    }

    if (unresolvedQuestionNumbers.length > 0) {
      return `Masih ada soal yang belum terbaca sempurna, yaitu soal nomor ${unresolvedQuestionNumbers.join(
        ", "
      )}. Perbaiki dulu di Detail / Edit Naskah Soal sebelum proses analisis.`;
    }

    return "";
  }, [
    wordData,
    totalQuestions,
    finalWordQuestionCount,
    unresolvedQuestionNumbers,
  ]);

  const canProcessAnalysis = Boolean(
    excelData &&
      wordData &&
      isMaxScoreComplete &&
      isReportInfoComplete &&
      !wordQuestionValidationMessage
  );

  function handleProcessAnalysis() {
    try {
      if (!excelData) {
        setProcessErrorMessage("Silakan upload file Excel terlebih dahulu.");
        return;
      }

      if (!wordData) {
        setProcessErrorMessage("Silakan upload file Word soal terlebih dahulu.");
        return;
      }

      if (!isReportInfoComplete) {
        setProcessErrorMessage(
          "Nama guru, mata pelajaran, dan kelas wajib diisi untuk laporan PDF."
        );
        return;
      }

      if (!isMaxScoreComplete) {
        setProcessErrorMessage(
          "Skor maksimal setiap soal wajib diisi terlebih dahulu."
        );
        return;
      }

      const normalizedWordData = normalizeFinalWordData(wordData);
      const normalizedWordQuestionCount =
        normalizedWordData.questions?.length || 0;
      const unresolvedNormalizedQuestionNumbers =
        getUnresolvedQuestionNumbers(normalizedWordData);

      if (normalizedWordQuestionCount !== totalQuestions) {
        setProcessErrorMessage(
          `Jumlah soal naskah saat ini ${normalizedWordQuestionCount}, sedangkan Excel berisi ${totalQuestions} soal. Buka Detail / Edit Naskah Soal, lalu hapus atau tambah soal sampai jumlahnya sama.`
        );
        return;
      }

      if (unresolvedNormalizedQuestionNumbers.length > 0) {
        setProcessErrorMessage(
          `Masih ada soal yang belum terbaca sempurna, yaitu soal nomor ${unresolvedNormalizedQuestionNumbers.join(
            ", "
          )}. Perbaiki dulu di Detail / Edit Naskah Soal sebelum proses analisis.`
        );
        return;
      }

      const analysisResult = analyzeQuestionDifficulty({
        excelData,
        wordData: normalizedWordData,
        maxScores,
      });

      const totalMaxScore = Array.from(
        { length: totalQuestions },
        (_, index) => index + 1
      ).reduce((total, questionNumber) => {
        return total + (Number(maxScores[questionNumber]) || 0);
      }, 0);

      const studentResults = (excelData.students || []).map((student, index) => {
        const scores = Array.isArray(student.scores)
          ? student.scores.map((score) => Number(score) || 0)
          : [];

        const totalScore = scores.reduce((total, score) => total + score, 0);

        const finalScore =
          totalMaxScore > 0
            ? Math.round((totalScore / totalMaxScore) * 100)
            : 0;

        return {
          no: student.no ?? index + 1,
          name:
            student.name ||
            student.nama ||
            student.namaSiswa ||
            `Siswa ${index + 1}`,
          scores,
          totalScore,
          finalScore,
        };
      });

      const wordQuestions = (normalizedWordData.questions || []).map(
        (question, index) => {
          const number = index + 1;

          return {
            number,
            text: getQuestionText(question, number),
          };
        }
      );

      const finalAnalysisResult = {
        ...analysisResult,

        teacherName: teacherName.trim(),
        subjectName: subjectName.trim(),
        classLabel: classLabel.trim(),
        fileName: selectedExcelFileName || "File Excel",
        wordFileName: selectedWordFileName || "File Word",
        analyzedAt: new Date().toISOString(),

        studentResults,
        wordQuestions,
        maxScores: { ...maxScores },
        totalStudents: excelData.totalStudents || studentResults.length,
        totalQuestions,
        totalMaxScore,
      };

      saveAnalysisResult(finalAnalysisResult);

      setProcessErrorMessage("");
      setProcessSuccessMessage("Analisis berhasil diproses.");

      navigate("/");
    } catch (error) {
      setProcessSuccessMessage("");
      setProcessErrorMessage(
        error.message || "Analisis gagal diproses. Periksa kembali data."
      );
    }
  }

  const activeStep = processSuccessMessage
    ? 5
    : isMaxScoreComplete &&
      isReportInfoComplete &&
      !wordQuestionValidationMessage
    ? 5
    : wordData
    ? 4
    : excelData
    ? 3
    : 2;

  return (
    <MainLayout>
      <div className="grid h-full min-h-0 grid-rows-[58px_minmax(0,1fr)] gap-2.5 overflow-hidden">
        <UploadStepIndicator activeStep={activeStep} />

        <div className="grid min-h-0 min-w-0 grid-cols-4 grid-rows-[230px_minmax(0,1fr)] gap-3 overflow-hidden">
          <div className="min-h-0 min-w-0 overflow-hidden">
            <TemplateGenerator />
          </div>

          <div className="min-h-0 min-w-0 overflow-hidden">
            <ExcelUploadBox
              onFileChange={handleExcelFileChange}
              selectedFileName={selectedExcelFileName}
              errorMessage={excelErrorMessage}
              isReading={isReadingExcel}
              excelData={excelData}
            />
          </div>

          <div className="min-h-0 min-w-0 overflow-hidden">
            <WordUploadBox
              onFileChange={handleWordFileChange}
              selectedFileName={selectedWordFileName}
              errorMessage={wordErrorMessage}
              isReading={isReadingWord}
              wordData={wordData}
            />
          </div>

          <div className="group relative isolate flex h-full min-h-0 flex-col overflow-hidden rounded-[28px] border border-cyan-200/75 bg-[linear-gradient(145deg,rgba(255,255,255,0.96)_0%,rgba(224,242,254,0.88)_45%,rgba(199,210,254,0.46)_100%)] p-3 shadow-none backdrop-blur-2xl transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white/90 hover:ring-1 hover:ring-white/80">
            <div className="pointer-events-none absolute -right-14 -top-16 h-44 w-44 rounded-full bg-cyan-300/34 blur-3xl transition-all duration-500 group-hover:scale-110 group-hover:bg-cyan-300/50" />
            <div className="pointer-events-none absolute -left-20 bottom-[-90px] h-48 w-48 rounded-full bg-indigo-300/22 blur-3xl transition-all duration-500 group-hover:bg-indigo-300/34" />
            <div className="pointer-events-none absolute right-4 bottom-4 h-28 w-28 rounded-full bg-sky-200/22 blur-2xl transition-all duration-500 group-hover:bg-sky-300/32" />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.54)_0%,rgba(255,255,255,0.08)_48%,rgba(255,255,255,0.30)_100%)]" />

            <div className="relative z-10 shrink-0">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="mb-1 inline-flex rounded-full border border-cyan-200/80 bg-white/62 px-2.5 py-0.5 text-[8.5px] font-extrabold text-cyan-700 backdrop-blur-xl">
                    Data PDF
                  </div>

                  <h2 className="text-[15.5px] font-extrabold leading-tight text-[#16325c]">
                    Informasi Laporan
                  </h2>

                  <p className="mt-0.5 line-clamp-1 text-[10px] font-semibold leading-4 text-[#6a84ab]">
                    Data ini otomatis masuk ke file PDF hasil analisis.
                  </p>
                </div>

                <div
                  className={[
                    "shrink-0 rounded-full border px-2.5 py-1 text-[8.5px] font-extrabold backdrop-blur-xl",
                    isReportInfoComplete
                      ? "border-emerald-200/80 bg-emerald-50/90 text-emerald-700"
                      : "border-amber-200/80 bg-amber-50/90 text-amber-700",
                  ].join(" ")}
                >
                  {isReportInfoComplete ? "Lengkap" : "Wajib"}
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-2 grid min-h-0 flex-1 grid-cols-[1fr_72px] gap-2">
              <label className="block min-w-0">
                <span className="mb-0.5 block text-[9.5px] font-extrabold leading-tight text-[#28466f]">
                  Nama Guru
                </span>

                <input
                  type="text"
                  value={teacherName}
                  onChange={(event) =>
                    handleReportInfoChange(setTeacherName, event.target.value)
                  }
                  placeholder="Contoh: Ibu Rina"
                  className="h-[30px] w-full rounded-2xl border border-white/80 bg-white/78 px-3 text-[10.5px] font-bold text-[#18345f] outline-none backdrop-blur-xl transition-all duration-300 placeholder:text-[#9bb0cf] focus:border-cyan-300 focus:bg-white focus:ring-4 focus:ring-cyan-100/80"
                />
              </label>

              <label className="block min-w-0">
                <span className="mb-0.5 block text-[9.5px] font-extrabold leading-tight text-[#28466f]">
                  Kelas
                </span>

                <input
                  type="text"
                  value={classLabel}
                  onChange={(event) =>
                    handleReportInfoChange(setClassLabel, event.target.value)
                  }
                  placeholder="3"
                  className="h-[30px] w-full rounded-2xl border border-white/80 bg-white/78 px-3 text-[10.5px] font-bold text-[#18345f] outline-none backdrop-blur-xl transition-all duration-300 placeholder:text-[#9bb0cf] focus:border-cyan-300 focus:bg-white focus:ring-4 focus:ring-cyan-100/80"
                />
              </label>

              <label className="col-span-2 block min-w-0">
                <span className="mb-0.5 block text-[9.5px] font-extrabold leading-tight text-[#28466f]">
                  Mata Pelajaran
                </span>

                <input
                  type="text"
                  value={subjectName}
                  onChange={(event) =>
                    handleReportInfoChange(setSubjectName, event.target.value)
                  }
                  placeholder="Contoh: Matematika"
                  className="h-[30px] w-full rounded-2xl border border-white/80 bg-white/78 px-3 text-[10.5px] font-bold text-[#18345f] outline-none backdrop-blur-xl transition-all duration-300 placeholder:text-[#9bb0cf] focus:border-cyan-300 focus:bg-white focus:ring-4 focus:ring-cyan-100/80"
                />
              </label>
            </div>

            <div
              className={[
                "relative z-10 mt-2 rounded-2xl border px-3 py-1.5 backdrop-blur-xl",
                isReportInfoComplete
                  ? "border-emerald-200/70 bg-emerald-50/82"
                  : "border-cyan-200/70 bg-white/54",
              ].join(" ")}
            >
              <p
                className={[
                  "line-clamp-1 text-[8.5px] font-bold leading-4",
                  isReportInfoComplete ? "text-emerald-700" : "text-cyan-700",
                ].join(" ")}
              >
                {isReportInfoComplete
                  ? "Data laporan sudah lengkap dan siap diproses."
                  : "Lengkapi nama guru, kelas, dan mata pelajaran."}
              </p>
            </div>
          </div>

          <div className="col-span-2 min-h-0 min-w-0 overflow-hidden">
            <MaxScoreForm
              totalQuestions={totalQuestions}
              maxScores={maxScores}
              onScoreChange={handleMaxScoreChange}
              onFillAllScores={handleFillAllScores}
              canProcessAnalysis={canProcessAnalysis}
              onProcessAnalysis={handleProcessAnalysis}
              processErrorMessage={
                processErrorMessage || wordQuestionValidationMessage
              }
            />
          </div>

          <div className="min-h-0 min-w-0 overflow-hidden">
            <ExcelPreviewTable excelData={excelData} />
          </div>

          <div className="min-h-0 min-w-0 overflow-hidden">
            <QuestionPreviewList
              wordData={wordData}
              expectedTotalQuestions={totalQuestions}
              onWordDataChange={updateWordData}
            />
          </div>
        </div>

        {processSuccessMessage && (
          <div className="hidden shrink-0 rounded-2xl border border-emerald-200/80 bg-emerald-50/90 px-5 py-3 text-sm font-extrabold text-emerald-700 backdrop-blur-xl">
            {processSuccessMessage}
          </div>
        )}
      </div>
    </MainLayout>
  );
}

export default UploadExcelPage;