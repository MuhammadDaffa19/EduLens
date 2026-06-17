function getNumber(value) {
  if (value === null || value === undefined || value === "") {
    return 0;
  }

  if (typeof value === "string") {
    return Number(value.replace("%", "").replace(",", ".")) || 0;
  }

  return Number(value) || 0;
}

function formatPercent(value) {
  return `${getNumber(value).toFixed(2)}%`;
}

function getCategoryByPercentage(percentage) {
  const percent = getNumber(percentage);

  if (percent >= 80) return "Mudah";
  if (percent >= 60) return "Cukup Sulit";
  return "Sulit";
}

function getCategoryMeta(category) {
  if (category === "Mudah") {
    return {
      label: "Mudah",
      emoji: "😊",
      badgeClass:
        "border border-emerald-200 bg-emerald-50 text-emerald-700",
      emojiClass:
        "border border-emerald-200 bg-emerald-50 text-emerald-600",
    };
  }

  if (category === "Cukup Sulit") {
    return {
      label: "Cukup Sulit",
      emoji: "😐",
      badgeClass: "border border-amber-200 bg-amber-50 text-amber-700",
      emojiClass: "border border-amber-200 bg-amber-50 text-amber-600",
    };
  }

  return {
    label: "Sulit",
    emoji: "😣",
    badgeClass: "border border-rose-200 bg-rose-50 text-rose-700",
    emojiClass: "border border-rose-200 bg-rose-50 text-rose-600",
  };
}

function AnalysisTable({ hasAnalysis, questionResults = [] }) {
  const totalQuestions = questionResults.length;
  const allQuestions = questionResults;

  if (!hasAnalysis || !totalQuestions) {
    return (
      <div className="group relative isolate flex h-full min-h-0 flex-col overflow-hidden rounded-[32px] border border-sky-200/70 bg-[linear-gradient(145deg,rgba(255,255,255,0.88)_0%,rgba(224,242,254,0.72)_46%,rgba(237,233,254,0.48)_100%)] p-4 shadow-none backdrop-blur-2xl transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white/90 hover:ring-1 hover:ring-white/80">
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-sky-300/26 blur-3xl" />
        <div className="pointer-events-none absolute right-[-90px] top-10 h-72 w-72 rounded-full bg-violet-300/18 blur-3xl" />
        <div className="pointer-events-none absolute bottom-[-90px] left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-200/18 blur-3xl opacity-70" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.56)_0%,rgba(255,255,255,0.10)_48%,rgba(255,255,255,0.32)_100%)]" />
        <div className="pointer-events-none absolute inset-x-8 top-3 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent" />

        <div className="relative z-10">
          <h3 className="text-[18px] font-extrabold leading-tight text-[#16325c]">
            Hasil Analisis Soal
          </h3>

          <p className="mt-1 text-[12.5px] font-semibold text-[#6a84ab]">
            Hasil analisis akan muncul setelah file berhasil diproses.
          </p>
        </div>

        <div className="relative z-10 mt-3 flex min-h-0 flex-1 items-center justify-center rounded-[24px] border border-white/75 bg-white/42 text-center backdrop-blur-xl">
          <div className="px-6">
            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-[22px] bg-gradient-to-br from-sky-50 via-blue-50 to-violet-50 text-3xl shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
              📋
            </div>

            <p className="text-[12.5px] font-bold leading-5 text-[#6a84ab]">
              Belum ada data analisis soal.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative isolate flex h-full min-h-0 flex-col overflow-hidden rounded-[32px] border border-sky-200/70 bg-[linear-gradient(145deg,rgba(255,255,255,0.88)_0%,rgba(224,242,254,0.72)_46%,rgba(237,233,254,0.48)_100%)] p-4 shadow-none backdrop-blur-2xl transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white/90 hover:ring-1 hover:ring-white/80">
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-sky-300/26 blur-3xl" />
      <div className="pointer-events-none absolute right-[-90px] top-10 h-72 w-72 rounded-full bg-violet-300/18 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-90px] left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-200/18 blur-3xl opacity-70" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.56)_0%,rgba(255,255,255,0.10)_48%,rgba(255,255,255,0.32)_100%)]" />
      <div className="pointer-events-none absolute inset-x-8 top-3 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent" />

      <div className="relative z-10 mb-3 flex shrink-0 items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-[18px] font-extrabold leading-tight text-[#16325c]">
            Hasil Analisis Soal
          </h3>

          <p className="mt-1 text-[12.5px] font-semibold text-[#6a84ab]">
            Menampilkan seluruh {totalQuestions} soal.
          </p>
        </div>

        <div className="shrink-0 rounded-2xl border border-sky-100/80 bg-white/70 px-4 py-2 text-[13px] font-extrabold text-[#4f46e5] backdrop-blur-xl">
          {totalQuestions} Soal
        </div>
      </div>

      <div className="edulens-modal-scroll relative z-10 h-[244px] max-h-[244px] shrink-0 overflow-y-auto overflow-x-hidden rounded-[22px] border border-white/80 bg-white/42 backdrop-blur-xl">
        <table className="w-full table-fixed border-collapse text-left">
          <thead className="sticky top-0 z-10">
            <tr className="bg-[linear-gradient(90deg,#2563eb_0%,#0ea5e9_52%,#8b5cf6_100%)] text-white">
              <th className="w-[12%] px-2 py-2 text-center text-[10.5px] font-extrabold leading-tight">
                No Soal
              </th>

              <th className="w-[16%] px-2 py-2 text-center text-[10.5px] font-extrabold leading-tight">
                Skor Maks
              </th>

              <th className="w-[28%] px-2 py-2 text-center text-[10.5px] font-extrabold leading-tight">
                Persentase Penguasaan
              </th>

              <th className="w-[24%] px-2 py-2 text-center text-[10.5px] font-extrabold leading-tight">
                Kategori
              </th>

              <th className="w-[20%] px-2 py-2 text-center text-[10.5px] font-extrabold leading-tight">
                Keterangan
              </th>
            </tr>
          </thead>

          <tbody>
            {allQuestions.map((question, index) => {
              const number = question.number ?? index + 1;

              const maxScore =
                question.maxScore ??
                question.skorMaksimal ??
                question.skorMaks ??
                0;

              const percentage =
                question.percentage ??
                question.persentase ??
                question.persentasePenguasaan ??
                0;

              const category = getCategoryByPercentage(percentage);
              const meta = getCategoryMeta(category);

              return (
                <tr
                  key={number}
                  className="h-[39px] border-b border-slate-100 transition-colors duration-200 hover:bg-sky-50/45"
                >
                  <td className="px-2 py-1.5 text-center text-[11px] font-extrabold text-slate-700">
                    {number}
                  </td>

                  <td className="px-2 py-1.5 text-center text-[11px] font-bold text-slate-700">
                    {maxScore}
                  </td>

                  <td className="px-2 py-1.5 text-center text-[11px] font-bold text-slate-700">
                    {formatPercent(percentage)}
                  </td>

                  <td className="px-2 py-1.5 text-center">
                    <span
                      className={`inline-flex w-full max-w-[104px] items-center justify-center rounded-xl px-2 py-1 text-[9.5px] font-extrabold leading-tight ${meta.badgeClass}`}
                    >
                      {meta.label}
                    </span>
                  </td>

                  <td className="px-2 py-1.5 text-center">
                    <span
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-sm ${meta.emojiClass}`}
                      title={meta.label}
                    >
                      {meta.emoji}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="relative z-10 mt-3 flex shrink-0 flex-wrap items-center justify-center gap-3 text-[9.8px] font-bold text-slate-600">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
          Mudah (≥ 80%)
        </span>

        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
          Cukup Sulit (60% - 79%)
        </span>

        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
          Sulit (&lt; 60%)
        </span>
      </div>
    </div>
  );
}

export default AnalysisTable;