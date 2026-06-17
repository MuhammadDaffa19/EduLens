import { useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BarChart3, Search } from "lucide-react";
import EmptyState from "../ui/emptystate.jsx";

const categoryColors = {
  Mudah: "#22c55e",
  "Cukup Sulit": "#f59e0b",
  Sulit: "#ef4444",
};

function normalizeCategory(category, percentage = 0) {
  const rawCategory = String(category || "").toLowerCase();

  if (rawCategory.includes("mudah")) return "Mudah";
  if (rawCategory.includes("cukup")) return "Cukup Sulit";
  if (rawCategory.includes("sulit")) return "Sulit";

  if (percentage >= 80) return "Mudah";
  if (percentage >= 60) return "Cukup Sulit";
  return "Sulit";
}

function DifficultyChart({ hasAnalysis, questionResults = [] }) {
  const hasValidAnalysis = hasAnalysis && questionResults.length > 0;

  const chartData = useMemo(() => {
    const summary = {
      Mudah: 0,
      "Cukup Sulit": 0,
      Sulit: 0,
    };

    questionResults.forEach((question) => {
      const category = normalizeCategory(question.category, question.percentage);
      summary[category] += 1;
    });

    return [
      {
        name: "Mudah",
        jumlah: summary.Mudah,
        color: categoryColors.Mudah,
      },
      {
        name: "Cukup Sulit",
        jumlah: summary["Cukup Sulit"],
        color: categoryColors["Cukup Sulit"],
      },
      {
        name: "Sulit",
        jumlah: summary.Sulit,
        color: categoryColors.Sulit,
      },
    ];
  }, [questionResults]);

  return (
    <div className="group relative isolate flex h-full min-h-0 flex-col overflow-hidden rounded-[32px] border border-sky-200/70 bg-[linear-gradient(145deg,rgba(255,255,255,0.90)_0%,rgba(224,242,254,0.76)_45%,rgba(237,233,254,0.54)_100%)] p-5 shadow-none backdrop-blur-2xl transition-all duration-300 ease-out hover:-translate-y-1 hover:border-white/90 hover:ring-1 hover:ring-white/80">
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-sky-300/32 blur-3xl transition-all duration-500 group-hover:scale-110 group-hover:bg-sky-300/45" />
      <div className="pointer-events-none absolute right-[-90px] top-10 h-72 w-72 rounded-full bg-violet-300/22 blur-3xl transition-all duration-500 group-hover:bg-violet-300/34" />
      <div className="pointer-events-none absolute bottom-[-90px] left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-200/22 blur-3xl opacity-70 transition-all duration-500 group-hover:opacity-100" />

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.58)_0%,rgba(255,255,255,0.12)_48%,rgba(255,255,255,0.36)_100%)]" />
      <div className="pointer-events-none absolute inset-x-8 top-3 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent" />

      <div className="relative z-10 flex shrink-0 items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-extrabold text-[#16325c]">
            Grafik Tingkat Kesulitan Soal
          </h2>

          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-sky-200 bg-white/70 text-xs font-extrabold text-blue-500 backdrop-blur-xl">
            i
          </span>
        </div>
      </div>

      <div className="relative z-10 min-h-0 flex-1">
        {!hasValidAnalysis ? (
          <div className="flex h-full items-center justify-center">
            <div className="rounded-[30px] px-8 py-8 transition-transform duration-300 group-hover:scale-[1.01]">
              <EmptyState
                icon={
                  <div className="relative h-24 w-44 rounded-[28px] border border-white/80 bg-[linear-gradient(145deg,rgba(255,255,255,0.82)_0%,rgba(224,242,254,0.72)_55%,rgba(237,233,254,0.52)_100%)]">
                    <div className="absolute -left-8 -top-8 h-24 w-24 rounded-full bg-sky-300/30 blur-2xl" />
                    <div className="absolute -right-8 bottom-0 h-24 w-24 rounded-full bg-violet-300/25 blur-2xl" />

                    <div className="absolute bottom-5 left-8 h-16 w-1 rounded-full bg-blue-100" />
                    <div className="absolute bottom-5 left-8 h-1 w-28 rounded-full bg-blue-100" />

                    <div className="absolute bottom-6 left-12 h-12 w-5 rounded-t-xl bg-sky-100" />
                    <div className="absolute bottom-6 left-[78px] h-9 w-5 rounded-t-xl bg-blue-100" />
                    <div className="absolute bottom-6 left-[112px] h-16 w-5 rounded-t-xl bg-sky-200/80" />

                    <div className="absolute right-8 top-7 flex h-12 w-12 items-center justify-center rounded-full border-[6px] border-blue-200 bg-white text-blue-500">
                      <Search size={22} />
                    </div>

                    <div className="absolute right-3 top-3 text-sky-200">
                      <BarChart3 size={28} />
                    </div>
                  </div>
                }
                title="Belum ada data analisis"
                description="Upload file Excel terlebih dahulu untuk melihat tingkat kesulitan soal."
              />
            </div>
          </div>
        ) : (
          <div className="flex h-full flex-col">
            <div className="mt-3 flex justify-end gap-3 text-xs font-extrabold text-[#6a84ab]">
              <span className="flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(34,197,94,0.35)]" />
                Mudah
              </span>

              <span className="flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.35)]" />
                Cukup Sulit
              </span>

              <span className="flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500 shadow-[0_0_12px_rgba(239,68,68,0.35)]" />
                Sulit
              </span>
            </div>

            <div className="grid min-h-0 flex-1 grid-cols-[1fr_130px] gap-3 pt-4">
              <div className="min-h-0 rounded-[26px] border border-white/70 bg-white/40 p-2 backdrop-blur-xl">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={chartData}
                    margin={{
                      top: 24,
                      right: 12,
                      left: -18,
                      bottom: 4,
                    }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="rgba(96,165,250,0.22)"
                    />

                    <XAxis
                      dataKey="name"
                      tick={{
                        fontSize: 11,
                        fontWeight: 800,
                        fill: "#28466f",
                      }}
                      axisLine={false}
                      tickLine={false}
                    />

                    <YAxis
                      allowDecimals={false}
                      tick={{
                        fontSize: 11,
                        fontWeight: 800,
                        fill: "#6a84ab",
                      }}
                      axisLine={false}
                      tickLine={false}
                      label={{
                        value: "Jumlah Soal",
                        angle: -90,
                        position: "insideLeft",
                        style: {
                          textAnchor: "middle",
                          fontSize: 11,
                          fontWeight: 800,
                          fill: "#6a84ab",
                        },
                      }}
                    />

                    <Tooltip
                      cursor={{ fill: "rgba(125, 211, 252, 0.18)" }}
                      contentStyle={{
                        borderRadius: 16,
                        border: "1px solid rgba(191, 219, 254, 0.75)",
                        background: "rgba(255,255,255,0.94)",
                        boxShadow: "none",
                        fontWeight: 700,
                        color: "#16325c",
                      }}
                      formatter={(value) => [`${value} soal`, "Jumlah"]}
                    />

                    <Bar dataKey="jumlah" radius={[10, 10, 0, 0]} barSize={46}>
                      {chartData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}

                      <LabelList
                        dataKey="jumlah"
                        position="top"
                        fontSize={12}
                        fontWeight={900}
                        fill="#16325c"
                      />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="flex items-start justify-center pt-2">
                <div className="h-[120px] w-[120px] rounded-full border border-white/70 bg-white/45 p-2 backdrop-blur-xl">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={chartData}
                        dataKey="jumlah"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={50}
                        paddingAngle={1}
                      >
                        {chartData.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Pie>

                      <Tooltip
                        contentStyle={{
                          borderRadius: 16,
                          border: "1px solid rgba(191, 219, 254, 0.75)",
                          background: "rgba(255,255,255,0.94)",
                          boxShadow: "none",
                          fontWeight: 700,
                          color: "#16325c",
                        }}
                        formatter={(value, name) => [`${value} soal`, name]}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="mt-2 flex flex-wrap justify-center gap-4 text-[11px] font-extrabold text-[#6a84ab]">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                Mudah ≥ 80%
              </span>

              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                Cukup Sulit 60% - 79%
              </span>

              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                Sulit &lt; 60%
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default DifficultyChart;