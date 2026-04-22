"use client";

import { useState } from "react";
import { GraduationCap, MapPin, Calendar, Award, ChevronDown } from "lucide-react";
import siteData from "@/config/siteData";

export default function EducationV3() {
  const { education } = siteData;
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="education" className="section-padding" style={{ background: "var(--bg-base)" }}>
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="section-label">My Journey</span>
          <h2 className="section-title mt-1" style={{ color: "var(--text-primary)" }}>Education</h2>
        </div>

        <div className="flex flex-col gap-4">
          {education.map((entry, index) => {
            const isOpen = openId === entry.id;
            return (
              <div key={entry.id} className="glass-card overflow-hidden transition-all duration-300" style={{ borderRadius: "1rem" }}>
                {/* Row header */}
                <button
                  onClick={() => setOpenId(isOpen ? null : entry.id)}
                  className="w-full flex items-center justify-between p-6 text-left"
                  style={{ cursor: "pointer", background: "none", border: "none" }}
                >
                  <div className="flex items-center gap-4">
                    <span className="font-black" style={{ fontSize: "2.5rem", color: "transparent", WebkitTextStroke: "1px var(--border-glow)", lineHeight: 1 }}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-bold" style={{ color: "var(--text-primary)", fontSize: "1.1rem" }}>{entry.institution}</h3>
                      <p className="gradient-text font-semibold text-sm">{entry.degree} — {entry.field}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 flex-shrink-0">
                    <span className="hidden sm:block text-xs font-medium" style={{ color: "var(--text-muted)" }}>{entry.startDate} – {entry.endDate}</span>
                    <ChevronDown size={20} style={{ color: "var(--brand-primary)", transform: isOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.3s" }} />
                  </div>
                </button>

                {/* Expandable content */}
                <div style={{ maxHeight: isOpen ? 400 : 0, overflow: "hidden", transition: "max-height 0.4s cubic-bezier(0.4,0,0.2,1)" }}>
                  <div className="px-6 pb-6 pt-0" style={{ borderTop: "1px solid var(--border-default)", paddingTop: 20 }}>
                    <p style={{ color: "var(--text-secondary)", lineHeight: "1.75", fontSize: "0.95rem", marginBottom: 16 }}>{entry.description}</p>
                    <div className="flex flex-wrap items-center gap-4">
                      <span className="flex items-center gap-1.5 text-xs" style={{ color: "var(--text-muted)" }}><Calendar size={13} />{entry.startDate} – {entry.endDate}</span>
                      <span className="flex items-center gap-1.5 text-xs" style={{ color: "var(--text-muted)" }}><MapPin size={13} />{entry.location}</span>
                      {entry.gpa && <span className="flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: "rgba(108,99,255,0.1)", color: "var(--brand-primary)" }}><Award size={13} />GPA: {entry.gpa}</span>}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
