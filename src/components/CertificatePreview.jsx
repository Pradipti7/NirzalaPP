export default function CertificatePreview({ img, alt, label, className = "", children }) {
  return (
    <div
      className={`group relative z-0 ${img ? "[perspective:1400px] hover:z-50 focus-within:z-50" : ""} ${className}`}
      tabIndex={img ? 0 : undefined}
    >
      <div className={`relative h-full transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] [transform-style:preserve-3d] ${img ? "group-hover:[transform:rotateY(180deg)] group-focus-within:[transform:rotateY(180deg)]" : ""}`}>
        <div className="[backface-visibility:hidden]">{children}</div>
        {img && (
          <div
            role="tooltip"
            className="absolute left-1/2 top-1/2 z-20 w-[min(26rem,82vw)] border border-blueprint-line/70 bg-blueprint-panel p-3 opacity-0 shadow-[10px_10px_0_0_rgba(22,50,79,0.3)] transition-[opacity,transform] duration-700 delay-100 ease-[cubic-bezier(0.65,0,0.35,1)] [backface-visibility:hidden] [transform:translate(-50%,-50%)_rotateY(180deg)_translateX(2rem)] group-hover:opacity-100 group-hover:[transform:translate(-50%,-50%)_rotateY(180deg)_translateX(0)] group-focus-within:opacity-100 group-focus-within:[transform:translate(-50%,-50%)_rotateY(180deg)_translateX(0)] sm:p-4"
          >
            <img
              src={img}
              alt={alt}
              className="block max-h-[22rem] w-full bg-blueprint-paper object-contain"
            />
            {label && (
              <p className="mt-2 px-1 font-mono text-[10px] uppercase tracking-[0.2em] text-blueprint-steel">
                {label}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
