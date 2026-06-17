import { CheckCircle2, FileSpreadsheet, UploadCloud } from "lucide-react";
import { useRef } from "react";

function ExcelUploadBox({
  onFileChange,
  selectedFileName,
  errorMessage,
  isReading,
  excelData,
}) {
  const fileInputRef = useRef(null);
  const hasExcelData = Boolean(excelData);

  function handleButtonClick() {
    fileInputRef.current?.click();
  }

  return (
    <div className="group relative isolate flex h-full min-h-0 flex-col overflow-hidden rounded-[28px] border border-emerald-200/70 bg-[linear-gradient(145deg,rgba(255,255,255,0.96)_0%,rgba(236,253,245,0.86)_50%,rgba(167,243,208,0.48)_100%)] p-3 shadow-none backdrop-blur-2xl transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white/90 hover:ring-1 hover:ring-white/80">
      <div className="pointer-events-none absolute -right-14 -top-16 h-44 w-44 rounded-full bg-emerald-300/34 blur-3xl transition-all duration-500 group-hover:scale-110 group-hover:bg-emerald-300/48" />
      <div className="pointer-events-none absolute -left-20 bottom-[-90px] h-48 w-48 rounded-full bg-cyan-300/22 blur-3xl transition-all duration-500 group-hover:bg-cyan-300/34" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.54)_0%,rgba(255,255,255,0.08)_48%,rgba(255,255,255,0.30)_100%)]" />

      <div className="relative z-10 shrink-0">
        <div className="mb-1 inline-flex rounded-full border border-emerald-200/80 bg-white/62 px-2.5 py-0.5 text-[8.5px] font-extrabold text-emerald-700 backdrop-blur-xl">
          File Skor Siswa
        </div>

        <h3 className="text-[15.5px] font-extrabold leading-tight text-[#16325c]">
          Upload Excel Skor Siswa
        </h3>

        <p className="mt-0.5 line-clamp-1 text-[10px] font-semibold leading-4 text-[#6a84ab]">
          Upload file Excel yang sudah berisi skor siswa.
        </p>
      </div>

      <label
        onClick={handleButtonClick}
        className={[
          "relative z-10 mt-1.5 flex h-[48px] shrink-0 cursor-pointer items-center gap-2.5 overflow-hidden rounded-[18px] border-2 border-dashed px-3 text-left backdrop-blur-xl transition-all duration-300 active:scale-[0.99]",
          hasExcelData
            ? "border-emerald-300/80 bg-emerald-50/78 hover:bg-emerald-50"
            : "border-emerald-300/70 bg-white/52 hover:border-emerald-400 hover:bg-emerald-50/70",
        ].join(" ")}
      >
        <div className="pointer-events-none absolute -right-8 -top-10 h-20 w-20 rounded-full bg-emerald-300/28 blur-2xl transition-all duration-300 group-hover:scale-125" />

        <div
          className={[
            "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-[14px] text-white transition-all duration-300 group-hover:scale-105",
            hasExcelData
              ? "bg-[linear-gradient(135deg,#059669_0%,#10b981_55%,#22c55e_100%)]"
              : "bg-[linear-gradient(135deg,#059669_0%,#10b981_52%,#22d3ee_100%)]",
          ].join(" ")}
        >
          <div className="pointer-events-none absolute inset-0 rounded-[14px] bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.38),transparent_48%)]" />

          {hasExcelData ? (
            <CheckCircle2 size={18} className="relative z-10" />
          ) : (
            <FileSpreadsheet size={18} className="relative z-10" />
          )}
        </div>

        <div className="relative z-10 min-w-0 flex-1">
          <p className="truncate text-[11px] font-extrabold leading-tight text-[#16325c]">
            {isReading
              ? "Membaca file Excel..."
              : hasExcelData
              ? "Excel berhasil dibaca"
              : "Pilih file Excel skor siswa"}
          </p>

          <p className="mt-0.5 truncate text-[9px] font-semibold leading-tight text-[#6a84ab]">
            {selectedFileName || "Format yang didukung: .xlsx"}
          </p>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept=".xlsx,.xls"
          onChange={onFileChange}
          className="hidden"
        />
      </label>

      {errorMessage && (
        <p className="relative z-10 mt-1.5 line-clamp-2 rounded-2xl border border-rose-200 bg-rose-50/90 px-3 py-1.5 text-[9.5px] font-bold leading-4 text-rose-600">
          {errorMessage}
        </p>
      )}

      {hasExcelData && (
        <div className="relative z-10 mt-1.5 grid shrink-0 grid-cols-2 gap-1.5">
          <div className="relative overflow-hidden rounded-[16px] border border-emerald-200/70 bg-emerald-50/82 px-3 py-1.5 backdrop-blur-xl">
            <div className="pointer-events-none absolute -right-5 -top-6 h-10 w-10 rounded-full bg-emerald-300/30 blur-xl" />

            <p className="relative z-10 text-[9px] font-extrabold leading-tight text-emerald-600">
              Jumlah Siswa
            </p>

            <p className="relative z-10 mt-0.5 text-[15px] font-extrabold leading-none text-emerald-700">
              {excelData.totalStudents}
            </p>
          </div>

          <div className="relative overflow-hidden rounded-[16px] border border-sky-200/70 bg-sky-50/82 px-3 py-1.5 backdrop-blur-xl">
            <div className="pointer-events-none absolute -right-5 -top-6 h-10 w-10 rounded-full bg-sky-300/30 blur-xl" />

            <p className="relative z-10 text-[9px] font-extrabold leading-tight text-sky-600">
              Jumlah Soal
            </p>

            <p className="relative z-10 mt-0.5 text-[15px] font-extrabold leading-none text-sky-700">
              {excelData.totalQuestions}
            </p>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={handleButtonClick}
        disabled={isReading}
        className={[
          "group/button relative z-10 mt-1.5 flex h-[28px] w-full shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-2xl border border-white/80 text-[10.5px] font-extrabold text-white transition-all duration-300 hover:-translate-y-0.5 hover:ring-1 hover:ring-white/80 active:scale-[0.98] disabled:cursor-not-allowed disabled:hover:translate-y-0",
          isReading
            ? "bg-emerald-300"
            : "bg-[linear-gradient(135deg,#059669_0%,#10b981_50%,#22d3ee_100%)]",
        ].join(" ")}
      >
        <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.32),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.20)_0%,rgba(255,255,255,0)_55%)]" />

        <UploadCloud
          size={13}
          className="relative z-10 transition-transform duration-300 group-hover/button:scale-110"
        />

        <span className="relative z-10">
          {isReading
            ? "Membaca Excel..."
            : hasExcelData
            ? "Ganti File Excel"
            : "Upload Excel"}
        </span>
      </button>
    </div>
  );
}

export default ExcelUploadBox;