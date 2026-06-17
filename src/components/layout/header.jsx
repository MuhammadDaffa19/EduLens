import { ChevronDown } from "lucide-react";

const teacherProfile = {
  name: "Ibu Iis",
  role: "Guru Kelas 3",
  image: "/stats-icons/profile-guru.png",
};

function Header() {
  return (
    <header className="flex shrink-0 items-center justify-between gap-5">
      <div className="min-w-0">
        <h2 className="mt-1 text-[28px] font-extrabold leading-none tracking-tight text-[#19345f]">
          Dashboard Analisis Soal
        </h2>

        <p className="mt-2 text-[12.5px] font-semibold leading-relaxed text-[#5e7ca6]">
          Selamat pagi, {teacherProfile.name}! 👋 Mari kita analisis hasil
          belajar siswa hari ini.
        </p>
      </div>

      <button
        type="button"
        className="group flex h-[64px] min-w-[220px] shrink-0 items-center gap-3 rounded-[24px] border border-sky-100/85 bg-white/56 px-4 shadow-none ring-1 ring-white/65 backdrop-blur-[18px] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/72 active:scale-[0.98]"
      >
        <div className="flex h-[50px] w-[50px] shrink-0 items-center justify-center overflow-hidden rounded-[18px] bg-gradient-to-br from-sky-100 via-blue-50 to-orange-100 shadow-inner ring-1 ring-white/80 transition-transform duration-300 group-hover:scale-105">
          <img
            src={teacherProfile.image}
            alt={teacherProfile.name}
            className="h-full w-full object-cover"
            draggable="false"
          />
        </div>

        <div className="min-w-0 flex-1 text-left">
          <p className="truncate text-[15px] font-extrabold leading-tight text-[#16325c]">
            {teacherProfile.name}
          </p>
          <p className="mt-1 text-[11.5px] font-bold leading-tight text-[#6a84ab]">
            {teacherProfile.role}
          </p>
        </div>

        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[15px] bg-sky-100/75 text-blue-700 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
          <ChevronDown
            size={18}
            className="transition-transform duration-300 group-hover:translate-y-0.5"
          />
        </div>
      </button>
    </header>
  );
}

export default Header;