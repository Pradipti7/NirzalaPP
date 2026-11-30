import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export default function CertificatePreview({ img, alt, label, className = "", children }) {
  const [full, setFull] = useState(false);

  useEffect(() => {
    if (!full) return;
    const onKey = (e) => {
      if (e.key === "Escape") setFull(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [full]);

  return (
    <>
      <div
        className={`group relative z-0 ${img ? "[perspective:1400px] hover:z-50 focus-within:z-50" : ""} ${className}`}
        tabIndex={img ? 0 : undefined}
      >
        <div
          className={`relative h-full transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] [transform-style:preserve-3d] ${img ? "group-hover:[transform:rotateY(180deg)] group-focus-within:[transform:rotateY(180deg)]" : ""}`}
        >
          <div className="[backface-visibility:hidden]">{children}</div>
          {img && (
            <div
              role="button"
              tabIndex={0}
              aria-label={`View ${alt} full screen`}
              onClick={() => setFull(true)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setFull(true);
                }
              }}
              className="absolute left-1/2 top-1/2 z-20 w-[min(26rem,82vw)] cursor-zoom-in border border-blueprint-line/70 bg-blueprint-panel p-3 opacity-0 shadow-[10px_10px_0_0_rgba(22,50,79,0.3)] transition-[opacity,transform] duration-700 delay-100 ease-[cubic-bezier(0.65,0,0.35,1)] [backface-visibility:hidden] [transform:translate(-50%,-50%)_rotateY(180deg)_translateX(2rem)] group-hover:opacity-100 group-hover:[transform:translate(-50%,-50%)_rotateY(180deg)_translateX(0)] group-focus-within:opacity-100 group-focus-within:[transform:translate(-50%,-50%)_rotateY(180deg)_translateX(0)] sm:p-4"
            >
              <img
                src={img}
                alt={alt}
                className="block max-h-[22rem] w-full bg-blueprint-paper object-contain"
              />
              {label && (
                <p className="mt-2 px-1 font-mono text-[10px] uppercase tracking-[0.2em] text-blueprint-steel">
                  {label} — click to enlarge
                </p>
              )}
            </div>
          )}
        </div>
      </div>
      {full && img &&
        createPortal(
          <div
            className="fixed inset-0 z-[200] flex cursor-zoom-out items-center justify-center bg-blueprint-ink/90 p-4 backdrop-blur-sm sm:p-8"
            onClick={() => setFull(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label={alt}
              className="animate-modal-in max-h-full w-[min(64rem,94vw)] border border-blueprint-line/70 bg-blueprint-panel p-3 shadow-[14px_14px_0_0_rgba(0,0,0,0.35)] sm:p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={img}
                alt={alt}
                className="block max-h-[86vh] w-full bg-blueprint-paper object-contain"
              />
              <div className="mt-3 flex items-center justify-between gap-4 px-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-blueprint-steel">
                  {alt}
                </p>
                <button
                  type="button"
                  onClick={() => setFull(false)}
                  className="font-mono text-[11px] uppercase tracking-[0.2em] text-blueprint-line hover:text-flag"
                >
                  Close (Esc)
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
