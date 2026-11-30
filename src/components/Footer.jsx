import { CompassRose } from "./Icons.jsx";
import RulerStrip from "./RulerStrip.jsx";
import Reveal from "./Reveal.jsx";

const gridTexture = {
  backgroundImage:
    "linear-gradient(rgb(var(--c-white) / 0.10) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--c-white) / 0.10) 1px, transparent 1px)",
  backgroundSize: "28px 28px",
};

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative bg-blueprint-navy text-white overflow-hidden scroll-mt-14"
      style={{ backgroundColor: "rgb(var(--c-navy))" }}
    >
      <div aria-hidden="true" className="absolute inset-0" style={gridTexture} />
      <div className="relative">
        <RulerStrip />
        <div className="shell pt-16 pb-8 sm:pt-20">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-8">
              <div>
                <h2 className="font-display font-semibold text-4xl tracking-tight sm:text-5xl text-balance">
                  Let's build something.
                </h2>
                <p className="measure mt-4 text-[17px] leading-[1.7] text-white/80">
                  Open to graduate civil engineering roles, site work, and
                  drafting projects. Based in Mahalaxmi, Lalitpur.
                </p>
              </div>
              <CompassRose className="w-14 h-14 text-white/25 hidden sm:block" />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="mailto:prajapatinirjala648@gmail.com"
                className="group inline-flex items-center gap-2 bg-flag px-6 py-3 text-sm font-medium text-white shadow-draft transition-all duration-300 hover:bg-flag-dark hover:scale-105"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="5" width="18" height="14" rx="1" />
                  <path d="M3 7 L12 13 L21 7" />
                </svg>
                prajapatinirjala648@gmail.com
              </a>
            </div>
          </Reveal>

          <div className="mt-14 pt-6 border-t border-white/15 flex flex-wrap justify-between gap-3 font-mono text-xs uppercase tracking-[0.16em] text-white/60">
            <span>Nirjala Prajapati — Civil Engineer</span>
            <span>© 2026 Nirjala Prajapati</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
