import { useState } from "react";
import { Maximize2 } from "lucide-react";
import PreviewModal from "../ui/previewmodal.jsx";

function ExcelPreviewTable({ excelData }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!excelData) {
    return (
      <div className="group relative isolate flex h-full min-h-0 flex-col justify-center overflow-hidden rounded-[26px] border border-sky-200/70 bg-[linear-gradient(145deg,rgba(255,255,255,0.95)_0%,rgba(239,246,255,0.88)_50%,rgba(186,230,253,0.48)_100%)] p-2.5 text-center shadow-none backdrop-blur-2xl transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white/90 hover:ring-1 hover:ring-white/80">
        <div className="pointer-events-none absolute -right-16 -top-20 h-44 w-44 rounded-full bg-sky-300/30 blur-3xl transition-all duration-500 group-hover:scale-110" />
        <div className="pointer-events-none absolute -left-20 bottom-[-90px] h-48 w-48 rounded-full bg-cyan-300/18 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.54)_0%,rgba(255,255,255,0.08)_48%,rgba(255,255,255,0.30)_100%)]" />
        <div className="pointer-events-none absolute inset-x-6 top-2.5 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent" />

        <div className="relative z-10 mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-2xl border border-white/80 bg-white/68 text-xl backdrop-blur-xl">
          📊
        </div>

        <h3 className="relative z-10 text-[15px] font-extrabold leading-tight text-[#16325c]">
          Preview Excel
          <br />
          Skor Siswa
        </h3>

        <p className="relative z-10 mx-auto mt-1.5 max-w-[210px] text-[10.5px] font-semibold leading-4 text-[#6a84ab]">
          Data skor siswa akan muncul setelah file Excel berhasil diupload.
        </p>
      </div>
    );
  }

  const students = Array.isArray(excelData.students) ? excelData.students : [];
  const questions = Array.isArray(excelData.questions)
    ? excelData.questions
    : [];

  const previewStudents = students.slice(0, 5);

  const CompactTable = ({ students: tableStudents }) => (
    <div className="h-full min-h-0 overflow-hidden rounded-[16px] border border-white/80 bg-white/58 backdrop-blur-xl">
      <table className="w-full table-fixed border-collapse text-left">
        <thead>
          <tr className="h-[19px] bg-[linear-gradient(90deg,#2563eb_0%,#0ea5e9_55%,#22d3ee_100%)] text-white">
            <th className="w-[15%] px-2 text-[8px] font-extrabold leading-none">
              No
            </th>

            <th className="w-[58%] px-2 text-[8px] font-extrabold leading-none">
              Nama Siswa
            </th>

            <th className="w-[27%] px-2 text-center text-[8px] font-extrabold leading-none">
              Nilai
            </th>
          </tr>
        </thead>

        <tbody>
          {tableStudents.map((student, index) => (
            <tr
              key={`${student.no}-${student.name}-${index}`}
              className="h-[18px] border-b border-slate-100/80 transition-colors duration-200 last:border-b-0 hover:bg-sky-50/70"
            >
              <td className="px-2 text-[8px] font-extrabold leading-none text-slate-600">
                {student.no}
              </td>

              <td className="truncate px-2 text-[8px] font-extrabold leading-none text-[#16325c]">
                {student.name || "-"}
              </td>

              <td className="px-2 text-center text-[8px] font-extrabold leading-none">
                <span className="inline-flex min-w-5 justify-center rounded-[8px] bg-blue-50 px-1 py-0.5 leading-none text-blue-700">
                  {student.totalScore}
                </span>
              </td>
            </tr>
          ))}

          {tableStudents.length === 0 && (
            <tr>
              <td
                colSpan={3}
                className="px-3 py-4 text-center text-[10px] font-bold text-[#6a84ab]"
              >
                Belum ada data siswa yang terbaca.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );

  const FullExcelTable = ({ students: tableStudents, isLarge = false }) => (
    <div className="edulens-modal-scroll min-h-0 overflow-auto rounded-[24px] border border-white/80 bg-white/62 backdrop-blur-xl">
      <table
        className={`min-w-full border-collapse text-left ${
          isLarge ? "text-sm" : "text-xs"
        }`}
      >
        <thead className="sticky top-0 z-10">
          <tr className="bg-[linear-gradient(90deg,#2563eb_0%,#0ea5e9_55%,#22d3ee_100%)] text-white">
            <th className="border-b border-white/20 px-3 py-3 text-xs font-extrabold">
              No
            </th>

            <th className="min-w-[190px] border-b border-white/20 px-3 py-3 text-xs font-extrabold">
              Nama Siswa
            </th>

            {questions.map((question) => (
              <th
                key={question.number}
                className="min-w-[46px] border-b border-white/20 px-3 py-3 text-center text-xs font-extrabold"
              >
                {question.number}
              </th>
            ))}

            <th className="min-w-[70px] border-b border-white/20 px-3 py-3 text-center text-xs font-extrabold">
              Nilai
            </th>
          </tr>
        </thead>

        <tbody>
          {tableStudents.map((student, index) => (
            <tr
              key={`${student.no}-${student.name}-${index}`}
              className="transition-colors duration-200 hover:bg-sky-50/70"
            >
              <td className="border-b border-slate-100 px-3 py-3 text-xs font-extrabold text-slate-600">
                {student.no}
              </td>

              <td className="min-w-[190px] border-b border-slate-100 px-3 py-3 text-xs font-extrabold text-[#16325c]">
                {student.name || "-"}
              </td>

              {student.scores.map((score, scoreIndex) => (
                <td
                  key={scoreIndex}
                  className="border-b border-slate-100 px-3 py-3 text-center text-xs font-bold text-slate-700"
                >
                  <span className="inline-flex min-w-7 justify-center rounded-xl bg-sky-50 px-2 py-1 text-sky-700">
                    {score === "" ? "-" : score}
                  </span>
                </td>
              ))}

              <td className="border-b border-slate-100 px-3 py-3 text-center text-xs font-extrabold">
                <span className="inline-flex min-w-[48px] justify-center rounded-xl bg-blue-50 px-2 py-1 text-blue-700">
                  {student.totalScore}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <>
      <div className="group relative isolate grid h-full min-h-0 grid-rows-[auto_minmax(0,1fr)] overflow-hidden rounded-[26px] border border-sky-200/70 bg-[linear-gradient(145deg,rgba(255,255,255,0.95)_0%,rgba(239,246,255,0.88)_50%,rgba(186,230,253,0.48)_100%)] p-2 shadow-none backdrop-blur-2xl transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white/90 hover:ring-1 hover:ring-white/80">
        <div className="pointer-events-none absolute -right-16 -top-20 h-44 w-44 rounded-full bg-sky-300/30 blur-3xl transition-all duration-500 group-hover:scale-110" />
        <div className="pointer-events-none absolute -left-20 bottom-[-90px] h-48 w-48 rounded-full bg-cyan-300/18 blur-3xl" />
        <div className="pointer-events-none absolute right-4 bottom-4 h-28 w-28 rounded-full bg-blue-200/18 blur-2xl transition-all duration-500 group-hover:bg-sky-300/28" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.54)_0%,rgba(255,255,255,0.08)_48%,rgba(255,255,255,0.30)_100%)]" />
        <div className="pointer-events-none absolute inset-x-6 top-2.5 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent" />

        <div className="relative z-10 grid min-h-0 grid-cols-[1fr_96px] gap-2">
          <div className="min-w-0">
            <h3 className="text-[14px] font-extrabold leading-[1.05] text-[#16325c]">
              Preview Excel
              <br />
              Skor Siswa
            </h3>

            <p className="mt-1 truncate text-[9px] font-semibold leading-none text-[#6a84ab]">
              {previewStudents.length} dari {excelData.totalStudents} siswa.
            </p>
          </div>

          <div className="flex min-w-0 flex-col items-stretch gap-1">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="group/detail flex h-[23px] w-full items-center justify-center gap-1 rounded-[13px] border border-white/80 bg-white/72 px-2 text-[8.8px] font-extrabold text-[#28466f] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-50/90 hover:text-blue-700 hover:ring-1 hover:ring-white/80 active:scale-[0.98]"
            >
              <Maximize2
                size={10.5}
                className="transition-transform duration-300 group-hover/detail:scale-110"
              />
              Detail
            </button>

            <div className="grid grid-cols-2 gap-1">
              <div className="flex h-[17px] items-center justify-center rounded-[10px] border border-sky-200/70 bg-sky-50/88 px-1 text-[7.2px] font-extrabold leading-none text-sky-700 backdrop-blur-xl">
                {excelData.totalQuestions} Soal
              </div>

              <div className="flex h-[17px] items-center justify-center rounded-[10px] border border-emerald-200/70 bg-emerald-50/88 px-1 text-[7.2px] font-extrabold leading-none text-emerald-700 backdrop-blur-xl">
                {excelData.totalStudents} Siswa
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-1 min-h-0 overflow-hidden">
          <CompactTable students={previewStudents} />
        </div>
      </div>

      <PreviewModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Preview Excel Skor Siswa"
        description={`Menampilkan seluruh data ${excelData.totalStudents} siswa dan ${excelData.totalQuestions} soal.`}
        badge={`${excelData.totalQuestions} Soal`}
      >
        <FullExcelTable students={students} isLarge />
      </PreviewModal>
    </>
  );
}

export default ExcelPreviewTable;