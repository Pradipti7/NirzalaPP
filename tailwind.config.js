/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        blueprint: {
          ink: "rgb(var(--c-ink) / <alpha-value>)",
          line: "rgb(var(--c-line) / <alpha-value>)",
          paper: "rgb(var(--c-page) / <alpha-value>)",
          panel: "rgb(var(--c-panel) / <alpha-value>)",
          graphite: "rgb(var(--c-body) / <alpha-value>)",
          steel: "rgb(var(--c-steel) / <alpha-value>)",
          hairline: "rgb(var(--c-hairline) / <alpha-value>)",
          navy: "rgb(var(--c-navy) / <alpha-value>)",
          highlight: "rgb(var(--c-highlight) / <alpha-value>)",
        },
        flag: {
          DEFAULT: "rgb(var(--c-accent) / <alpha-value>)",
          dark: "rgb(var(--c-accent-dark) / <alpha-value>)",
        },
      },
      fontFamily: {
        display: ["Space Grotesk", "system-ui", "sans-serif"],
        body: ["IBM Plex Sans", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "monospace"],
        name: ["Playfair Display", "Georgia", "serif"],
        hand: ["Dancing Script", "cursive"],
      },
      backgroundImage: {
        "grid-paper":
          "linear-gradient(rgb(var(--c-line) / 0.10) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--c-line) / 0.10) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "28px 28px",
      },
      boxShadow: {
        draft: "10px 10px 0 0 rgb(var(--c-ink) / 0.18)",
        "draft-hover": "14px 14px 0 0 rgb(var(--c-ink) / 0.2)",
      },
      keyframes: {
        drawline: {
          "0%": { width: "0%" },
          "100%": { width: "100%" },
        },
        draw: {
          "0%": { strokeDashoffset: "100" },
          "100%": { strokeDashoffset: "0" },
        },
        scan: {
          "0%": { top: "-4%" },
          "100%": { top: "104%" },
        },
        fadein: {
          "0%": { opacity: "0", transform: "translateY(4px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeup: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        build: {
          "0%": { opacity: "0", clipPath: "inset(0 0 100% 0)", transform: "translateY(-14px)" },
          "100%": { opacity: "1", clipPath: "inset(0 0 0 0)", transform: "translateY(0)" },
        },
        gridDrift: {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "28px 28px" },
        },
        hatchDrift: {
          "0%": { transform: "translateX(-6%)" },
          "100%": { transform: "translateX(6%)" },
        },
        sweep: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        driftA: {
          "0%": { transform: "translate3d(0,0,0)" },
          "100%": { transform: "translate3d(12px,-8px,0)" },
        },
        driftB: {
          "0%": { transform: "translate3d(0,0,0)" },
          "100%": { transform: "translate3d(-10px,9px,0)" },
        },
        rotateA: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(8deg)" },
        },
        rotateB: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(-7deg)" },
        },
        modalIn: {
          "0%": { opacity: "0", transform: "scale(0.96) translateY(10px)" },
          "100%": { opacity: "1", transform: "scale(1) translateY(0)" },
        },
        inkWrite: {
          "0%": { opacity: "0", clipPath: "inset(-30% 100% -30% -15%)" },
          "100%": { opacity: "1", clipPath: "inset(-30% -15% -30% -15%)" },
        },
      },
      animation: {
        drawline: "drawline 1.1s cubic-bezier(0.65,0,0.35,1) 0.15s forwards",
        draw: "draw 0.7s cubic-bezier(0.65,0,0.35,1) forwards",
        build: "build 1.2s cubic-bezier(0.65,0,0.35,1) 0.35s both",
        fadein: "fadein 0.4s ease-out 0.3s forwards",
        fadeup: "fadeup 0.35s cubic-bezier(0.65,0,0.35,1) both",
        "grid-drift": "gridDrift 60s linear infinite",
        "hatch-drift": "hatchDrift 45s ease-in-out infinite alternate",
        sweep: "sweep 26s linear infinite",
        "drift-a": "driftA 43s ease-in-out infinite alternate",
        "drift-b": "driftB 57s ease-in-out infinite alternate",
        "rotate-a": "rotateA 68s ease-in-out infinite alternate",
        "rotate-b": "rotateB 79s ease-in-out infinite alternate",
        "rotate-c": "rotateA 89s ease-in-out infinite alternate-reverse",
        "modal-in": "modalIn 0.3s cubic-bezier(0.65,0,0.35,1) both",
        "ink-write": "inkWrite 1.1s cubic-bezier(0.65,0,0.35,1) both",
      },
    },
  },
  plugins: [],
};
