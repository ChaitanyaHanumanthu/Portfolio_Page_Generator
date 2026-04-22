import { GraduationCap, MapPin, Award } from "lucide-react";
import siteData from "@/config/siteData";

export default function EducationV2() {
  const { education } = siteData;
  return (
    <section id="education" className="section-padding overflow-hidden" style={{ background: "var(--bg-base)" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="section-label">My Journey</span>
          <h2 className="section-title mt-1" style={{ color: "var(--text-primary)" }}>Education</h2>
        </div>

        {/* Timeline track with year markers */}
        <div className="relative pb-4">
          {/* Horizontal track line */}
          <div className="hidden md:block absolute" style={{ top: 32, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, var(--brand-primary), var(--brand-secondary))", opacity: 0.4 }} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8">
            {education.map((entry, index) => (
              <div key={entry.id} className="relative flex flex-col items-center md:items-start text-center md:text-left">
                {/* Timeline node */}
                <div className="relative z-10 flex flex-col items-center mb-6">
                  <div className="flex items-center justify-center rounded-full mb-2" style={{ width: 64, height: 64, background: index === 0 ? "var(--gradient-hero)" : "rgba(34,211,238,0.15)", border: index === 0 ? "none" : "2px solid rgba(34,211,238,0.4)", boxShadow: index === 0 ? "var(--glow-primary)" : "none", color: index === 0 ? "#fff" : "var(--brand-secondary)" }}>
                    <GraduationCap size={28} />
                  </div>
                  <span className="section-label" style={{ fontSize: "0.65rem" }}>{entry.startDate} – {entry.endDate}</span>
                </div>

                {/* Card */}
                <div className="glass-card p-6 w-full">
                  <h3 className="font-bold mb-1" style={{ color: "var(--text-primary)", fontSize: "1.1rem" }}>{entry.institution}</h3>
                  <p className="font-semibold gradient-text text-sm mb-0.5">{entry.degree}</p>
                  <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>{entry.field}</p>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.88rem", lineHeight: "1.65", marginBottom: 16 }}>{entry.description}</p>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="flex items-center gap-1.5 text-xs" style={{ color: "var(--text-muted)" }}><MapPin size={12} />{entry.location}</span>
                    {entry.gpa && <span className="flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: "rgba(108,99,255,0.1)", color: "var(--brand-primary)" }}><Award size={12} />GPA: {entry.gpa}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
