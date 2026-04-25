"use client";
import siteData from "@/config/siteData";

export default function CertificationsV3() {
  const { certifications } = siteData;

  return (
    <section id="certifications" className="section-padding overflow-hidden font-mono" style={{ background: "var(--bg-card)" }}>
      <div className="max-w-4xl mx-auto px-6">
        
        <h2 className="text-3xl font-bold uppercase mb-16 text-center" style={{ color: "var(--text-primary)", textShadow: "0 0 10px var(--brand-primary)" }}>
          <span className="text-white/30 mr-4">{"//"}</span>
          Certification Log
        </h2>

        <div className="relative border-l-2 ml-4 flex flex-col gap-12" style={{ borderColor: "var(--brand-primary)", boxShadow: "-2px 0 10px var(--brand-primary)" }}>
          {certifications.map((cert) => (
            <div key={cert.id} className="relative pl-8 md:pl-12 group">
              
              {/* Glowing Node */}
              <div className="absolute top-0 -left-[9px] w-4 h-4 bg-black border-2 rounded-full z-10 transition-colors duration-300 group-hover:bg-[var(--brand-secondary)]" style={{ borderColor: "var(--brand-primary)", boxShadow: "0 0 10px var(--brand-primary)" }} />

              <div className="p-6 md:p-8 border bg-black/40 backdrop-blur relative overflow-hidden" style={{ borderColor: "var(--border-default)", borderRadius: "0 20px 20px 20px" }}>
                
                {/* Neon highlight on top border */}
                <div className="absolute top-0 left-0 w-full h-[2px] opacity-50 group-hover:opacity-100 transition-opacity" style={{ background: "linear-gradient(90deg, var(--brand-primary), var(--brand-secondary), transparent)" }} />

                <span className="inline-block mb-3 px-3 py-1 bg-white/5 border text-xs" style={{ borderColor: "var(--border-default)", color: "var(--text-secondary)" }}>
                  DATE: {cert.date}
                </span>

                <h3 className="text-xl md:text-2xl font-bold uppercase mb-1" style={{ color: "var(--text-primary)" }}>{cert.name}</h3>
                <p className="text-sm mb-6" style={{ color: "var(--brand-primary)" }}>ISSUER: {cert.issuer}</p>

                {cert.skills && (
                  <div className="flex flex-wrap gap-3 pt-4 border-t border-white/5">
                    {cert.skills.map(s => (
                      <span key={s} className="text-[10px] text-white/50">#{s}</span>
                    ))}
                  </div>
                )}
                
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
