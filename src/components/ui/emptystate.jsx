function EmptyState({ icon, title, description, className = "" }) {
  return (
    <div
      className={[
        "flex h-full min-h-0 flex-col items-center justify-center px-6 text-center",
        className,
      ].join(" ")}
    >
      <div className="mb-5 flex h-32 w-56 items-center justify-center rounded-[28px] bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        {icon}
      </div>

      <h3 className="text-xl font-extrabold text-slate-950">{title}</h3>

      <p className="mt-2 max-w-sm text-sm font-medium leading-6 text-slate-500">
        {description}
      </p>
    </div>
  );
}

export default EmptyState;