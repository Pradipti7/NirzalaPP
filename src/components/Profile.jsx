import Sheet from "./Sheet.jsx";
import Reveal from "./Reveal.jsx";

const details = [
  ["Name", "Nirjala Prajapati"],
  ["Email", "prajapatinirjala648@gmail.com"],
  ["Education", "Bachelor in Civil Engineering"],
  ["University", "Purbanchal University"],
  ["College", "Khwopa Engineering College"],
  ["Location", "Madhyapur Thimi, Bhaktapur"],
  ["Languages", "Nepali, English, Newari, Basic Hindi"],
];

export default function Profile() {
  return (
    <Sheet title="Profile" id="profile">
      <Reveal className="max-w-3xl border-l-4 border-flag/60 pl-6 sm:pl-8">
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-blueprint-graphite/90">
       I am a Civil Engineering graduate and NEC-registered engineer with a strong foundation in infrastructure engineering, technical design, and surveying. My academic and practical experience spans hydropower project planning, bridge construction, and civil engineering fieldwork. Proficient in AutoCAD, Civil 3D, and other engineering tools, I am interested in applying technical knowledge to practical engineering challenges while continuously developing my skills in design, analysis, and project delivery.
        </p>
      </Reveal>

      <dl className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
        {details.map(([label, value], i) => (
          <Reveal
            key={label}
            delay={i * 80}
            className="group border-t border-blueprint-hairline pt-4 transition-colors duration-300 hover:border-blueprint-line/50"
          >
            <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-blueprint-steel transition-colors duration-300 group-hover:text-flag">
              {label}
            </dt>
            <dd className={`mt-1.5 text-blueprint-graphite inline-block origin-left transition-transform duration-300 group-hover:scale-105 ${label === "Name" ? "font-name text-lg text-blueprint-ink" : ""}`}>
              {value}
            </dd>
          </Reveal>
        ))}
      </dl>
    </Sheet>
  );
}