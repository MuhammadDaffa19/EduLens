import { NavLink } from "react-router-dom";
import { ChevronDown, FileSpreadsheet, Home, School } from "lucide-react";

const menuItems = [
  {
    label: "Dashboard",
    path: "/",
    icon: Home,
  },
  {
    label: "Upload Data",
    path: "/upload-excel",
    icon: FileSpreadsheet,
  },
];

function Sidebar() {
  return (
    <aside className="relative flex h-full min-h-0 w-[252px] shrink-0 flex-col overflow-hidden rounded-[32px] border border-sky-100/85 bg-sky-50/48 shadow-none ring-1 ring-white/70 backdrop-blur-[24px]">
      <div className="pointer-events-none absolute inset-0 rounded-[32px] bg-[linear-gradient(180deg,rgba(255,255,255,0.76)_0%,rgba(240,249,255,0.52)_46%,rgba(224,242,254,0.58)_100%)]" />
      <div className="pointer-events-none absolute inset-x-5 top-0 h-px bg-white/95" />
      <div className="pointer-events-none absolute -left-24 top-10 h-52 w-52 rounded-full bg-sky-300/14 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-20 h-64 w-64 rounded-full bg-cyan-200/16 blur-3xl" />

      <div className="relative z-10 shrink-0 px-4 pt-4">
        <div className="flex items-center gap-3">
          <div className="group flex h-[64px] w-[64px] shrink-0 items-center justify-center rounded-[22px] border border-sky-100/80 bg-white/72 shadow-[0_10px_24px_rgba(14,165,233,0.08)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/82 hover:shadow-[0_14px_30px_rgba(14,165,233,0.11)]">
            <img
              src="/icon-burung-hantu.png"
              alt="EduLens Logo"
              className="h-[58px] w-[58px] object-contain transition-transform duration-300 group-hover:scale-105"
              draggable="false"
            />
          </div>

          <div className="min-w-0">
            <h1 className="text-[20px] font-extrabold leading-none tracking-tight text-blue-700">
              Edu<span className="text-emerald-500">Lens</span>
            </h1>

            <p className="mt-2 inline-flex rounded-full bg-gradient-to-r from-blue-600 to-sky-500 px-3 py-1 text-[10px] font-extrabold leading-none text-white shadow-[0_8px_16px_rgba(37,99,235,0.18)]">
              Analisis Soal SD
            </p>
          </div>
        </div>
      </div>

      <nav className="relative z-10 mt-5 flex shrink-0 flex-col gap-2.5 px-4">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                [
                  "group flex h-[52px] items-center gap-3.5 rounded-[20px] px-5 text-[14px] font-extrabold transition-all duration-300 ease-out active:scale-[0.98]",
                  isActive
                    ? "bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-400 text-white shadow-[0_12px_24px_rgba(37,99,235,0.18)]"
                    : "border border-sky-100/75 bg-white/58 text-[#18345f] shadow-none backdrop-blur-xl hover:-translate-y-0.5 hover:bg-white/76 hover:text-blue-700",
                ].join(" ")
              }
            >
              <Icon
                size={20}
                className="shrink-0 transition-transform duration-300 group-hover:scale-105"
              />
              <span className="truncate">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="relative z-10 mt-4 min-h-0 flex-1 px-3 pb-3">
        <div className="group relative h-full min-h-0 overflow-hidden rounded-[28px] border border-sky-100/80 bg-sky-50/38 shadow-none ring-1 ring-white/55 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5">
          <div className="pointer-events-none absolute inset-0 z-10 rounded-[28px] bg-[linear-gradient(180deg,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0)_55%,rgba(14,165,233,0.10)_100%)]" />

          <img
            src="/sidebar-school.png"
            alt="Ilustrasi sekolah"
            className="absolute inset-0 h-full w-full rounded-[28px] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            draggable="false"
          />

          <div className="absolute inset-x-2 bottom-3 z-20">
            <button
              type="button"
              className="group/card flex w-full items-center gap-2.5 rounded-[22px] border border-white/90 bg-white/88 p-2.5 text-left shadow-[0_10px_24px_rgba(14,165,233,0.10)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/95 active:scale-[0.98]"
            >
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-[16px] border border-white/80 bg-gradient-to-br from-amber-50 via-orange-50 to-rose-100 text-amber-700 shadow-[0_8px_18px_rgba(251,146,60,0.14)] ring-1 ring-white/70 transition-transform duration-300 group-hover/card:scale-105">
                <div className="pointer-events-none absolute inset-0 rounded-[16px] bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.75),transparent_48%)]" />
                <School
                  size={19}
                  strokeWidth={2.25}
                  className="relative z-10"
                />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-[11.5px] font-black leading-tight text-[#0f2747]">
                  SDN 012 Nongsa
                </p>
                <p className="mt-1 truncate text-[10.5px] font-semibold leading-tight text-[#5f7ca6]">
                  Tahun Ajaran 2025/2026
                </p>
              </div>

              <ChevronDown
                size={17}
                className="shrink-0 text-blue-700 transition-transform duration-300 group-hover/card:translate-y-0.5"
              />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;