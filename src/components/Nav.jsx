import { useEffect, useState } from "react";

const links = [
  ["Profile", "#profile"],
  ["Education", "#education"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Achievements", "#achievements"],
  ["Certificates", "#certifications"],
];

export default function Nav() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const marker = window.scrollY + 140;
      let current = "";
      links.forEach(([, href]) => {
        const el = document.querySelector(href);
        if (el && el.getBoundingClientRect().top + window.scrollY <= marker) {
          current = href;
        }
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="sticky top-0 z-20 border-b border-blueprint-hairline bg-blueprint-paper/85 backdrop-blur-md">
      <div className="shell h-14 flex items-center gap-6 sm:gap-8 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <a href="#top" className="flex items-baseline gap-1.5 shrink-0">
          <span className="font-name font-semibold text-blueprint-ink leading-none whitespace-nowrap">
            Nirjala Prajapati
          </span>
        </a>
        <span aria-hidden="true" className="w-px h-5 bg-blueprint-hairline shrink-0" />
        <div className="flex items-center gap-5 sm:gap-7 ml-auto">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              aria-current={active === href ? "page" : undefined}
              className={`relative flex items-baseline whitespace-nowrap py-2 text-sm transition-colors before:content-[''] before:absolute before:left-0 before:bottom-0 before:h-[2px] before:bg-flag before:transition-all before:duration-300 ${
                active === href
                  ? "text-blueprint-ink before:w-full"
                  : "text-blueprint-graphite hover:text-blueprint-ink before:w-0 hover:before:w-full"
              }`}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
