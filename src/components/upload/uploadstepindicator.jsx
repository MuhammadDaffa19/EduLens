const steps = [
  {
    label: "Buat Template",
    color: "emerald",
  },
  {
    label: "Upload Excel",
    color: "blue",
  },
  {
    label: "Upload Word",
    color: "violet",
  },
  {
    label: "Skor Maksimal",
    color: "amber",
  },
  {
    label: "Proses Analisis",
    color: "rose",
  },
];

const colorStyles = {
  emerald: {
    active:
      "border-emerald-300/80 bg-[linear-gradient(145deg,#059669_0%,#10b981_48%,#22d3ee_100%)] text-white",
    done:
      "border-emerald-200/80 bg-[linear-gradient(145deg,rgba(255,255,255,0.94)_0%,rgba(209,250,229,0.88)_55%,rgba(167,243,208,0.62)_100%)] text-emerald-700",
    idle:
      "border-white/80 bg-white/68 text-[#6a84ab]",
    numberActive: "bg-white text-emerald-700",
    numberDone: "bg-emerald-600 text-white",
    numberIdle: "bg-emerald-50 text-emerald-500",
    glow: "bg-emerald-300/35",
  },
  blue: {
    active:
      "border-blue-300/80 bg-[linear-gradient(145deg,#2563eb_0%,#0ea5e9_52%,#38bdf8_100%)] text-white",
    done:
      "border-blue-200/80 bg-[linear-gradient(145deg,rgba(255,255,255,0.94)_0%,rgba(219,234,254,0.88)_55%,rgba(186,230,253,0.62)_100%)] text-blue-700",
    idle:
      "border-white/80 bg-white/68 text-[#6a84ab]",
    numberActive: "bg-white text-blue-700",
    numberDone: "bg-blue-600 text-white",
    numberIdle: "bg-blue-50 text-blue-500",
    glow: "bg-sky-300/35",
  },
  violet: {
    active:
      "border-violet-300/80 bg-[linear-gradient(145deg,#7c3aed_0%,#8b5cf6_52%,#d946ef_100%)] text-white",
    done:
      "border-violet-200/80 bg-[linear-gradient(145deg,rgba(255,255,255,0.94)_0%,rgba(237,233,254,0.88)_55%,rgba(245,208,254,0.56)_100%)] text-violet-700",
    idle:
      "border-white/80 bg-white/68 text-[#6a84ab]",
    numberActive: "bg-white text-violet-700",
    numberDone: "bg-violet-600 text-white",
    numberIdle: "bg-violet-50 text-violet-500",
    glow: "bg-violet-300/35",
  },
  amber: {
    active:
      "border-amber-300/80 bg-[linear-gradient(145deg,#f59e0b_0%,#f97316_55%,#facc15_100%)] text-white",
    done:
      "border-amber-200/80 bg-[linear-gradient(145deg,rgba(255,255,255,0.95)_0%,rgba(254,243,199,0.90)_55%,rgba(253,230,138,0.60)_100%)] text-amber-700",
    idle:
      "border-white/80 bg-white/68 text-[#6a84ab]",
    numberActive: "bg-white text-amber-700",
    numberDone: "bg-amber-500 text-white",
    numberIdle: "bg-amber-50 text-amber-500",
    glow: "bg-amber-300/35",
  },
  rose: {
    active:
      "border-rose-300/80 bg-[linear-gradient(145deg,#e11d48_0%,#f43f5e_52%,#fb7185_100%)] text-white",
    done:
      "border-rose-200/80 bg-[linear-gradient(145deg,rgba(255,255,255,0.95)_0%,rgba(255,228,230,0.88)_55%,rgba(254,205,211,0.58)_100%)] text-rose-700",
    idle:
      "border-white/80 bg-white/68 text-[#6a84ab]",
    numberActive: "bg-white text-rose-700",
    numberDone: "bg-rose-600 text-white",
    numberIdle: "bg-rose-50 text-rose-500",
    glow: "bg-rose-300/35",
  },
};

function UploadStepIndicator({ activeStep = 1 }) {
  return (
    <div className="grid grid-cols-5 gap-3">
      {steps.map((step, index) => {
        const stepNumber = index + 1;
        const isActive = stepNumber === activeStep;
        const isDone = stepNumber < activeStep;
        const styles = colorStyles[step.color];

        return (
          <div
            key={step.label}
            className={[
              "group relative isolate flex h-[58px] items-center gap-3 overflow-hidden rounded-[22px] border px-3 py-3 backdrop-blur-2xl transition-all duration-300 ease-out hover:-translate-y-0.5 hover:ring-1 hover:ring-white/80",
              isActive ? styles.active : isDone ? styles.done : styles.idle,
            ].join(" ")}
          >
            <div
              className={`pointer-events-none absolute -right-8 -top-10 h-24 w-24 rounded-full blur-2xl transition-all duration-300 group-hover:scale-125 group-hover:opacity-100 ${styles.glow}`}
            />

            <div
              className={`pointer-events-none absolute -left-10 bottom-[-44px] h-24 w-24 rounded-full opacity-0 blur-2xl transition-all duration-300 group-hover:opacity-80 ${styles.glow}`}
            />

            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.34)_0%,rgba(255,255,255,0.06)_48%,rgba(255,255,255,0.18)_100%)]" />

            <div
              className={[
                "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-extrabold transition-all duration-300 group-hover:scale-110",
                isActive
                  ? styles.numberActive
                  : isDone
                  ? styles.numberDone
                  : styles.numberIdle,
              ].join(" ")}
            >
              {stepNumber}
            </div>

            <p className="relative z-10 truncate text-[13px] font-extrabold">
              {step.label}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export default UploadStepIndicator;