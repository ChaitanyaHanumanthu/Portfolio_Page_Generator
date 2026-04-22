import { Briefcase, MapPin, Calendar, ExternalLink } from "lucide-react";
import siteData from "@/config/siteData";

export default function ExperienceSection() {
  const { experience } = siteData;

  return (
    <section
      id="experience"
      className="section-padding"
      style={{ background: "var(--bg-surface)" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-label">Where I&apos;ve Worked</span>
          <h2 className="section-title mt-1" style={{ color: "var(--text-primary)" }}>
            Experience
          </h2>
        </div>

        {/* 2-column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experience.map((entry) => (
            <article 
              key={entry.id} 
              className="glass-card group flex flex-col p-7 hover:-translate-y-2 relative overflow-hidden"
              style={{
                borderRadius: "1rem",
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            >
              {/* Subtle hover gradient background */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-10 pointer-events-none transition-opacity duration-500"
                style={{
                  background: "radial-gradient(circle at top right, var(--brand-primary), transparent 60%)"
                }}
              />

              {/* Header row */}
              <div className="flex flex-wrap flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6 relative z-10">
                <div className="flex items-start gap-4">
                  {/* Company icon */}
                  <div
                    className="flex items-center justify-center flex-shrink-0 w-12 h-12 rounded-xl transition-transform duration-300 group-hover:scale-110"
                    style={{ background: "rgba(108,99,255,0.15)", color: "var(--brand-primary)" }}
                  >
                    <Briefcase size={22} />
                  </div>
                  <div>
                    <h3
                      className="font-bold leading-tight"
                      style={{ color: "var(--text-primary)", fontSize: "1.2rem" }}
                    >
                      {entry.role}
                    </h3>
                    <p className="font-semibold mt-0.5 gradient-text text-sm inline-flex items-center gap-1 group/link cursor-default">
                      {entry.company}
                      <ExternalLink size={12} className="opacity-0 -translate-x-2 transition-all duration-300 group-hover/link:opacity-100 group-hover/link:translate-x-0" />
                    </p>
                  </div>
                </div>

                {/* Date + Location badges */}
                <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-2 text-right mt-1">
                  <span
                    className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-md font-medium tracking-wide"
                    style={{
                      background: "rgba(34,211,238,0.1)",
                      color: "var(--brand-secondary)",
                    }}
                  >
                    <Calendar size={12} />
                    {entry.startDate} – {entry.endDate}
                  </span>
                  <span
                    className="flex items-center gap-1.5 text-xs px-2 py-0.5"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <MapPin size={12} />
                    {entry.location}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p
                className="mb-5 relative z-10"
                style={{ color: "var(--text-secondary)", lineHeight: "1.7", fontSize: "0.95rem" }}
              >
                {entry.description}
              </p>

              {/* Highlights */}
              <ul className="flex flex-col gap-2.5 mb-8 relative z-10 flex-grow">
                {entry.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span 
                      className="flex-shrink-0 w-1.5 h-1.5 rounded-full mt-2" 
                      style={{ background: "var(--brand-primary)", boxShadow: "var(--glow-primary)" }} 
                    />
                    <span style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: "1.6" }}>
                      {h}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Tech badges */}
              <div 
                className="flex flex-wrap gap-2 pt-5 relative z-10"
                style={{ borderTop: "1px dashed var(--border-default)" }}
              >
                {entry.technologies.map((tech) => (
                  <span key={tech} className="skill-badge text-xs">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
