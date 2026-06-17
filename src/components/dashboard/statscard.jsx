const variantStyles = {
  blue: {
    card:
      "border-blue-300/70 bg-[linear-gradient(145deg,rgba(255,255,255,0.96)_0%,rgba(219,234,254,0.90)_48%,rgba(147,197,253,0.56)_100%)]",
    innerAuraOne: "bg-sky-300/48",
    innerAuraTwo: "bg-blue-500/22",
    hoverAura: "bg-cyan-300/36",
    iconWrap:
      "ring-blue-200/90 bg-[linear-gradient(145deg,rgba(255,255,255,0.98)_0%,rgba(191,219,254,0.90)_100%)]",
    iconGlow: "bg-sky-400/36",
    number: "text-blue-700",
    percent: "text-blue-700",
    dot: "bg-blue-500",
  },

  green: {
    card:
      "border-emerald-300/70 bg-[linear-gradient(145deg,rgba(255,255,255,0.96)_0%,rgba(209,250,229,0.92)_48%,rgba(110,231,183,0.54)_100%)]",
    innerAuraOne: "bg-emerald-300/48",
    innerAuraTwo: "bg-emerald-500/22",
    hoverAura: "bg-teal-300/34",
    iconWrap:
      "ring-emerald-200/90 bg-[linear-gradient(145deg,rgba(255,255,255,0.98)_0%,rgba(167,243,208,0.90)_100%)]",
    iconGlow: "bg-emerald-400/36",
    number: "text-emerald-700",
    percent: "text-emerald-700",
    dot: "bg-emerald-500",
  },

  yellow: {
    card:
      "border-amber-300/75 bg-[linear-gradient(145deg,rgba(255,255,255,0.97)_0%,rgba(254,243,199,0.93)_48%,rgba(252,211,77,0.56)_100%)]",
    innerAuraOne: "bg-amber-300/50",
    innerAuraTwo: "bg-yellow-500/22",
    hoverAura: "bg-orange-200/36",
    iconWrap:
      "ring-amber-200/90 bg-[linear-gradient(145deg,rgba(255,255,255,0.98)_0%,rgba(253,230,138,0.90)_100%)]",
    iconGlow: "bg-amber-400/36",
    number: "text-amber-600",
    percent: "text-amber-600",
    dot: "bg-amber-500",
  },

  orange: {
    card:
      "border-orange-300/75 bg-[linear-gradient(145deg,rgba(255,255,255,0.97)_0%,rgba(254,215,170,0.92)_48%,rgba(251,146,60,0.52)_100%)]",
    innerAuraOne: "bg-orange-300/50",
    innerAuraTwo: "bg-orange-500/22",
    hoverAura: "bg-amber-300/34",
    iconWrap:
      "ring-orange-200/90 bg-[linear-gradient(145deg,rgba(255,255,255,0.98)_0%,rgba(253,186,116,0.88)_100%)]",
    iconGlow: "bg-orange-400/36",
    number: "text-orange-600",
    percent: "text-orange-600",
    dot: "bg-orange-500",
  },

  red: {
    card:
      "border-rose-300/75 bg-[linear-gradient(145deg,rgba(255,255,255,0.97)_0%,rgba(254,205,211,0.92)_48%,rgba(251,113,133,0.52)_100%)]",
    innerAuraOne: "bg-rose-300/50",
    innerAuraTwo: "bg-rose-500/22",
    hoverAura: "bg-pink-300/34",
    iconWrap:
      "ring-rose-200/90 bg-[linear-gradient(145deg,rgba(255,255,255,0.98)_0%,rgba(253,164,175,0.88)_100%)]",
    iconGlow: "bg-rose-400/36",
    number: "text-rose-600",
    percent: "text-rose-600",
    dot: "bg-rose-500",
  },
};

function StatsCard({
  title,
  value,
  unit,
  percentage,
  imageSrc,
  imageAlt,
  variant = "blue",
}) {
  const styles = variantStyles[variant] || variantStyles.blue;
  const hasPercentage = typeof percentage === "number";

  return (
    <div
      className={[
        "group relative isolate h-[122px] overflow-hidden rounded-[28px] border p-3.5 shadow-none backdrop-blur-2xl transition-all duration-300 ease-out hover:-translate-y-0.5 hover:scale-[1.01] hover:shadow-none",
        styles.card,
      ].join(" ")}
    >
      <div
        className={`pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full blur-3xl transition-all duration-500 group-hover:scale-125 ${styles.innerAuraOne}`}
      />

      <div
        className={`pointer-events-none absolute -left-14 bottom-[-70px] h-44 w-44 rounded-full blur-3xl transition-all duration-500 group-hover:scale-110 ${styles.innerAuraTwo}`}
      />

      <div
        className={`pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 blur-3xl transition-all duration-500 group-hover:opacity-100 ${styles.hoverAura}`}
      />

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.50)_0%,rgba(255,255,255,0.10)_45%,rgba(255,255,255,0.32)_100%)]" />

      <div className="pointer-events-none absolute inset-x-6 top-3 h-px bg-gradient-to-r from-transparent via-white/85 to-transparent" />

      <div className="pointer-events-none absolute right-3.5 top-3.5 flex flex-col gap-1.5 transition-all duration-300 group-hover:scale-110">
        <span className={`h-2.5 w-2.5 rounded-full ${styles.dot} opacity-95`} />
        <span className={`h-2.5 w-2.5 rounded-full ${styles.dot} opacity-65`} />
        <span className={`h-2.5 w-2.5 rounded-full ${styles.dot} opacity-40`} />
      </div>

      <div className="relative z-10 flex h-full items-center gap-3">
        <div className="relative flex h-[64px] w-[64px] shrink-0 items-center justify-center">
          <div
            className={`pointer-events-none absolute inset-0 rounded-full opacity-80 blur-xl transition-all duration-300 group-hover:scale-125 group-hover:opacity-100 ${styles.iconGlow}`}
          />

          <div
            className={[
              "relative flex h-[60px] w-[60px] items-center justify-center overflow-hidden rounded-full shadow-none ring-1 transition-all duration-300 group-hover:scale-105",
              styles.iconWrap,
            ].join(" ")}
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.95),transparent_42%)]" />

            <img
              src={imageSrc}
              alt={imageAlt || title}
              className="relative z-10 h-[54px] w-[54px] rounded-full object-contain transition-transform duration-300 group-hover:scale-105"
              draggable="false"
            />
          </div>
        </div>

        <div className="relative z-10 flex h-full min-w-0 flex-1 flex-col justify-center pr-4">
          <p className="min-h-[28px] max-w-[96px] text-[12px] font-extrabold leading-[1.15] text-[#18345f]">
            {title}
          </p>

          <div className="mt-1.5 flex items-end gap-1.5">
            <p
              className={[
                "text-[34px] font-extrabold leading-none tracking-tight transition-transform duration-300 group-hover:scale-[1.035]",
                styles.number,
              ].join(" ")}
            >
              {value}
            </p>

            <p className="pb-1 text-[11px] font-bold leading-none text-[#526f9a]">
              {unit}
            </p>
          </div>

          <div className="mt-2 flex h-[18px] items-center gap-1.5">
            {hasPercentage ? (
              <>
                <span
                  className={[
                    "text-[13px] font-extrabold leading-none",
                    styles.percent,
                  ].join(" ")}
                >
                  {percentage}%
                </span>

                <span className="text-[10.5px] font-semibold leading-none text-[#6f88ae]">
                  dari total
                </span>
              </>
            ) : (
              <span className="text-[10.5px] font-semibold leading-none text-[#6f88ae]/0">
                -
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default StatsCard;