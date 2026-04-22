import siteData from "@/config/siteData";

export default function ResumeV3() {
  const { hero, resume, experience, education, skills } = siteData;

  return (
    <div className="min-h-screen py-12 px-4 flex justify-center" style={{ background: "var(--bg-base)" }}>
      <div className="w-full max-w-5xl">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-min">
          
          {/* Header Tile */}
          <div className="md:col-span-3 glass-card p-8 flex flex-col justify-center relative overflow-hidden" style={{ borderRadius: "20px", minHeight: 200 }}>
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-secondary)] opacity-10 pointer-events-none" />
            <h1 className="text-4xl md:text-5xl font-black mb-2" style={{ color: "var(--text-primary)" }}>{hero.name}</h1>
            <p className="text-xl font-semibold" style={{ color: "var(--brand-secondary)" }}>{hero.roles[0]}</p>
            <p className="text-sm mt-4 max-w-2xl" style={{ color: "var(--text-secondary)", lineHeight: 1.6 }}>{resume.summary}</p>
          </div>

          {/* Left Column (Skills) */}
          <div className="md:col-span-1 flex flex-col gap-6">
            <div className="glass-card p-8 h-full" style={{ borderRadius: "20px" }}>
              <h2 className="text-lg font-black uppercase mb-6" style={{ color: "var(--brand-primary)" }}>Skills Core</h2>
              <div className="flex flex-col gap-6">
                {skills.map(cat => (
                  <div key={cat.category}>
                    <p className="text-xs font-bold uppercase mb-2" style={{ color: "var(--text-muted)" }}>{cat.category}</p>
                    <div className="flex flex-wrap gap-2">
                      {cat.skills.map(s => (
                        <span key={s} className="px-3 py-1 text-xs font-semibold rounded-full" style={{ background: "rgba(34,211,238,0.1)", border: "1px solid rgba(34,211,238,0.2)", color: "var(--text-primary)" }}>{s}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (Exp / Edu) */}
          <div className="md:col-span-2 flex flex-col gap-6">
            
            <div className="glass-card p-8" style={{ borderRadius: "20px" }}>
              <h2 className="text-lg font-black uppercase mb-6" style={{ color: "var(--brand-primary)" }}>Experience</h2>
              <div className="flex flex-col gap-8">
                {experience.map(exp => (
                  <div key={exp.id} className="relative pl-6 border-l border-dashed" style={{ borderColor: "var(--border-default)" }}>
                    <div className="absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full" style={{ background: "var(--brand-secondary)", boxShadow: "0 0 10px var(--brand-secondary)" }} />
                    <div className="flex flex-wrap justify-between items-start mb-2 gap-2">
                      <div>
                        <h3 className="font-bold text-lg" style={{ color: "var(--text-primary)" }}>{exp.role}</h3>
                        <p className="text-sm font-semibold" style={{ color: "var(--brand-primary)" }}>{exp.company}</p>
                      </div>
                      <p className="text-xs px-2 py-1 rounded font-bold" style={{ background: "var(--bg-base)", color: "var(--text-muted)" }}>{exp.startDate} - {exp.endDate}</p>
                    </div>
                    <ul className="text-sm flex flex-col gap-1 list-disc pl-4" style={{ color: "var(--text-secondary)", lineHeight: 1.6 }}>
                      {exp.highlights.slice(0, 3).map((h, i) => <li key={i}>{h}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-8" style={{ borderRadius: "20px" }}>
              <h2 className="text-lg font-black uppercase mb-6" style={{ color: "var(--brand-primary)" }}>Education</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {education.map(edu => (
                  <div key={edu.id} className="p-4 rounded-xl" style={{ background: "var(--bg-base)" }}>
                    <p className="font-bold text-sm mb-1" style={{ color: "var(--brand-secondary)" }}>{edu.degree}</p>
                    <p className="text-xs font-semibold mb-2" style={{ color: "var(--text-primary)" }}>{edu.institution}</p>
                    <p className="text-[10px]" style={{ color: "var(--text-muted)" }}>{edu.startDate} - {edu.endDate}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
