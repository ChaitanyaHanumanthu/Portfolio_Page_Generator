import { Cpu, Terminal, Shield, Zap } from "lucide-react";
import siteData from "@/config/siteData";

export default function ExperienceV2() {
  const { experience } = siteData;

  const icons = [Cpu, Terminal, Shield, Zap];

  return (
    <section id="experience" className="section-padding overflow-hidden relative" style={{ background: "var(--bg-base)" }}>
      {/* Background Matrix/Grid Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-20" style={{ backgroundImage: "linear-gradient(var(--brand-primary) 1px, transparent 1px), linear-gradient(90deg, var(--brand-secondary) 1px, transparent 1px)", backgroundSize: "40px 40px", maskImage: "radial-gradient(ellipse at center, black 0%, transparent 80%)" }} />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" style={{ width: 300, height: 100, background: "radial-gradient(ellipse at center, var(--brand-primary) 0%, transparent 70%)", filter: "blur(40px)", opacity: 0.3 }} />
          <span className="font-extrabold uppercase tracking-[0.3em] text-xs" style={{ color: "var(--brand-secondary)" }}>Trace Route</span>
          <h2 className="text-5xl font-black mt-2" style={{ color: "var(--text-primary)", textShadow: "0 0 20px var(--brand-primary)" }}>Experience</h2>
        </div>

        <div className="relative">
          {/* Glowing central motherboard trace spine */}
          <div className="absolute left-[28px] md:left-1/2 top-4 bottom-4 w-1 md:-translate-x-1/2 rounded" style={{ background: "var(--bg-card)", border: "1px solid var(--border-default)", boxShadow: "0 0 10px var(--bg-base)" }}>
            <div className="absolute top-0 left-0 right-0 rounded animate-pulse" style={{ background: "linear-gradient(to bottom, var(--brand-secondary), var(--brand-primary))", height: "100%", opacity: 0.6, filter: "blur(2px)" }} />
          </div>

          <div className="flex flex-col gap-12 md:gap-0">
            {experience.map((entry, index) => {
              const isLeft = index % 2 === 0;
              const IconComp = icons[index % icons.length];
              
              return (
                <div key={entry.id} className={`relative flex items-center w-full ${isLeft ? "md:flex-row-reverse" : "md:flex-row"} md:even:flex-row`} style={{ minHeight: "200px" }}>
                  
                  {/* Glowing trace connection line to card */}
                  <div className={`hidden md:block absolute top-[50%] ${isLeft ? "left-1/2 w-[10%]" : "right-1/2 w-[10%]"} h-0.5 z-0`} style={{ background: "linear-gradient(90deg, var(--brand-secondary), transparent)", opacity: 0.5, ...(!isLeft && { background: "linear-gradient(-90deg, var(--brand-primary), transparent)" }) }} />

                  {/* Node (CPU Chip) */}
                  <div className="absolute left-[28px] md:left-1/2 z-20 group cursor-default" style={{ transform: "translate(-50%, -50%)", top: "50%" }}>
                    <div className="relative flex items-center justify-center bg-black transition-all duration-300 group-hover:scale-110" style={{ width: 44, height: 44, borderRadius: "8px", border: "2px solid var(--brand-primary)", boxShadow: "inset 0 0 10px var(--brand-primary), 0 0 15px var(--brand-primary)" }}>
                      <IconComp size={20} style={{ color: "var(--brand-secondary)", filter: "drop-shadow(0 0 5px var(--brand-secondary))" }} />
                    </div>
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className="hidden md:block w-[45%]" />

                  {/* Content Card (Circuit Block) */}
                  <div className="ml-[60px] md:ml-0 md:w-[45%] group relative p-[1px] overflow-hidden" style={{ borderRadius: "10px", background: "var(--border-default)" }}>
                    <div className="absolute inset-0 bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-secondary)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />
                    
                    <div className="relative h-full p-6" style={{ background: "rgba(10, 10, 15, 0.95)", backdropFilter: "blur(10px)", borderRadius: "9px" }}>
                      
                      {/* Neon Accent Corner */}
                      <div className="absolute top-0 right-0 w-8 h-8" style={{ borderTop: "2px solid var(--brand-secondary)", borderRight: "2px solid var(--brand-secondary)", borderTopRightRadius: "9px" }} />

                      <div className="mb-4">
                        <span className="font-mono text-xs mb-2 block tracking-widest" style={{ color: "var(--brand-secondary)" }}>{entry.startDate} _ {entry.endDate}</span>
                        <h3 className="font-black text-xl tracking-tight" style={{ color: "var(--text-primary)" }}>{entry.role}</h3>
                        <p className="font-mono text-sm mt-1" style={{ color: "var(--brand-primary)" }}>@{entry.company} <span className="opacity-50">[{entry.location}]</span></p>
                      </div>

                      <p className="mb-5 font-mono text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                        {`> ${entry.description}`}
                      </p>

                      <div className="flex flex-wrap gap-2 mt-4 pt-4" style={{ borderTop: "1px dashed var(--border-default)" }}>
                        {entry.technologies.slice(0, 5).map(tech => (
                          <span key={tech} className="font-mono text-[0.65rem] uppercase px-2 py-1" style={{ background: "rgba(34,211,238,0.1)", color: "var(--brand-secondary)", border: "1px solid rgba(34,211,238,0.3)", borderRadius: "3px" }}>
                            {tech}
                          </span>
                        ))}
                        {entry.technologies.length > 5 && (
                          <span className="font-mono text-[0.65rem] px-2 py-1" style={{ color: "var(--text-muted)" }}>...</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
