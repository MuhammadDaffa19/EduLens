import { useEffect } from "react";
import { X } from "lucide-react";

function PreviewModal({
  isOpen = false,
  onClose,
  title = "Detail Data",
  description = "",
  badge = "",
  children,
  footer = null,
}) {
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleEscape(event) {
      if (event.key === "Escape") {
        onClose?.();
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/42 px-6 py-6 backdrop-blur-md">
      <button
        type="button"
        aria-label="Tutup modal"
        className="absolute inset-0 cursor-default"
        onClick={onClose}
      />

      <div className="relative flex h-[82vh] w-full max-w-[1080px] flex-col overflow-hidden rounded-[32px] border border-white/75 bg-white/95 shadow-[0_30px_100px_rgba(15,23,42,0.28)] backdrop-blur-2xl">
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-sky-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-violet-200/30 blur-3xl" />

        <div className="relative z-10 flex shrink-0 items-start justify-between gap-4 border-b border-slate-100/90 bg-white/86 px-7 py-5 backdrop-blur-xl">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-[24px] font-extrabold leading-tight text-slate-950">
                {title}
              </h2>

              {badge && (
                <span className="rounded-2xl border border-indigo-100 bg-indigo-50 px-4 py-2 text-xs font-extrabold text-indigo-700">
                  {badge}
                </span>
              )}
            </div>

            {description && (
              <p className="mt-1 text-[13px] font-semibold leading-relaxed text-slate-500">
                {description}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 transition-all duration-300 hover:bg-red-50 hover:text-red-500 active:scale-95"
          >
            <X size={20} />
          </button>
        </div>

        <div className="edulens-modal-scroll relative z-10 min-h-0 flex-1 overflow-y-auto overflow-x-hidden bg-white/70 px-7 py-5">
          {children}
        </div>

        {footer && (
          <div className="relative z-10 shrink-0 border-t border-slate-100/90 bg-white/92 px-7 py-4 backdrop-blur-xl">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

export default PreviewModal;