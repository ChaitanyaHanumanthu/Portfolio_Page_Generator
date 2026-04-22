import type { Metadata } from "next";
import { Mail, Phone, MapPin, Globe } from "lucide-react";
import siteData from "@/config/siteData";
import ResumeToolbar from "@/components/ResumeToolbar";

export const metadata: Metadata = {
  title: `Resume — ${siteData.meta.title}`,
  description: `Professional resume of ${siteData.hero.name} — ${siteData.hero.roles[0]}`,
};

export default function ResumePage() {
  const { hero, resume, experience, education, skills, contact, socials } = siteData;

  const githubLink = socials.find((s) => s.platform === "github");
  const linkedinLink = socials.find((s) => s.platform === "linkedin");

  return (
    <>
      <ResumeToolbar />

      {/* Resume document */}
      <div
        className="min-h-screen py-12 px-4"
        style={{ background: "var(--bg-base)" }}
      >
        <div
          id="resume-document"
          className="max-w-4xl mx-auto overflow-hidden"
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border-glow)",
            borderRadius: "1.25rem",
            boxShadow: "var(--shadow-elevated), var(--glow-primary)",
          }}
        >
          {/* ── Header ───────────────────────────────── */}
          <header
            style={{
              padding: "2.5rem 2.5rem 2rem",
              borderBottom: "1px solid var(--border-default)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* ambient glow blob */}
            <div
              style={{
                position: "absolute",
                top: -60,
                left: -60,
                width: 280,
                height: 280,
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(108,99,255,0.25) 0%, transparent 70%)",
                pointerEvents: "none",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: -40,
                right: -40,
                width: 200,
                height: 200,
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(34,211,238,0.2) 0%, transparent 70%)",
                pointerEvents: "none",
              }}
            />

            <div style={{ position: "relative", zIndex: 1 }}>
              <h1
                style={{
                  fontSize: "2.25rem",
                  fontWeight: 800,
                  margin: 0,
                  letterSpacing: "-0.02em",
                  background: "var(--gradient-hero)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {hero.name}
              </h1>
              <p
                style={{
                  fontSize: "1.05rem",
                  marginTop: "0.3rem",
                  fontWeight: 500,
                  color: "var(--text-secondary)",
                }}
              >
                {hero.roles[0]}
              </p>

              {/* Contact row */}
              <div
                className="flex flex-wrap gap-x-5 gap-y-2 mt-4"
                style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}
              >
                <span className="flex items-center gap-1">
                  <Mail size={12} style={{ color: "var(--brand-primary)" }} /> {contact.email}
                </span>
                {contact.phone && (
                  <span className="flex items-center gap-1">
                    <Phone size={12} style={{ color: "var(--brand-primary)" }} /> {contact.phone}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <MapPin size={12} style={{ color: "var(--brand-primary)" }} /> {contact.location}
                </span>
                {githubLink && (
                  <span className="flex items-center gap-1">
                    <Globe size={12} style={{ color: "var(--brand-secondary)" }} /> {githubLink.url.replace("https://", "")}
                  </span>
                )}
                {linkedinLink && (
                  <span className="flex items-center gap-1">
                    <Globe size={12} style={{ color: "var(--brand-secondary)" }} /> {linkedinLink.url.replace("https://", "")}
                  </span>
                )}
              </div>
            </div>
          </header>

          {/* ── Body ─────────────────────────────────── */}
          <div style={{ padding: "2rem 2.5rem", display: "grid", gap: "2rem" }}>

            {/* ── Summary ───────────────────────────── */}
            <ResumeSection title="Summary">
              <p style={{ color: "var(--text-secondary)", lineHeight: "1.8", fontSize: "0.9rem" }}>
                {resume.summary}
              </p>
            </ResumeSection>

            {/* ── Experience ────────────────────────── */}
            <ResumeSection title="Experience">
              {experience.map((exp, idx) => (
                <div
                  key={exp.id}
                  style={{
                    marginBottom: idx < experience.length - 1 ? "1.5rem" : 0,
                    paddingBottom: idx < experience.length - 1 ? "1.5rem" : 0,
                    borderBottom: idx < experience.length - 1 ? "1px solid var(--border-default)" : "none",
                  }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p style={{ fontWeight: 700, fontSize: "0.95rem", color: "var(--text-primary)" }}>{exp.role}</p>
                      <p style={{ fontWeight: 600, fontSize: "0.85rem", color: "var(--brand-primary)" }}>{exp.company}</p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <p
                        style={{
                          fontSize: "0.78rem",
                          fontWeight: 600,
                          color: "var(--brand-secondary)",
                          background: "rgba(34,211,238,0.08)",
                          border: "1px solid rgba(34,211,238,0.2)",
                          borderRadius: 9999,
                          padding: "0.15rem 0.65rem",
                          display: "inline-block",
                          marginBottom: "0.2rem",
                        }}
                      >
                        {exp.startDate} – {exp.endDate}
                      </p>
                      <p style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{exp.location}</p>
                    </div>
                  </div>
                  <ul style={{ marginTop: "0.6rem", paddingLeft: "1.1rem" }}>
                    {exp.highlights.map((h, i) => (
                      <li
                        key={i}
                        style={{
                          fontSize: "0.85rem",
                          color: "var(--text-secondary)",
                          lineHeight: "1.7",
                          marginBottom: "0.25rem",
                        }}
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        style={{
                          background: "rgba(108,99,255,0.12)",
                          color: "var(--brand-secondary)",
                          fontSize: "0.73rem",
                          fontWeight: 600,
                          padding: "0.2rem 0.65rem",
                          borderRadius: 9999,
                          border: "1px solid rgba(108,99,255,0.25)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </ResumeSection>

            {/* ── Education ─────────────────────────── */}
            <ResumeSection title="Education">
              {education.map((edu, idx) => (
                <div
                  key={edu.id}
                  style={{
                    marginBottom: idx < education.length - 1 ? "1.25rem" : 0,
                    paddingBottom: idx < education.length - 1 ? "1.25rem" : 0,
                    borderBottom: idx < education.length - 1 ? "1px solid var(--border-default)" : "none",
                  }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p style={{ fontWeight: 700, fontSize: "0.95rem", color: "var(--text-primary)" }}>{edu.institution}</p>
                      <p style={{ fontSize: "0.85rem", color: "var(--brand-primary)", fontWeight: 600 }}>
                        {edu.degree} — {edu.field}
                      </p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <p style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{edu.startDate} – {edu.endDate}</p>
                      {edu.gpa && (
                        <p style={{ fontSize: "0.78rem", color: "var(--brand-secondary)", fontWeight: 700, marginTop: "0.2rem" }}>
                          GPA: {edu.gpa}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </ResumeSection>

            {/* ── Skills ────────────────────────────── */}
            <ResumeSection title="Skills">
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem" }}>
                {skills.map((cat) => (
                  <div
                    key={cat.id}
                    style={{
                      background: "var(--bg-surface)",
                      border: "1px solid var(--border-default)",
                      borderRadius: "0.75rem",
                      padding: "0.85rem 1rem",
                    }}
                  >
                    <p
                      style={{
                        fontWeight: 700,
                        fontSize: "0.75rem",
                        color: "var(--brand-primary)",
                        marginBottom: "0.5rem",
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                      }}
                    >
                      {cat.category}
                    </p>
                    <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)", lineHeight: "1.65" }}>
                      {cat.skills.join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            </ResumeSection>

            {/* ── Certifications ────────────────────── */}
            {resume.certifications.length > 0 && (
              <ResumeSection title="Certifications">
                {resume.certifications.map((cert, idx) => (
                  <div
                    key={cert.name}
                    className="flex flex-wrap items-center justify-between gap-2"
                    style={{
                      padding: "0.6rem 0",
                      borderBottom: idx < resume.certifications.length - 1 ? "1px solid var(--border-default)" : "none",
                    }}
                  >
                    <div>
                      <span style={{ fontWeight: 600, fontSize: "0.88rem", color: "var(--text-primary)" }}>{cert.name}</span>
                      <span style={{ color: "var(--text-muted)", fontSize: "0.82rem" }}> · {cert.issuer}</span>
                    </div>
                    <span
                      style={{
                        fontSize: "0.75rem",
                        color: "var(--brand-secondary)",
                        fontWeight: 600,
                        background: "rgba(34,211,238,0.08)",
                        border: "1px solid rgba(34,211,238,0.2)",
                        borderRadius: 9999,
                        padding: "0.15rem 0.6rem",
                      }}
                    >
                      {cert.date}
                    </span>
                  </div>
                ))}
              </ResumeSection>
            )}

            {/* ── Languages & Interests row ─────────── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <ResumeSection title="Languages">
                {resume.languages.map((l) => (
                  <div
                    key={l.language}
                    className="flex justify-between items-center"
                    style={{
                      padding: "0.4rem 0",
                      borderBottom: "1px solid var(--border-default)",
                    }}
                  >
                    <span style={{ fontSize: "0.88rem", color: "var(--text-primary)", fontWeight: 600 }}>{l.language}</span>
                    <span
                      style={{
                        fontSize: "0.75rem",
                        color: "var(--brand-primary)",
                        fontWeight: 600,
                        background: "rgba(108,99,255,0.1)",
                        border: "1px solid rgba(108,99,255,0.2)",
                        borderRadius: 9999,
                        padding: "0.1rem 0.55rem",
                      }}
                    >
                      {l.proficiency}
                    </span>
                  </div>
                ))}
              </ResumeSection>

              <ResumeSection title="Interests">
                <div className="flex flex-wrap gap-2">
                  {resume.interests.map((interest) => (
                    <span
                      key={interest}
                      style={{
                        background: "rgba(108,99,255,0.12)",
                        color: "var(--brand-secondary)",
                        fontSize: "0.78rem",
                        fontWeight: 600,
                        padding: "0.25rem 0.7rem",
                        borderRadius: 9999,
                        border: "1px solid rgba(108,99,255,0.25)",
                      }}
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </ResumeSection>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}

// ── Helper sub-component ──────────────────────────────────────────────────────
function ResumeSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.85rem",
          marginBottom: "1rem",
        }}
      >
        <h2
          style={{
            fontSize: "0.68rem",
            fontWeight: 800,
            textTransform: "uppercase",
            letterSpacing: "0.14em",
            color: "var(--brand-primary)",
            whiteSpace: "nowrap",
          }}
        >
          {title}
        </h2>
        <div
          style={{
            flex: 1,
            height: 1,
            background: "linear-gradient(to right, var(--border-glow), transparent)",
          }}
        />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
        {children}
      </div>
    </section>
  );
}
