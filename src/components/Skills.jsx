import Sheet from "./Sheet.jsx";
import Reveal from "./Reveal.jsx";
import { Blueprint, Beam, DraftingTool } from "./Icons.jsx";

const groups = [
  {
    label: "Drafting & modeling",
    icon: Blueprint,
    items: ["AutoCAD — 2D drawings, plans and layouts", "Revit — basic BIM modeling and drafting", "Civil 3D"],
  },
  {
    label: "Survey & site data",
    icon: DraftingTool,
    items: ["Arc GIS", "SW DTM", "SW Road"],
  },
  {
    label: "Reporting",
    icon: Beam,
    items: ["MS Excel", "MS Word — reports and documentation", "MS PowerPoint — technical presentations"],
  },
];

export default function Skills({ className = "" }) {
  return (
    <Sheet title="Skills & tools" kicker="" id="skills" className={className}>
      <div className="grid sm:grid-cols-3 gap-6 sm:gap-8">
        {groups.map(({ label, icon: Icon, items }, gi) => (
          <Reveal key={label} delay={gi * 100} className="group">
            <div className="surface h-full p-5 sm:p-6">
              <span className="label transition-colors duration-300 group-hover:text-flag-dark">S-0{gi + 1}</span>
              <div className="mt-1.5 flex items-center gap-2.5 text-blueprint-ink origin-left transition-transform duration-300 group-hover:scale-105">
                <Icon className="w-5 h-5" />
                <h3 className="font-display font-semibold text-xl">{label}</h3>
              </div>
              <ul className="mt-4 space-y-2.5">
                {items.map((item) => (
                  <li
                    key={item}
                    className="text-[17px] leading-[1.7] text-blueprint-graphite pl-3 border-l border-blueprint-hairline"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Sheet>
  );
}
