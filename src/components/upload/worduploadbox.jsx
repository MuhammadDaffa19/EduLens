import { CheckCircle2, FileText, UploadCloud } from "lucide-react";
import { useRef } from "react";

function WordUploadBox({
  onFileChange,
  selectedFileName,
  errorMessage,
  isReading,
  wordData,
}) {
  const fileInputRef = useRef(null);
  const hasWordData = Boolean(wordData);

  function handleButtonClick() {
    fileInputRef.current?.click();
  }

  return (
    <div className="group relative isolate flex h-full min-h-0 flex-col overflow-hidden rounded-[28px] border border-violet-200/70 bg-[linear-gradient(145deg,rgba(255,255,255,0.96)_0%,rgba(245,243,255,0.88)_50%,rgba(216,180,254,0.46)_100%)] p-3 shadow-none backdrop-blur-2xl transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white/90 hover:ring-1 hover:ring-white/80">
      <div className="pointer-events-none absolute -right-14 -top-16 h-44 w-44 rounded-full bg-violet-300/34 blur-3xl transition-all duration-500 group-hover:scale-110 group-hover:bg-violet-300/48" />
      <div className="pointer-events-none absolute -left-20 bottom-[-90px] h-48 w-48 rounded-full bg-fuchsia-300/22 blur-3xl transition-all duration-500 group-hover:bg-fuchsia-300/34" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.54)_0%,rgba(255,255,255,0.08)_48%,rgba(255,255,255,0.30)_100%)]" />

      <div className="relative z-10 shrink-0">
        <div className="mb-1 inline-flex rounded-full border border-violet-200/80 bg-white/62 px-2.5 py-0.5 text-[8.5px] font-extrabold text-violet-700 backdrop-blur-xl">
          Naskah Soal
        </div>

        <h3 className="text-[15.5px] font-extrabold leading-tight text-[#16325c]">
          Upload Word Naskah Soal
        </h3>

        <p className="mt-0.5 line-clamp-1 text-[10px] font-semibold leading-4 text-[#6a84ab]">
          Upload file Word yang berisi daftar soal dari guru.
        </p>
      </div>

      <label
        onClick={handleButtonClick}
        className={[
          "relative z-10 mt-1.5 flex h-[48px] shrink-0 cursor-pointer items-center gap-2.5 overflow-hidden rounded-[18px] border-2 border-dashed px-3 text-left backdrop-blur-xl transition-all duration-300 active:scale-[0.99]",
          hasWordData
            ? "border-violet-300/80 bg-violet-50/78 hover:bg-violet-50"
            : "border-violet-300/70 bg-white/52 hover:border-violet-400 hover:bg-violet-50/70",
        ].join(" ")}
      >
        <div className="pointer-events-none absolute -right-8 -top-10 h-20 w-20 rounded-full bg-violet-300/28 blur-2xl transition-all duration-300 group-hover:scale-125" />

        <div
          className={[
            "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-[14px] text-white transition-all duration-300 group-hover:scale-105",
            hasWordData
              ? "bg-[linear-gradient(135deg,#7c3aed_0%,#8b5cf6_55%,#a855f7_100%)]"
              : "bg-[linear-gradient(135deg,#7c3aed_0%,#9333ea_52%,#d946ef_100%)]",
          ].join(" ")}
        >
          <div className="pointer-events-none absolute inset-0 rounded-[14px] bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.38),transparent_48%)]" />

          {hasWordData ? (
            <CheckCircle2 size={18} className="relative z-10" />
          ) : (
            <FileText size={18} className="relative z-10" />
          )}
        </div>

        <div className="relative z-10 min-w-0 flex-1">
          <p className="truncate text-[11px] font-extrabold leading-tight text-[#16325c]">
            {isReading
              ? "Membaca file Word..."
              : hasWordData
              ? "Word berhasil dibaca"
              : "Pilih file Word soal"}
          </p>

          <p className="mt-0.5 truncate text-[9px] font-semibold leading-tight text-[#6a84ab]">
            {selectedFileName || "Format yang didukung: .docx"}
          </p>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept=".docx"
          onChange={onFileChange}
          className="hidden"
        />
      </label>

      {errorMessage && (
        <p className="relative z-10 mt-1.5 line-clamp-2 rounded-2xl border border-rose-200 bg-rose-50/90 px-3 py-1.5 text-[9.5px] font-bold leading-4 text-rose-600">
          {errorMessage}
        </p>
      )}

      {hasWordData && (
        <div className="relative z-10 mt-1.5 shrink-0 overflow-hidden rounded-[16px] border border-violet-200/70 bg-violet-50/82 px-3 py-1.5 backdrop-blur-xl">
          <div className="pointer-events-none absolute -right-5 -top-6 h-10 w-10 rounded-full bg-violet-300/32 blur-xl" />

          <p className="relative z-10 text-[9px] font-extrabold leading-tight text-violet-600">
            Jumlah Soal Word
          </p>

          <p className="relative z-10 mt-0.5 text-[15px] font-extrabold leading-none text-violet-700">
            {wordData.totalQuestions}
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={handleButtonClick}
        disabled={isReading}
        className={[
          "group/button relative z-10 mt-1.5 flex h-[28px] w-full shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-2xl border border-white/80 text-[10.5px] font-extrabold text-white transition-all duration-300 hover:-translate-y-0.5 hover:ring-1 hover:ring-white/80 active:scale-[0.98] disabled:cursor-not-allowed disabled:hover:translate-y-0",
          isReading
            ? "bg-violet-300"
            : "bg-[linear-gradient(135deg,#7c3aed_0%,#9333ea_50%,#d946ef_100%)]",
        ].join(" ")}
      >
        <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.32),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.20)_0%,rgba(255,255,255,0)_55%)]" />

        <UploadCloud
          size={13}
          className="relative z-10 transition-transform duration-300 group-hover/button:scale-110"
        />

        <span className="relative z-10">
          {isReading
            ? "Membaca Word..."
            : hasWordData
            ? "Ganti File Word"
            : "Upload dan Baca Soal"}
        </span>
      </button>
    </div>
  );
}

export default WordUploadBox;