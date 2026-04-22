"use client";

import { useState } from "react";
import { Briefcase, MapPin, Calendar } from "lucide-react";
import siteData from "@/config/siteData";

export default function ExperienceV3() {
  const { experience } = siteData;
  const [activeId, setActiveId] = useState(experience[0]?.id ?? "");
  const active = experience.find((e) => e.id === activeId) ?? experience[0];

  return (
    <section id="experience" className="section-padding" style={{ background: "var(--bg-surface)" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="section-label">Where I&apos;ve Worked</span>
          <h2 className="section-title mt-1" style={{ color: "var(--text-primary)" }}>Experience</h2>
        </div>

        <div className="glass-card overflow-hidden" style={{ borderRadius: "1.25rem" }}>
          <div className="grid grid-cols-1 md:grid-cols-[280px_1fr]">
            {/* Sidebar */}
            <div style={{ borderRight: "1px solid var(--border-default)", background: "var(--bg-card)" }}>
              {experience.map((entry, i) => {
                const isActive = entry.id === activeId;
                return (
                  <button key={entry.id} onClick={() => setActiveId(entry.id)} className="w-full text-left transition-all duration-200"
                    style={{ padding: "1.25rem 1.5rem", borderBottom: i < experience.length - 1 ? "1px solid var(--border-default)" : "none", background: isActive ? "rgba(108,99,255,0.1)" : "transparent", borderLeft: isActive ? "3px solid var(--brand-primary)" : "3px solid transparent", cursor: "pointer" }}>
                    <p style={{ fontWeight: 700, fontSize: "0.95rem", color: isActive ? "var(--text-primary)" : "var(--text-secondary)", marginBottom: 2 }}>{entry.company}</p>
                    <p style={{ fontSize: "0.78rem", color: isActive ? "var(--brand-primary)" : "var(--text-muted)" }}>{entry.startDate} – {entry.endDate}</p>
                  </button>
                );
              })}
            </div>

            {/* Detail panel */}
            {active && (
              <div className="p-8 md:p-10">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl flex-shrink-0" style={{ background: "rgba(108,99,255,0.15)", color: "var(--brand-primary)" }}><Briefcase size={22} /></div>
                    <div>
                      <h3 style={{ color: "var(--text-primary)", fontSize: "1.4rem", fontWeight: 800, marginBottom: 2 }}>{active.role}</h3>
                      <p className="gradient-text font-semibold">{active.company}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <span className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-semibold" style={{ background: "rgba(34,211,238,0.12)", color: "var(--brand-secondary)" }}><Calendar size={12} />{active.startDate} – {active.endDate}</span>
                    <span className="flex items-center gap-1.5 text-xs" style={{ color: "var(--text-muted)" }}><MapPin size={12} />{active.location}</span>
                  </div>
                </div>

                <p style={{ color: "var(--text-secondary)", fontSize: "0.98rem", lineHeight: "1.75", marginBottom: 24 }}>{active.description}</p>

                <div className="mb-8">
                  <p className="section-label" style={{ marginBottom: 12 }}>Key highlights</p>
                  <ul className="flex flex-col gap-3">
                    {active.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-5 h-5 rounded flex items-center justify-center font-bold text-xs mt-0.5" style={{ background: "rgba(108,99,255,0.15)", color: "var(--brand-primary)", minWidth: 20 }}>{i + 1}</span>
                        <span style={{ color: "var(--text-secondary)", fontSize: "0.92rem", lineHeight: "1.65" }}>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {active.technologies.map((tech) => (
                    <span key={tech} className="skill-badge">{tech}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
