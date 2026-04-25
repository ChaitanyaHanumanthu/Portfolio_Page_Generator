"use client";
import siteData from "@/config/siteData";
import { CheckCircle2 } from "lucide-react";

export default function CertificationsV2() {
  const { certifications } = siteData;

  return (
    <section id="certifications" className="section-padding bg-black relative">
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--brand-primary)] opacity-[0.03] blur-[150px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-black uppercase text-white tracking-widest">Credentials</h2>
            <div className="w-16 h-1 mt-4 bg-[var(--brand-secondary)]" />
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40 max-w-xs md:text-right">
            Verified expertise mapped across global standards.
          </p>
        </div>

        {/* Masonry-like Flex Layout */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {certifications.map((cert, i) => (
            <div key={cert.id} className="break-inside-avoid relative p-8 rounded-2xl border bg-white/5 hover:-translate-y-2 transition-transform duration-500 overflow-hidden group" style={{ borderColor: i % 3 === 0 ? "var(--brand-primary)" : "rgba(255,255,255,0.1)" }}>
              
              {/* Shine effect */}
              <div className="absolute top-0 left-[-100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 group-hover:left-[200%] transition-all duration-1000 ease-in-out" />

              <div className="flex justify-between items-start mb-6 border-b border-white/10 pb-4">
                <CheckCircle2 size={24} className="opacity-50" style={{ color: "var(--brand-secondary)" }} />
                <span className="font-mono text-xs px-2 py-1 rounded-full border border-white/20 text-white/50">{cert.date}</span>
              </div>

              <h3 className="text-2xl font-black leading-tight text-white mb-2">{cert.name}</h3>
              <p className="font-mono text-xs text-[var(--brand-primary)] uppercase tracking-widest mb-6">{cert.issuer}</p>

              {cert.skills && (
                <div className="flex flex-wrap gap-2">
                  {cert.skills.map(skill => (
                    <span key={skill} className="px-2 py-1 text-[10px] font-bold bg-black text-white/70 rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              )}
              
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
