import siteData from "@/config/siteData";
import { ShieldCheck } from "lucide-react";

export default function CertificationsV5() {
  const { certifications } = siteData;

  return (
    <section id="certifications" className="section-padding bg-[#020205] relative overflow-hidden font-mono">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#050510]" />
        {/* Hacker grid */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "linear-gradient(var(--brand-primary) 1px, transparent 1px), linear-gradient(90deg, var(--brand-primary) 1px, transparent 1px)", backgroundSize: "50px 50px", transform: "perspective(500px) rotateX(60deg)", transformOrigin: "bottom" }} />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        <div className="mb-16 flex items-center gap-4">
           <ShieldCheck size={40} style={{ color: "var(--brand-secondary)" }} />
           <div>
             <h2 className="text-2xl uppercase font-black tracking-widest text-white/90">Validated Configurations</h2>
             <p className="text-xs text-[var(--brand-primary)]">System Authenticity Protocols</p>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert) => (
            <div key={cert.id} className="relative group border border-white/10 bg-black/40 p-6 backdrop-blur-md overflow-hidden" style={{ boxShadow: "0 0 20px rgba(0,0,0,0.5)" }}>
              
              {/* Scanline overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-20 pointer-events-none transition-opacity duration-300" style={{ background: "repeating-linear-gradient(to bottom, transparent, transparent 2px, var(--brand-secondary) 3px)" }} />

              <div className="absolute top-0 right-0 p-2 bg-white/5 border-l border-b border-white/10 text-[10px] text-white/30">
                {cert.date}
              </div>

              <div className="mb-8 pr-12">
                <h3 className="text-lg font-bold text-white uppercase leading-snug group-hover:text-[var(--brand-secondary)] transition-colors">{cert.name}</h3>
                <p className="text-xs text-white/50 mt-2">{cert.issuer}</p>
              </div>

              <div className="flex flex-col gap-2 border-t border-white/10 pt-4 relative">
                <div className="w-[80%] h-px bg-gradient-to-r from-[var(--brand-primary)] to-transparent absolute top-0 left-0" />
                {cert.skills?.map((s, idx) => (
                   <div key={s} className="flex items-center gap-2">
                     <span className="text-[10px] text-[var(--brand-primary)] opacity-50">[{idx.toString().padStart(2, '0')}]</span>
                     <span className="text-xs text-white/70 uppercase">{s}</span>
                   </div>
                ))}
              </div>

              {/* Glowing corner brackets */}
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 opacity-0 group-hover:opacity-100 transition-opacity" style={{ borderColor: "var(--brand-secondary)" }} />
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 opacity-0 group-hover:opacity-100 transition-opacity" style={{ borderColor: "var(--brand-secondary)" }} />

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
