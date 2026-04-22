import siteData from "@/config/siteData";

export default function ResumeV6() {
  const { hero, resume, experience, education } = siteData;

  return (
    <div className="min-h-screen py-12 px-4 flex justify-center items-center overflow-hidden relative" style={{ background: "var(--bg-base)" }}>
      
      {/* Sci-Fi HUD Overlays */}
      <div className="absolute inset-4 pointer-events-none border border-white/5" style={{ background: "linear-gradient(rgba(34,211,238,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.03) 1px, transparent 1px)", backgroundSize: "50px 50px" }}>
        <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2" style={{ borderColor: "var(--brand-secondary)" }} />
        <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2" style={{ borderColor: "var(--brand-secondary)" }} />
        <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2" style={{ borderColor: "var(--brand-secondary)" }} />
        <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2" style={{ borderColor: "var(--brand-secondary)" }} />
      </div>

      <div className="w-full max-w-5xl relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-4">
        
        {/* Main Display Pane */}
        <div className="p-8 border border-white/10 bg-black/40 backdrop-blur-md relative">
          <div className="absolute top-0 right-4 px-2 py-1 text-[8px] tracking-widest uppercase bg-white/10 text-white">Main_Display</div>
          
          <h1 className="text-4xl font-black uppercase tracking-widest mt-4" style={{ color: "var(--text-primary)", textShadow: "0 0 10px var(--brand-secondary)" }}>{hero.name}</h1>
          <p className="text-sm font-mono mt-2" style={{ color: "var(--brand-secondary)" }}>{hero.roles.join(" // ")}</p>

          <div className="mt-8">
            <p className="text-[10px] font-mono tracking-widest uppercase mb-4" style={{ color: "var(--brand-primary)" }}>[ Experience_Log ]</p>
            <div className="flex flex-col gap-4">
              {experience.slice(0, 3).map(exp => (
                <div key={exp.id} className="p-4 border-l-2 bg-gradient-to-r from-white/5 to-transparent" style={{ borderColor: "var(--brand-primary)" }}>
                  <div className="flex justify-between">
                    <p className="text-sm font-bold uppercase" style={{ color: "var(--text-primary)" }}>{exp.role}</p>
                    <p className="text-[10px] font-mono tracking-widest" style={{ color: "var(--text-muted)" }}>{exp.startDate}-{exp.endDate}</p>
                  </div>
                  <p className="text-[10px] font-mono text-white/50 mb-2">@ {exp.company}</p>
                  <p className="text-xs text-white/70">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Side Panel HUD */}
        <div className="flex flex-col gap-4">
          
          {/* Identity Block */}
          <div className="p-6 border border-white/10 bg-black/40 backdrop-blur-md flex flex-col items-center justify-center relative">
             <div className="absolute top-0 right-2 px-2 py-1 text-[8px] tracking-widest uppercase bg-white/10 text-white">ID_Tag</div>
             <div className="w-24 h-24 rounded-full border-2 border-dashed flex items-center justify-center mb-4 animate-[spin_20s_linear_infinite]" style={{ borderColor: "var(--brand-secondary)" }}>
               <div className="w-16 h-16 rounded-full flex items-center justify-center font-black text-2xl animate-[spin_10s_linear_infinite_reverse]" style={{ background: "var(--brand-secondary)", color: "black", boxShadow: "0 0 20px var(--brand-secondary)" }}>
                 {hero.name.charAt(0)}
               </div>
             </div>
             <p className="text-[10px] text-center font-mono">STATUS: ONLINE<br/>SYNC: 100%</p>
          </div>

          {/* Education Block */}
          <div className="p-6 border border-white/10 bg-black/40 backdrop-blur-md relative grow">
             <div className="absolute top-0 right-2 px-2 py-1 text-[8px] tracking-widest uppercase bg-white/10 text-white">Data_Bank</div>
             <p className="text-[10px] font-mono tracking-widest uppercase mb-4 mt-2" style={{ color: "var(--brand-primary)" }}>[ Edu_Records ]</p>
             <div className="flex flex-col gap-4">
                {education.map(edu => (
                  <div key={edu.id}>
                    <p className="text-[11px] font-bold" style={{ color: "var(--text-primary)" }}>{edu.degree}</p>
                    <p className="text-[9px] font-mono" style={{ color: "var(--brand-secondary)" }}>{edu.institution}</p>
                  </div>
                ))}
             </div>
          </div>

        </div>

      </div>
    </div>
  );
}
