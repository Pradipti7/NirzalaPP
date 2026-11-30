import Sheet from "./Sheet.jsx";
import Reveal from "./Reveal.jsx";
import CertificatePreview from "./CertificatePreview.jsx";
import { Seal } from "./Icons.jsx";

const certs = [
  {
    title: "NEC Registered Civil Engineer",
    org: "Nepal Engineering Council",
  },
  {
    title: "Revit Building Information Modeling Software",
    org: "Khwopa Engineering College",
    img: "/certificates/revit.jpg",
  },
  {
    title: "AutoCAD and Municipal Drawing",
    org: "NextStep InfoTech Training Center Pvt. Ltd.",
    img: "/certificates/autocad.jpg",
  },
  {
    title: "Introductory Course on GIS Software",
    org: "Khwopa Engineering College",
    img: "/certificates/gis.jpg",
  },
  {
    title: "Design and Estimation of Road using SW Road V2",
    org: "Nepal Engineering Academy and Consult Pvt. Ltd.",
    img: "/certificates/design-estimation.jpg",
  },
  {
    title: "SWAT Based Hydrological Modeling in GIS using Manual & SWAT CUP Approach",
    org: "One Door Solution (P) Ltd.",
    img: "/certificates/swat.jpg",
  },
  {
    title: "4th ICEE-PDRP 2026",
    org: "Earthquake Engineering & Post Disaster Reconstruction Planning",
    img: "/certificates/4th-icee-pdrp-2026.jpg",
  },
];

export default function Certifications({ className = "" }) {
  return (
    <Sheet
      title="Certifications & training"
      kicker=""
      id="certifications"
      className={className}
    >
      <div className="grid sm:grid-cols-2 gap-6">
        {certs.map((c, i) => (
          <Reveal key={c.title} delay={(i % 2) * 100} className="relative hover:z-50 focus-within:z-50">
            <CertificatePreview img={c.img} alt={`${c.title} certificate`} label={c.img ? "Certificate preview" : ""}>
              <div className="surface flex gap-4 items-center p-5 transition-transform duration-300 hover:border-blueprint-line/50 hover:scale-[1.02]">
                <Seal className="w-10 h-10 text-blueprint-line shrink-0" />
                <div>
                  <h3 className="font-display font-semibold text-blueprint-ink leading-snug">
                    {c.title}
                  </h3>
                  <p className="text-[15px] text-blueprint-steel mt-0.5">{c.org}</p>
                  {c.detail && (
                    <p className="text-xs text-blueprint-graphite/80 mt-2 leading-relaxed">
                      {c.detail}
                    </p>
                  )}
                </div>
              </div>
            </CertificatePreview>
          </Reveal>
        ))}
      </div>
    </Sheet>
  );
}