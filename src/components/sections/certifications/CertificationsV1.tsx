"use client";
import siteData from "@/config/siteData";
import { Award, Calendar } from "lucide-react";

export default function CertificationsV1() {
  const { certifications } = siteData;

  return (
    <section id="certifications" className="section-padding" style={{ background: "var(--bg-surface)" }}>
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-16 text-center">
          <span className="section-label">Validation</span>
          <h2 className="section-title mt-2" style={{ color: "var(--text-primary)" }}>Licenses & Certifications</h2>
        </div>

        <div className="flex flex-col gap-4">
          {certifications.map((cert) => (
            <div key={cert.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-6 border rounded-xl hover:bg-white/5 transition-colors group" style={{ borderColor: "var(--border-default)", background: "var(--bg-card)" }}>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 border" style={{ borderColor: "rgba(255,255,255,0.1)", background: "rgba(0,0,0,0.3)" }}>
                  <Award size={20} className="group-hover:text-[var(--brand-secondary)] transition-colors" style={{ color: "var(--brand-primary)" }} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1" style={{ color: "var(--text-primary)" }}>{cert.name}</h3>
                  <p className="text-sm font-mono" style={{ color: "var(--text-secondary)" }}>{cert.issuer}</p>
                  
                  {cert.skills && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {cert.skills.map((s) => (
                        <span key={s} className="text-[10px] px-2 py-0.5 rounded border uppercase tracking-widest" style={{ borderColor: "rgba(255,255,255,0.1)", color: "var(--text-muted)" }}>
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-4 sm:mt-0 flex items-center gap-2 px-3 py-1 bg-black/30 rounded-full border border-dashedshrink-0 shrink-0" style={{ borderColor: "var(--border-default)" }}>
                <Calendar size={14} style={{ color: "var(--brand-primary)" }} />
                <span className="text-xs font-mono font-bold text-white/70">{cert.date}</span>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
