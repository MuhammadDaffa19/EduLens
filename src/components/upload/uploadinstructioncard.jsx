import { Info } from "lucide-react";

function UploadInstructionCard() {
  return (
    <div className="rounded-[24px] border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-5 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white">
          <Info size={22} />
        </div>

        <div>
          <h3 className="text-base font-extrabold text-slate-950">
            Panduan Upload Data
          </h3>

          <p className="mt-2 text-sm font-medium leading-6 text-slate-600">
            Upload Excel untuk skor siswa dan upload Word untuk naskah soal.
            EduLens akan mencocokkan nomor soal di Excel dengan nomor soal di
            Word saat membuat laporan.
          </p>
        </div>
      </div>
    </div>
  );
}

export default UploadInstructionCard;