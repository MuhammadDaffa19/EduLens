import { useState } from "react";
import { Maximize2 } from "lucide-react";
import PreviewModal from "../ui/previewmodal.jsx";

function MaxScoreForm({
  totalQuestions = 0,
  maxScores = {},
  onScoreChange,
  onFillAllScores,
  canProcessAnalysis = false,
  onProcessAnalysis,
  processErrorMessage = "",
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const questions = Array.from(
    { length: totalQuestions },
    (_, index) => index + 1
  );

  const filledScores = questions.filter((questionNumber) => {
    const value = maxScores[questionNumber];
    return value !== "" && value !== undefined && Number(value) > 0;
  }).length;

  const previewQuestions = questions.slice(0, 8);
  const remainingQuestions = Math.max(
    totalQuestions - previewQuestions.length,
    0
  );

  const compactInputClassName =
    "h-[22px] min-w-0 flex-1 rounded-[11px] border border-white/80 bg-white/84 px-2 text-center text-[9px] font-bold text-[#18345f] outline-none backdrop-blur-xl transition-all duration-300 placeholder:text-[#9bb0cf] focus:border-amber-300 focus:bg-white focus:ring-2 focus:ring-amber-100/80";

  const largeInputClassName =
    "h-11 min-w-0 flex-1 rounded-xl border border-white/80 bg-white/78 px-4 text-sm font-semibold text-[#18345f] outline-none backdrop-blur-xl transition-all duration-300 placeholder:text-[#9bb0cf] focus:border-amber-300 focus:bg-white focus:ring-4 focus:ring-amber-100/80";

  const ScoreFields = ({ isLarge = false }) => (
    <div className={isLarge ? "grid grid-cols-3 gap-4" : "grid grid-cols-4 gap-2"}>
      {questions.map((questionNumber) => (
        <label
          key={questionNumber}
          className={[
            "group/field flex items-center gap-2 rounded-2xl border border-amber-100/80 bg-white/62 backdrop-blur-xl transition-all duration-300 hover:border-amber-200 hover:bg-amber-50/70",
            isLarge ? "px-4 py-3" : "px-2.5 py-1.5",
          ].join(" ")}
        >
          <span
            className={[
              "shrink-0 font-extrabold text-[#28466f]",
              isLarge ? "w-20 text-sm" : "w-[50px] text-[10px]",
            ].join(" ")}
          >
            Soal {questionNumber}
          </span>

          <input
            type="number"
            min="1"
            value={maxScores[questionNumber] || ""}
            onChange={(event) =>
              onScoreChange?.(questionNumber, event.target.value)
            }
            placeholder="Skor"
            className={isLarge ? largeInputClassName : compactInputClassName}
          />
        </label>
      ))}
    </div>
  );

  if (!totalQuestions) {
    return (
      <div className="group relative isolate flex h-full min-h-0 flex-col overflow-hidden rounded-[26px] border border-amber-200/70 bg-[linear-gradient(145deg,rgba(255,255,255,0.96)_0%,rgba(255,251,235,0.88)_50%,rgba(253,230,138,0.48)_100%)] p-2.5 shadow-none backdrop-blur-2xl transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white/90 hover:ring-1 hover:ring-white/80">
        <div className="pointer-events-none absolute -right-14 -top-16 h-40 w-40 rounded-full bg-amber-300/34 blur-3xl transition-all duration-500 group-hover:scale-110" />
        <div className="pointer-events-none absolute -left-20 bottom-[-90px] h-44 w-44 rounded-full bg-orange-300/20 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.54)_0%,rgba(255,255,255,0.08)_48%,rgba(255,255,255,0.30)_100%)]" />
        <div className="pointer-events-none absolute inset-x-6 top-2.5 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent" />

        <div className="relative z-10 shrink-0">
          <div className="mb-1 inline-flex rounded-full border border-amber-200/80 bg-white/62 px-2.5 py-0.5 text-[8.5px] font-extrabold leading-none text-amber-700 backdrop-blur-xl">
            Skor Maksimal
          </div>

          <h3 className="text-[16px] font-extrabold leading-tight text-[#16325c]">
            Input Skor Maksimal
          </h3>

          <p className="mt-0.5 line-clamp-1 text-[10px] font-semibold leading-4 text-[#6a84ab]">
            Upload Excel agar jumlah soal terbaca otomatis.
          </p>
        </div>

        <div className="relative z-10 mt-2 flex min-h-0 flex-1 items-center justify-center rounded-[20px] border border-white/75 bg-white/45 px-4 text-center backdrop-blur-xl">
          <p className="max-w-sm text-[11px] font-bold leading-5 text-amber-700">
            Form skor maksimal akan muncul setelah file Excel berhasil dibaca.
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="group relative isolate grid h-full min-h-0 grid-rows-[auto_auto_auto] overflow-hidden rounded-[26px] border border-amber-200/70 bg-[linear-gradient(145deg,rgba(255,255,255,0.96)_0%,rgba(255,251,235,0.88)_50%,rgba(253,230,138,0.48)_100%)] p-2.5 shadow-none backdrop-blur-2xl transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white/90 hover:ring-1 hover:ring-white/80">
        <div className="pointer-events-none absolute -right-14 -top-16 h-40 w-40 rounded-full bg-amber-300/34 blur-3xl transition-all duration-500 group-hover:scale-110" />
        <div className="pointer-events-none absolute -left-20 bottom-[-90px] h-44 w-44 rounded-full bg-orange-300/20 blur-3xl" />
        <div className="pointer-events-none absolute right-4 bottom-4 h-28 w-28 rounded-full bg-yellow-200/20 blur-2xl transition-all duration-500 group-hover:bg-orange-300/30" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.54)_0%,rgba(255,255,255,0.08)_48%,rgba(255,255,255,0.30)_100%)]" />
        <div className="pointer-events-none absolute inset-x-6 top-2.5 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent" />

        <div className="relative z-10 flex min-h-0 items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="mb-0.5 inline-flex rounded-full border border-amber-200/80 bg-white/62 px-2.5 py-0.5 text-[8px] font-extrabold leading-none text-amber-700 backdrop-blur-xl">
              Skor Maksimal
            </div>

            <h3 className="text-[15.5px] font-extrabold leading-tight text-[#16325c]">
              Input Skor Maksimal
            </h3>

            <p className="mt-0.5 text-[9.5px] font-semibold leading-3 text-[#6a84ab]">
              Terisi {filledScores} dari {totalQuestions} soal.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="group/detail flex h-[25px] items-center justify-center gap-1 rounded-[14px] border border-white/80 bg-white/72 px-2.5 text-[9px] font-extrabold text-[#28466f] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-violet-50/90 hover:text-violet-700 hover:ring-1 hover:ring-white/80 active:scale-[0.98]"
            >
              <Maximize2
                size={11}
                className="transition-transform duration-300 group-hover/detail:scale-110"
              />
              Detail
            </button>

            <button
              type="button"
              onClick={() => onFillAllScores?.(3)}
              className="group/fill relative h-[25px] overflow-hidden rounded-[14px] border border-white/80 bg-[linear-gradient(135deg,#f59e0b_0%,#f97316_55%,#facc15_100%)] px-2.5 text-[9px] font-extrabold text-white transition-all duration-300 hover:-translate-y-0.5 hover:ring-1 hover:ring-white/80 active:scale-[0.98]"
            >
              <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.34),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.20)_0%,rgba(255,255,255,0)_55%)]" />
              <span className="relative z-10">Isi Semua 3</span>
            </button>
          </div>
        </div>

        <div className="relative z-10 mt-2 grid min-h-0 grid-cols-4 gap-1.5">
          {previewQuestions.map((questionNumber) => (
            <label
              key={questionNumber}
              className="group/field flex h-[29px] min-w-0 items-center gap-1.5 rounded-[15px] border border-amber-100/80 bg-white/64 px-2 backdrop-blur-xl transition-all duration-300 hover:border-amber-200 hover:bg-amber-50/70"
            >
              <span className="w-[42px] shrink-0 text-[9px] font-extrabold leading-none text-[#28466f]">
                Soal {questionNumber}
              </span>

              <input
                type="number"
                min="1"
                value={maxScores[questionNumber] || ""}
                onChange={(event) =>
                  onScoreChange?.(questionNumber, event.target.value)
                }
                placeholder="Skor"
                className={compactInputClassName}
              />
            </label>
          ))}
        </div>

        <div className="relative z-10 mt-2 grid min-h-0 grid-cols-[1fr_132px] gap-2">
          <div
            className={[
              "flex h-[27px] min-w-0 items-center rounded-[14px] border px-2.5 backdrop-blur-xl",
              processErrorMessage
                ? "border-rose-200 bg-rose-50/92"
                : "border-amber-200/70 bg-white/58",
            ].join(" ")}
          >
            <p
              className={[
                "truncate text-[8.8px] font-bold leading-none",
                processErrorMessage ? "text-rose-600" : "text-amber-700",
              ].join(" ")}
            >
              {processErrorMessage
                ? processErrorMessage
                : remainingQuestions > 0
                ? `+${remainingQuestions} soal lainnya ada di Detail.`
                : "Semua skor maksimal tampil di card ini."}
            </p>
          </div>

          <button
            type="button"
            onClick={onProcessAnalysis}
            disabled={!canProcessAnalysis}
            className={[
              "group/process relative flex h-[27px] w-full items-center justify-center overflow-hidden rounded-[14px] border border-white/80 text-[9px] font-extrabold text-white transition-all duration-300 hover:-translate-y-0.5 hover:ring-1 hover:ring-white/80 active:scale-[0.98] disabled:cursor-not-allowed disabled:hover:translate-y-0",
              canProcessAnalysis
                ? "bg-[linear-gradient(135deg,#2563eb_0%,#0ea5e9_48%,#8b5cf6_100%)]"
                : "bg-slate-300",
            ].join(" ")}
          >
            <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.30),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.18)_0%,rgba(255,255,255,0)_55%)]" />
            <span className="relative z-10">Proses Analisis</span>
          </button>
        </div>
      </div>

      <PreviewModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Input Skor Maksimal"
        description={`Terisi ${filledScores} dari ${totalQuestions} soal. Isi skor maksimal untuk semua soal sebelum proses analisis.`}
        badge={`${totalQuestions} Soal`}
        footer={
          <div className="flex flex-col gap-3">
            {processErrorMessage && (
              <div className="rounded-2xl border border-rose-200 bg-rose-50/95 px-4 py-3 backdrop-blur-xl">
                <p className="text-[13px] font-extrabold leading-relaxed text-rose-600">
                  {processErrorMessage}
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={onProcessAnalysis}
              disabled={!canProcessAnalysis}
              className={[
                "relative flex h-12 w-full items-center justify-center overflow-hidden rounded-2xl border border-white/80 text-sm font-extrabold text-white transition-all duration-300 hover:-translate-y-0.5 hover:ring-1 hover:ring-white/80 active:scale-[0.98] disabled:cursor-not-allowed disabled:hover:translate-y-0",
                canProcessAnalysis
                  ? "bg-[linear-gradient(135deg,#2563eb_0%,#0ea5e9_48%,#8b5cf6_100%)]"
                  : "bg-slate-300",
              ].join(" ")}
            >
              <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.30),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.18)_0%,rgba(255,255,255,0)_55%)]" />
              <span className="relative z-10">Proses Analisis</span>
            </button>
          </div>
        }
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-amber-200/80 bg-amber-50/85 px-5 py-4 backdrop-blur-xl">
            <p className="max-w-[720px] text-sm font-bold leading-relaxed text-amber-700">
              Skor maksimal digunakan sebagai pembanding. Skor siswa tetap diambil
              dari file Excel yang sudah diisi guru.
            </p>

            <button
              type="button"
              onClick={() => onFillAllScores?.(3)}
              className="relative h-10 overflow-hidden rounded-2xl border border-white/80 bg-[linear-gradient(135deg,#f59e0b_0%,#f97316_55%,#facc15_100%)] px-5 text-sm font-extrabold text-white transition-all duration-300 hover:-translate-y-0.5 hover:ring-1 hover:ring-white/80 active:scale-[0.98]"
            >
              <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.34),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.20)_0%,rgba(255,255,255,0)_55%)]" />
              <span className="relative z-10">Isi Semua 3</span>
            </button>
          </div>

          <ScoreFields isLarge />
        </div>
      </PreviewModal>
    </>
  );
}

export default MaxScoreForm;