import { GraduationCap, MapPin, Calendar, Award } from "lucide-react";
import siteData from "@/config/siteData";

export default function EducationSection() {
  const { education } = siteData;

  return (
    <section
      id="education"
      className="section-padding relative overflow-hidden"
      style={{ background: "var(--bg-base)" }}
    >
      {/* Decorative gradient orb */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          width: "80%",
          height: "80%",
          background: "radial-gradient(ellipse at center, rgba(34,211,238,0.06) 0%, transparent 70%)",
          borderRadius: "50%",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-label">My Journey</span>
          <h2 className="section-title mt-1" style={{ color: "var(--text-primary)" }}>
            Education
          </h2>
        </div>

        {/* Grid single row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {education.map((entry) => (
            <div
              key={entry.id}
              className="glass-card group relative p-8 flex flex-col h-full overflow-hidden"
              style={{
                borderRadius: "1.25rem",
              }}
            >
              {/* Top accent line */}
              <div
                className="absolute top-0 left-0 right-0 h-1"
                style={{
                  background: "linear-gradient(90deg, var(--brand-primary), var(--brand-secondary))",
                  opacity: 0.8,
                }}
              />

              <div className="flex flex-col flex-grow">
                {/* Institution with icon */}
                <div className="flex items-start gap-4 mb-6">
                  <div
                    className="flex items-center justify-center flex-shrink-0 w-14 h-14 rounded-2xl"
                    style={{
                      background: "rgba(34,211,238,0.1)",
                      color: "var(--brand-secondary)",
                      border: "1px solid rgba(34,211,238,0.2)",
                      boxShadow: "inset 0 0 20px rgba(34,211,238,0.05)",
                    }}
                  >
                    <GraduationCap size={28} />
                  </div>
                  <div>
                    <h3
                      className="font-bold leading-tight mb-1"
                      style={{ color: "var(--text-primary)", fontSize: "1.3rem" }}
                    >
                      {entry.institution}
                    </h3>
                    <p className="font-semibold" style={{ color: "var(--brand-primary)", fontSize: "0.95rem" }}>
                      {entry.degree}
                    </p>
                    <p className="text-sm mt-0.5" style={{ color: "var(--text-secondary)" }}>
                      {entry.field}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <p className="mb-8" style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: "1.7", flexGrow: 1 }}>
                  {entry.description}
                </p>

                {/* Meta details footer */}
                <div
                  className="flex flex-wrap items-center justify-between gap-4 pt-5"
                  style={{ borderTop: "1px solid var(--border-default)" }}
                >
                  <div className="flex gap-4">
                    <span
                      className="flex items-center gap-1.5 text-xs font-medium"
                      style={{ color: "var(--text-muted)" }}
                    >
                      <Calendar size={14} />
                      {entry.startDate} – {entry.endDate}
                    </span>
                    <span
                      className="flex items-center gap-1.5 text-xs font-medium"
                      style={{ color: "var(--text-muted)" }}
                    >
                      <MapPin size={14} />
                      {entry.location}
                    </span>
                  </div>
                  
                  {entry.gpa && (
                    <span
                      className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full"
                      style={{
                        background: "rgba(108,99,255,0.1)",
                        color: "var(--brand-primary)",
                      }}
                    >
                      <Award size={14} />
                      GPA: {entry.gpa}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
