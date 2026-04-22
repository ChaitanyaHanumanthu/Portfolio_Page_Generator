import siteData from "@/config/siteData";

export default function EducationV6() {
  const { education } = siteData;

  return (
    <section id="education" className="section-padding overflow-hidden relative" style={{ background: "var(--bg-base)" }}>
      <div className="max-w-6xl flex justify-center mx-auto px-6 relative z-10">
        
        <div className="w-full max-w-4xl relative p-[2px] bg-gradient-to-b from-[var(--brand-primary)] to-[var(--brand-secondary)]" style={{ clipPath: "polygon(0 20px, 20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%)" }}>
          
          <div className="w-full h-full bg-[#0a0a0f] p-8 md:p-12 relative" style={{ clipPath: "polygon(0 20px, 20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%)" }}>
            
            {/* Minimal HUD Header */}
            <div className="flex justify-between items-center border-b border-white/10 pb-4 mb-8">
               <div className="flex items-center gap-4">
                 <div className="w-8 h-8 rounded border flex flex-col justify-center items-center gap-1" style={{ borderColor: "var(--brand-primary)" }}>
                   <div className="w-4 h-0.5 bg-white/50" />
                   <div className="w-2 h-0.5 bg-white/50" />
                 </div>
                 <h2 className="font-mono text-xl uppercase tracking-[0.2em]" style={{ color: "var(--text-primary)" }}>Data_Bank // <span style={{ color: "var(--brand-primary)" }}>Edu</span></h2>
               </div>
               <div className="text-[10px] font-mono tracking-widest text-white/30 hidden md:block">
                 Records: {education.length} // Status: Verified
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {education.map((edu, i) => (
                <div key={edu.id} className="relative p-6 border border-white/5 bg-white/5 group hover:bg-white/10 transition-colors">
                  
                  {/* Angled cutouts in CSS */}
                  <div className="absolute top-0 right-0 w-8 h-8 pointer-events-none" style={{ background: "#0a0a0f", clipPath: "polygon(100% 0, 0 0, 100% 100%)" }} />
                  <div className="absolute bottom-0 left-0 w-8 h-8 pointer-events-none" style={{ background: "#0a0a0f", clipPath: "polygon(0 100%, 100% 100%, 0 0)" }} />

                  <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2" style={{ borderColor: "var(--brand-secondary)" }} />

                  <p className="font-mono text-[10px] tracking-widest text-white/40 mb-4 uppercase">Record 0{i + 1}</p>
                  
                  <h3 className="text-xl font-black uppercase text-white mb-1 group-hover:text-[var(--brand-secondary)] transition-colors">{edu.degree}</h3>
                  <p className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--brand-primary)" }}>{edu.institution}</p>
                  
                  <div className="mt-8 flex justify-between items-end">
                    <p className="text-xs text-white/50">{edu.field}</p>
                    <div className="text-right">
                      <p className="font-mono text-[10px] text-white/30 uppercase">Timestamp</p>
                      <p className="font-mono text-xs text-white/70">{edu.startDate}-{edu.endDate}</p>
                    </div>
                  </div>

                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
