import siteData from "@/config/siteData";

export default function EducationV4() {
  const { education } = siteData;

  return (
    <section id="education" className="section-padding overflow-hidden relative" style={{ background: "var(--bg-surface)" }}>
      {/* Background glow lines */}
      <div className="absolute inset-0 pointer-events-none opacity-20" style={{ background: "linear-gradient(45deg, transparent 48%, var(--brand-primary) 49%, var(--brand-primary) 51%, transparent 52%)", backgroundSize: "100px 100px" }} />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="section-label">Knowledge</span>
          <h2 className="section-title mt-2" style={{ color: "var(--text-primary)" }}>Academic Trajectory</h2>
        </div>

        <div className="flex flex-wrap justify-center gap-12 perspective-[2000px]">
          {education.map((edu, i) => {
            const rotY = i % 2 === 0 ? "15deg" : "-15deg";
            return (
              <div key={edu.id} className="relative group w-full max-w-[380px]" style={{ transformStyle: "preserve-3d" }}>
                
                {/* 3D Floating Diploma Card */}
                <div className="w-full relative transition-[transform,box-shadow] duration-500 ease-out p-8" style={{ background: "linear-gradient(135deg, rgba(20,20,30,0.9), rgba(10,10,15,0.9))", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px", transform: `rotateY(${rotY}) rotateX(5deg)`, boxShadow: i % 2 === 0 ? "20px 20px 40px rgba(0,0,0,0.8)" : "-20px 20px 40px rgba(0,0,0,0.8)" }} onMouseEnter={(e) => { e.currentTarget.style.transform = "rotateY(0deg) rotateX(0deg) scale(1.05)"; e.currentTarget.style.boxShadow = "0 30px 60px rgba(0,0,0,0.9), 0 0 40px var(--brand-primary)"; }} onMouseLeave={(e) => { e.currentTarget.style.transform = `rotateY(${rotY}) rotateX(5deg)`; e.currentTarget.style.boxShadow = i % 2 === 0 ? "20px 20px 40px rgba(0,0,0,0.8)" : "-20px 20px 40px rgba(0,0,0,0.8)"; }}>
                  
                  {/* Glowing border effects */}
                  <div className="absolute inset-0 rounded-[10px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ boxSizing: "border-box", border: "2px solid var(--brand-primary)" }} />

                  {/* Inner Content (Diploma Style) */}
                  <div className="relative z-10 border border-white/5 p-6 h-full flex flex-col justify-between" style={{ background: "rgba(0,0,0,0.3)" }}>
                     
                     <div className="text-center border-b pb-4 mb-6" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
                       <p className="font-mono text-[9px] uppercase tracking-[0.3em]" style={{ color: "var(--brand-secondary)" }}>Certificate of Completion</p>
                       <h3 className="text-2xl mt-3 font-serif italic" style={{ color: "var(--text-primary)" }}>{edu.degree}</h3>
                     </div>

                     <div className="text-center grow flex flex-col justify-center">
                       <p className="font-bold uppercase tracking-widest text-sm mb-2" style={{ color: "var(--text-secondary)" }}>{edu.institution}</p>
                       <p className="text-sm italic text-white/50">{edu.field}</p>
                     </div>

                     <div className="flex justify-between items-end mt-8 pt-4 border-t" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
                        <div className="text-left">
                          <p className="text-[10px] uppercase text-white/40">Duration</p>
                          <p className="font-mono text-xs">{edu.startDate} - {edu.endDate}</p>
                        </div>
                        {edu.gpa && (
                          <div className="text-right">
                            <p className="text-[10px] uppercase text-white/40">GPA / Score</p>
                            <p className="font-mono text-xs font-bold" style={{ color: "var(--brand-primary)" }}>{edu.gpa}</p>
                          </div>
                        )}
                     </div>

                     {/* Seal / Emblem fake graphic */}
                     <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full border border-dashed flex items-center justify-center opacity-20" style={{ borderColor: "var(--brand-primary)" }}>
                       <div className="w-8 h-8 rounded-full border border-solid" style={{ borderColor: "var(--brand-secondary)" }} />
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
