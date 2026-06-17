import { Download } from "lucide-react";
import useTemplateGenerator from "../../hooks/usetemplategenerator.js";

function TemplateGenerator() {
  const {
    form,
    errorMessage,
    successMessage,
    handleChange,
    handleGenerateTemplate,
  } = useTemplateGenerator();

  const inputClassName =
    "h-[25px] w-full rounded-[14px] border border-white/80 bg-white/82 px-2.5 text-[9px] font-bold text-[#18345f] outline-none backdrop-blur-xl transition-all duration-300 placeholder:text-[#9bb0cf] focus:border-emerald-300 focus:bg-white focus:ring-2 focus:ring-emerald-100/80";

  const labelClassName =
    "mb-0.5 block text-[8.8px] font-extrabold leading-none text-[#28466f]";

  const message = errorMessage || successMessage;
  const isError = Boolean(errorMessage);
  const isSuccess = Boolean(successMessage);

  return (
    <div className="group relative isolate flex h-full min-h-0 flex-col overflow-hidden rounded-[26px] border border-emerald-200/70 bg-[linear-gradient(145deg,rgba(255,255,255,0.95)_0%,rgba(236,253,245,0.84)_50%,rgba(167,243,208,0.44)_100%)] p-2.5 shadow-none backdrop-blur-2xl transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white/90 hover:ring-1 hover:ring-white/80">
      <div className="pointer-events-none absolute -right-14 -top-16 h-40 w-40 rounded-full bg-emerald-300/32 blur-3xl transition-all duration-500 group-hover:scale-110 group-hover:bg-emerald-300/48" />
      <div className="pointer-events-none absolute -left-20 bottom-[-90px] h-44 w-44 rounded-full bg-cyan-300/20 blur-3xl transition-all duration-500 group-hover:bg-cyan-300/34" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.52)_0%,rgba(255,255,255,0.08)_48%,rgba(255,255,255,0.28)_100%)]" />
      <div className="pointer-events-none absolute inset-x-6 top-2.5 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent" />

      <div className="relative z-10 shrink-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <div className="mb-1 inline-flex rounded-full border border-emerald-200/80 bg-white/66 px-2 py-0.5 text-[8px] font-extrabold leading-none text-emerald-700 backdrop-blur-xl">
              Template Excel
            </div>

            <h3 className="text-[14.5px] font-extrabold leading-[1.08] text-[#16325c]">
              Buat Template
              <br />
              Excel
            </h3>

            <p className="mt-1 line-clamp-1 text-[9px] font-semibold leading-none text-[#6a84ab]">
              Sesuaikan format dengan jumlah soal.
            </p>
          </div>

          <button
            type="button"
            onClick={handleGenerateTemplate}
            className="group/button relative flex h-[26px] shrink-0 items-center justify-center gap-1 overflow-hidden rounded-[15px] border border-white/80 bg-[linear-gradient(135deg,#059669_0%,#10b981_50%,#22d3ee_100%)] px-2.5 text-[9px] font-extrabold leading-none text-white transition-all duration-300 hover:-translate-y-0.5 hover:ring-1 hover:ring-white/80 active:scale-[0.98]"
          >
            <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.34),transparent_36%),linear-gradient(135deg,rgba(255,255,255,0.20)_0%,rgba(255,255,255,0)_55%)]" />

            <Download
              size={12}
              className="relative z-10 transition-transform duration-300 group-hover/button:scale-110"
            />

            <span className="relative z-10">Download</span>
          </button>
        </div>
      </div>

      <div className="relative z-10 mt-2 grid shrink-0 grid-cols-2 gap-x-2 gap-y-1.5">
        <label className="min-w-0">
          <span className={labelClassName}>Mata Pelajaran</span>
          <input
            type="text"
            name="subject"
            value={form.subject}
            onChange={handleChange}
            placeholder="Contoh: Matematika"
            className={inputClassName}
          />
        </label>

        <label className="min-w-0">
          <span className={labelClassName}>Kelas</span>
          <input
            type="text"
            name="className"
            value={form.className}
            onChange={handleChange}
            placeholder="Contoh: Kelas 3"
            className={inputClassName}
          />
        </label>

        <label className="min-w-0">
          <span className={labelClassName}>Jumlah Soal</span>
          <input
            type="number"
            name="totalQuestions"
            value={form.totalQuestions}
            onChange={handleChange}
            min="1"
            placeholder="Contoh: 20"
            className={inputClassName}
          />
        </label>

        <label className="min-w-0">
          <span className={labelClassName}>Jumlah Siswa</span>
          <input
            type="number"
            name="totalStudents"
            value={form.totalStudents}
            onChange={handleChange}
            min="1"
            placeholder="Contoh: 28"
            className={inputClassName}
          />
        </label>
      </div>

      <div
        className={[
          "relative z-10 mt-auto min-h-[28px] rounded-[16px] border px-2.5 py-1.5 backdrop-blur-xl",
          isError
            ? "border-rose-200 bg-rose-50/90"
            : isSuccess
            ? "border-emerald-200 bg-emerald-50/90"
            : "border-emerald-200/70 bg-white/56",
        ].join(" ")}
      >
        <p
          className={[
            "line-clamp-1 text-[7.5px] font-bold leading-[14px]",
            isError
              ? "text-rose-600"
              : isSuccess
              ? "text-emerald-700"
              : "text-emerald-700",
          ].join(" ")}
        >
          {message ||
            "Template berisi nama siswa, nomor soal, dan kolom nilai."}
        </p>
      </div>
    </div>
  );
}

export default TemplateGenerator;