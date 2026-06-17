import { useMemo, useState } from "react";
import { AlertCircle, Maximize2, Plus, Save, Trash2 } from "lucide-react";
import PreviewModal from "../ui/previewmodal.jsx";

function createMissingQuestionText(number) {
  return `Soal nomor ${number} belum terbaca sempurna dari format Word. Silakan perbaiki teks soal ini sebelum proses analisis.`;
}

function getWordQuestionCount(wordData) {
  return (
    Number(wordData?.totalQuestions) ||
    Number(wordData?.questions?.length) ||
    0
  );
}

function getTargetTotalQuestions(wordData, expectedTotalQuestions = 0) {
  const excelQuestionCount = Number(expectedTotalQuestions) || 0;
  const wordQuestionCount = getWordQuestionCount(wordData);

  if (wordData?.isEdited) {
    return wordQuestionCount;
  }

  return Math.max(excelQuestionCount, wordQuestionCount);
}

function normalizeQuestions(wordData, expectedTotalQuestions = 0) {
  const parsedQuestions = wordData?.questions || [];
  const questionMap = new Map();

  parsedQuestions.forEach((question, index) => {
    const number = Number(question.number ?? index + 1);

    if (!number) return;

    questionMap.set(number, {
      number,
      text: question.text || "",
    });
  });

  const totalQuestions = getTargetTotalQuestions(
    wordData,
    expectedTotalQuestions
  );

  return Array.from({ length: totalQuestions }, (_, index) => {
    const number = index + 1;
    const question = questionMap.get(number);

    return {
      number,
      text: question?.text || createMissingQuestionText(number),
    };
  });
}

function renumberQuestions(questions) {
  return questions.map((question, index) => ({
    ...question,
    number: index + 1,
  }));
}

function QuestionPreviewList({
  wordData,
  expectedTotalQuestions = 0,
  onWordDataChange,
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [draftQuestions, setDraftQuestions] = useState([]);

  const normalizedQuestions = useMemo(() => {
    return normalizeQuestions(wordData, expectedTotalQuestions);
  }, [wordData, expectedTotalQuestions]);

  if (!wordData) {
    return (
      <div className="group relative isolate flex h-full min-h-0 flex-col justify-center overflow-hidden rounded-[26px] border border-violet-300/60 bg-[linear-gradient(145deg,rgba(255,255,255,0.78)_0%,rgba(237,233,254,0.78)_42%,rgba(216,180,254,0.46)_72%,rgba(192,132,252,0.28)_100%)] p-2.5 text-center shadow-none ring-1 ring-white/65 backdrop-blur-2xl transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white/90 hover:bg-violet-50/55 hover:ring-1 hover:ring-white/90">
        <div className="pointer-events-none absolute -right-14 -top-16 h-40 w-40 rounded-full bg-violet-300/30 blur-3xl transition-all duration-500 group-hover:scale-110" />
        <div className="pointer-events-none absolute -left-20 bottom-[-90px] h-44 w-44 rounded-full bg-fuchsia-300/16 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.54)_0%,rgba(255,255,255,0.08)_48%,rgba(255,255,255,0.30)_100%)]" />
        <div className="pointer-events-none absolute inset-x-6 top-2.5 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent" />

        <div className="relative z-10 mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-2xl border border-white/80 bg-white/70 text-xl backdrop-blur-xl">
          📝
        </div>

        <h3 className="relative z-10 text-[15px] font-extrabold leading-tight text-[#16325c]">
          Preview Naskah
          <br />
          Soal
        </h3>

        <p className="relative z-10 mx-auto mt-1.5 max-w-[210px] text-[10.5px] font-semibold leading-4 text-[#6a84ab]">
          Upload file Word terlebih dahulu untuk melihat preview soal.
        </p>
      </div>
    );
  }

  const totalQuestions = normalizedQuestions.length;
  const wordParsedCount = getWordQuestionCount(wordData);
  const excelQuestionCount = Number(expectedTotalQuestions) || 0;
  const isEdited = Boolean(wordData?.isEdited);

  const hasRawMismatch =
    !isEdited &&
    excelQuestionCount > 0 &&
    wordParsedCount > 0 &&
    wordParsedCount !== excelQuestionCount;

  const hasFinalMismatch =
    isEdited &&
    excelQuestionCount > 0 &&
    totalQuestions !== excelQuestionCount;

  const previewQuestions = normalizedQuestions.slice(0, 3);
  const remainingQuestions = Math.max(totalQuestions - previewQuestions.length, 0);

  function handleOpenModal() {
    setDraftQuestions(normalizedQuestions);
    setIsModalOpen(true);
  }

  function handleQuestionChange(number, value) {
    setDraftQuestions((currentQuestions) =>
      currentQuestions.map((question) =>
        question.number === number
          ? {
              ...question,
              text: value,
            }
          : question
      )
    );
  }

  function handleAddQuestion() {
    setDraftQuestions((currentQuestions) => {
      const nextNumber = currentQuestions.length + 1;

      return [
        ...currentQuestions,
        {
          number: nextNumber,
          text: createMissingQuestionText(nextNumber),
        },
      ];
    });
  }

  function handleDeleteQuestion(number) {
    setDraftQuestions((currentQuestions) => {
      const filteredQuestions = currentQuestions.filter(
        (question) => question.number !== number
      );

      if (!filteredQuestions.length) {
        return [
          {
            number: 1,
            text: createMissingQuestionText(1),
          },
        ];
      }

      return renumberQuestions(filteredQuestions);
    });
  }

  function handleSaveQuestions() {
    const cleanedQuestions = renumberQuestions(draftQuestions).map(
      (question) => ({
        number: question.number,
        text:
          String(question.text || "").trim() ||
          createMissingQuestionText(question.number),
      })
    );

    onWordDataChange?.({
      ...wordData,
      totalQuestions: cleanedQuestions.length,
      questions: cleanedQuestions,
      isEdited: true,
    });

    setIsModalOpen(false);
  }

  const QuestionList = ({ questions, isLarge = false }) => (
    <div className={isLarge ? "grid grid-cols-2 gap-4" : "space-y-1.5"}>
      {questions.map((question) => (
        <div
          key={question.number}
          className={[
            "group/question relative overflow-hidden border border-violet-200/65 bg-[linear-gradient(135deg,rgba(255,255,255,0.58)_0%,rgba(245,243,255,0.68)_52%,rgba(233,213,255,0.46)_100%)] shadow-none ring-1 ring-white/45 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-white/90 hover:bg-violet-50/72 hover:ring-white/80",
            isLarge
              ? "rounded-2xl p-5"
              : "h-[38px] rounded-[16px] px-2.5 py-1.5",
          ].join(" ")}
        >
          <div className="pointer-events-none absolute -right-8 -top-10 h-20 w-20 rounded-full bg-violet-300/18 blur-2xl transition-all duration-300 group-hover/question:bg-violet-300/30" />

          <div className="relative z-10 flex h-full min-w-0 items-center gap-2">
            <span
              className={[
                "flex shrink-0 items-center justify-center rounded-xl bg-[linear-gradient(135deg,#7c3aed_0%,#9333ea_55%,#d946ef_100%)] font-extrabold text-white",
                isLarge ? "h-8 w-8 text-xs" : "h-6 w-6 text-[10px]",
              ].join(" ")}
            >
              {question.number}
            </span>

            <div className="min-w-0 flex-1">
              <p
                className={[
                  "font-extrabold leading-none text-[#16325c]",
                  isLarge ? "text-base" : "text-[10.5px]",
                ].join(" ")}
              >
                Soal {question.number}
              </p>

              <p
                className={[
                  "font-semibold text-[#5f7395]",
                  isLarge
                    ? "mt-1 text-sm leading-6"
                    : "mt-1 truncate text-[8.7px] leading-none",
                ].join(" ")}
              >
                {question.text}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <>
      <div className="group relative isolate grid h-full min-h-0 grid-rows-[auto_minmax(0,1fr)] overflow-hidden rounded-[26px] border border-violet-300/60 bg-[linear-gradient(145deg,rgba(255,255,255,0.78)_0%,rgba(237,233,254,0.78)_42%,rgba(216,180,254,0.46)_72%,rgba(192,132,252,0.28)_100%)] p-2 shadow-none ring-1 ring-white/65 backdrop-blur-2xl transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white/90 hover:bg-violet-50/55 hover:ring-1 hover:ring-white/90">
        <div className="pointer-events-none absolute -right-14 -top-16 h-44 w-44 rounded-full bg-violet-400/34 blur-3xl transition-all duration-500 group-hover:scale-110 group-hover:bg-violet-400/46" />
        <div className="pointer-events-none absolute -left-20 bottom-[-90px] h-48 w-48 rounded-full bg-fuchsia-300/24 blur-3xl transition-all duration-500 group-hover:bg-fuchsia-300/34" />
        <div className="pointer-events-none absolute right-4 bottom-4 h-32 w-32 rounded-full bg-purple-300/22 blur-2xl transition-all duration-500 group-hover:bg-fuchsia-300/32" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.48)_0%,rgba(255,255,255,0.10)_42%,rgba(255,255,255,0.24)_100%)]" />
        <div className="pointer-events-none absolute inset-x-6 top-2.5 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent" />

        <div className="relative z-10 grid min-h-0 grid-cols-[1fr_92px] gap-2">
          <div className="min-w-0">
            <h3 className="text-[14px] font-extrabold leading-[1.05] text-[#16325c]">
              Preview Naskah
              <br />
              Soal
            </h3>

            <p className="mt-1 truncate text-[9px] font-semibold leading-none text-[#6a84ab]">
              {previewQuestions.length} dari {totalQuestions} soal.
            </p>
          </div>

          <div className="flex min-w-0 flex-col items-stretch gap-1">
            <button
              type="button"
              onClick={handleOpenModal}
              className="group/detail flex h-[23px] w-full items-center justify-center gap-1 rounded-[13px] border border-white/80 bg-white/72 px-2 text-[8.8px] font-extrabold text-[#28466f] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-purple-50/90 hover:text-purple-700 hover:ring-1 hover:ring-white/80 active:scale-[0.98]"
            >
              <Maximize2
                size={10.5}
                className="transition-transform duration-300 group-hover/detail:scale-110"
              />
              Detail
            </button>

            <div className="grid grid-cols-2 gap-1">
              <div className="flex h-[17px] items-center justify-center rounded-[10px] border border-violet-200/70 bg-white/46 px-1 text-[7.2px] font-extrabold leading-none text-violet-700 ring-1 ring-white/45 backdrop-blur-xl">
                {totalQuestions} Soal
              </div>

              {isEdited ? (
                <div className="flex h-[17px] items-center justify-center rounded-[10px] border border-emerald-200/70 bg-emerald-50/88 px-1 text-[7.2px] font-extrabold leading-none text-emerald-700 backdrop-blur-xl">
                  Edit
                </div>
              ) : hasRawMismatch || hasFinalMismatch ? (
                <div className="flex h-[17px] items-center justify-center rounded-[10px] border border-amber-200/80 bg-amber-50/90 px-1 text-[7.2px] font-extrabold leading-none text-amber-700 backdrop-blur-xl">
                  Cek
                </div>
              ) : (
                <div className="flex h-[17px] items-center justify-center rounded-[10px] border border-fuchsia-200/70 bg-white/46 px-1 text-[7.2px] font-extrabold leading-none text-fuchsia-700 ring-1 ring-white/45 backdrop-blur-xl">
                  Word
                </div>
              )}
            </div>
          </div>
        </div>

        {(hasRawMismatch || hasFinalMismatch) && (
          <div className="relative z-10 mt-1.5 flex h-[22px] items-center gap-1.5 rounded-[13px] border border-amber-200/80 bg-amber-50/88 px-2 text-[8px] font-bold leading-none text-amber-700 backdrop-blur-xl">
            <AlertCircle size={10} className="shrink-0" />
            <span className="truncate">
              {hasRawMismatch
                ? `Word ${wordParsedCount} soal, Excel ${excelQuestionCount} soal.`
                : `Edit ${totalQuestions} soal, Excel ${excelQuestionCount} soal.`}
            </span>
          </div>
        )}

        <div className="relative z-10 mt-1.5 min-h-0 overflow-hidden">
          <QuestionList questions={previewQuestions} />

          {remainingQuestions > 0 && (
            <div className="mt-1 flex h-[18px] items-center justify-center rounded-[12px] border border-dashed border-violet-300/75 bg-violet-50/82 px-2 text-[7.8px] font-extrabold leading-none text-violet-700 backdrop-blur-xl">
              +{remainingQuestions} soal lainnya di Detail.
            </div>
          )}
        </div>
      </div>

      <PreviewModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Preview & Edit Naskah Soal"
        description="Periksa, tambah, atau hapus soal hasil pembacaan Word sebelum diproses."
        badge={`${draftQuestions.length || totalQuestions} Soal`}
        footer={
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-[12px] font-extrabold text-[#16325c]">
                {excelQuestionCount > 0
                  ? `Excel: ${excelQuestionCount} soal • Edit: ${draftQuestions.length} soal`
                  : `Total soal diedit: ${draftQuestions.length}`}
              </p>

              <p
                className={[
                  "mt-0.5 truncate text-[11px] font-bold",
                  excelQuestionCount > 0 && draftQuestions.length !== excelQuestionCount
                    ? "text-amber-600"
                    : "text-emerald-600",
                ].join(" ")}
              >
                {excelQuestionCount > 0 && draftQuestions.length !== excelQuestionCount
                  ? "Jumlah soal belum sama dengan data Excel."
                  : "Jumlah soal sudah siap disimpan."}
              </p>
            </div>

            <button
              type="button"
              onClick={handleSaveQuestions}
              className="group/save relative flex h-11 min-w-[230px] items-center justify-center gap-2 overflow-hidden rounded-2xl border border-white/80 bg-[linear-gradient(135deg,#7c3aed_0%,#9333ea_50%,#d946ef_100%)] px-5 text-sm font-extrabold text-white transition-all duration-300 hover:-translate-y-0.5 hover:ring-1 hover:ring-white/80 active:scale-[0.98]"
            >
              <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.32),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.20)_0%,rgba(255,255,255,0)_55%)]" />

              <Save
                size={16}
                className="relative z-10 transition-transform duration-300 group-hover/save:scale-110"
              />

              <span className="relative z-10">Simpan Perubahan</span>
            </button>
          </div>
        }
      >
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-[1.15fr_0.85fr] gap-3">
            <div className="relative overflow-hidden rounded-[24px] border border-violet-200/75 bg-[linear-gradient(135deg,rgba(255,255,255,0.78)_0%,rgba(245,243,255,0.78)_55%,rgba(233,213,255,0.44)_100%)] px-4 py-3 ring-1 ring-white/60 backdrop-blur-xl">
              <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-violet-300/24 blur-2xl" />

              <p className="relative z-10 text-[13px] font-extrabold leading-relaxed text-violet-700">
                Rapikan hasil baca Word. Hapus bagian yang bukan soal, tambah soal
                jika kurang, lalu simpan perubahan.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-[22px] border border-sky-200/75 bg-sky-50/80 px-4 py-3 text-center ring-1 ring-white/55 backdrop-blur-xl">
                <p className="text-[11px] font-extrabold text-sky-700">
                  Target Soal
                </p>
                <p className="mt-1 text-[22px] font-extrabold leading-none text-sky-700">
                  {excelQuestionCount || "-"}
                </p>
              </div>

              <div
                className={[
                  "rounded-[22px] border px-4 py-3 text-center ring-1 ring-white/55 backdrop-blur-xl",
                  excelQuestionCount > 0 && draftQuestions.length !== excelQuestionCount
                    ? "border-amber-200/80 bg-amber-50/85"
                    : "border-emerald-200/80 bg-emerald-50/85",
                ].join(" ")}
              >
                <p
                  className={[
                    "text-[11px] font-extrabold",
                    excelQuestionCount > 0 &&
                      draftQuestions.length !== excelQuestionCount
                      ? "text-amber-700"
                      : "text-emerald-700",
                  ].join(" ")}
                >
                  Sedang Edit
                </p>

                <p
                  className={[
                    "mt-1 text-[22px] font-extrabold leading-none",
                    excelQuestionCount > 0 &&
                      draftQuestions.length !== excelQuestionCount
                      ? "text-amber-700"
                      : "text-emerald-700",
                  ].join(" ")}
                >
                  {draftQuestions.length}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-[24px] border border-white/80 bg-white/66 px-4 py-3 ring-1 ring-white/55 backdrop-blur-xl">
            <div className="min-w-0">
              <p className="text-[14px] font-extrabold leading-tight text-[#16325c]">
                Daftar Soal
              </p>

              <p className="mt-0.5 truncate text-[11.5px] font-bold text-[#6a84ab]">
                Edit teks soal, hapus soal salah baca, atau tambah soal baru.
              </p>
            </div>

            <button
              type="button"
              onClick={handleAddQuestion}
              className="group/add relative flex h-9 shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-2xl border border-white/80 bg-[linear-gradient(135deg,#059669_0%,#10b981_50%,#22d3ee_100%)] px-4 text-[12px] font-extrabold text-white transition-all duration-300 hover:-translate-y-0.5 hover:ring-1 hover:ring-white/80 active:scale-[0.98]"
            >
              <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.32),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.20)_0%,rgba(255,255,255,0)_55%)]" />

              <Plus
                size={14}
                className="relative z-10 transition-transform duration-300 group-hover/add:scale-110"
              />

              <span className="relative z-10">Tambah Soal</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {draftQuestions.map((question) => (
              <div
                key={question.number}
                className="group/question relative overflow-hidden rounded-[24px] border border-violet-200/65 bg-[linear-gradient(135deg,rgba(255,255,255,0.70)_0%,rgba(245,243,255,0.72)_52%,rgba(233,213,255,0.40)_100%)] p-3 ring-1 ring-white/50 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-white/90 hover:bg-violet-50/70 hover:ring-white/80"
              >
                <div className="pointer-events-none absolute -right-10 -top-12 h-28 w-28 rounded-full bg-violet-300/20 blur-2xl transition-all duration-300 group-hover/question:bg-violet-300/34" />
                <div className="pointer-events-none absolute -left-10 bottom-[-44px] h-28 w-28 rounded-full bg-fuchsia-300/14 blur-2xl" />

                <div className="relative z-10 mb-2 flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#7c3aed_0%,#9333ea_55%,#d946ef_100%)] text-xs font-extrabold text-white">
                      {question.number}
                    </span>

                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-extrabold leading-tight text-[#16325c]">
                        Soal {question.number}
                      </p>

                      <p className="text-[10.5px] font-bold leading-tight text-[#6a84ab]">
                        Teks naskah soal
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDeleteQuestion(question.number)}
                    className="group/delete flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-2xl border border-rose-200/80 bg-rose-50/90 px-3 text-[11px] font-extrabold text-rose-600 transition-all duration-300 hover:-translate-y-0.5 hover:bg-rose-100 active:scale-[0.98]"
                  >
                    <Trash2
                      size={13}
                      className="transition-transform duration-300 group-hover/delete:scale-110"
                    />
                    Hapus
                  </button>
                </div>

                <textarea
                  value={question.text}
                  onChange={(event) =>
                    handleQuestionChange(question.number, event.target.value)
                  }
                  rows={2}
                  className="edulens-modal-scroll relative z-10 h-[76px] w-full resize-none rounded-[18px] border border-white/80 bg-white/76 px-3 py-2 text-[12px] font-semibold leading-5 text-[#28466f] outline-none backdrop-blur-xl transition-all duration-300 placeholder:text-[#9bb0cf] focus:border-violet-300 focus:bg-white focus:ring-4 focus:ring-violet-100"
                />
              </div>
            ))}
          </div>
        </div>
      </PreviewModal>
    </>
  );
}

export default QuestionPreviewList;