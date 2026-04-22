"use client";
import siteData from "@/config/siteData";

export default function ResumeV5() {
  const { hero, resume, experience, education, skills, contact } = siteData;

  const handleScrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex justify-center py-12 px-4" style={{ background: "var(--bg-base)" }}>
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-[300px_1fr] gap-6">
        
        {/* Fixed-style Sidebar */}
        <div className="md:sticky top-6 h-fit glass-card p-6" style={{ borderRadius: "16px" }}>
          <div className="w-20 h-20 rounded-full flex items-center justify-center font-black text-2xl mb-4" style={{ background: "var(--gradient-hero)", color: "#fff" }}>
            {hero.name.charAt(0)}
          </div>
          <h1 className="text-2xl font-black mb-1" style={{ color: "var(--text-primary)" }}>{hero.name}</h1>
          <p className="text-sm font-semibold mb-6" style={{ color: "var(--brand-secondary)" }}>{hero.roles[0]}</p>

          <p className="text-xs mb-8" style={{ color: "var(--text-secondary)" }}>{resume.summary}</p>

          <div className="flex flex-col gap-3 text-xs mb-8" style={{ color: "var(--text-primary)" }}>
            <p><span style={{ color: "var(--text-muted)" }}>EMAIL</span><br/>{contact.email}</p>
            <p><span style={{ color: "var(--text-muted)" }}>LOCATION</span><br/>{contact.location}</p>
          </div>

          <div className="flex flex-col gap-2">
            <button onClick={() => handleScrollTo("rv5-exp")} className="text-left text-xs font-bold uppercase py-2 px-3 rounded bg-black/20 hover:bg-black/50" style={{ color: "var(--brand-primary)" }}>Experience</button>
            <button onClick={() => handleScrollTo("rv5-edu")} className="text-left text-xs font-bold uppercase py-2 px-3 rounded bg-black/20 hover:bg-black/50" style={{ color: "var(--brand-primary)" }}>Education</button>
            <button onClick={() => handleScrollTo("rv5-skill")} className="text-left text-xs font-bold uppercase py-2 px-3 rounded bg-black/20 hover:bg-black/50" style={{ color: "var(--brand-primary)" }}>Skills Matrix</button>
          </div>
        </div>

        {/* Scrollable Main Area */}
        <div className="flex flex-col gap-6">
          
          <div id="rv5-exp" className="glass-card p-8" style={{ borderRadius: "16px" }}>
            <h2 className="text-xl font-bold mb-6 border-b pb-2" style={{ color: "var(--text-primary)", borderColor: "var(--border-default)" }}>Experience</h2>
            <div className="flex flex-col gap-8">
              {experience.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-lg" style={{ color: "var(--brand-secondary)" }}>{exp.role}</h3>
                      <p className="text-sm" style={{ color: "var(--text-primary)" }}>{exp.company}</p>
                    </div>
                    <span className="text-xs font-bold px-2 py-1 bg-black/30 rounded" style={{ color: "var(--text-muted)" }}>{exp.startDate} - {exp.endDate}</span>
                  </div>
                  <ul className="text-sm list-disc pl-4 flex flex-col gap-1 mt-3" style={{ color: "var(--text-secondary)" }}>
                    {exp.highlights.map((h, i) => <li key={i}>{h}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div id="rv5-edu" className="glass-card p-8" style={{ borderRadius: "16px" }}>
            <h2 className="text-xl font-bold mb-6 border-b pb-2" style={{ color: "var(--text-primary)", borderColor: "var(--border-default)" }}>Education</h2>
            <div className="flex flex-col gap-6">
              {education.map(edu => (
                <div key={edu.id}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-lg" style={{ color: "var(--brand-primary)" }}>{edu.degree}</h3>
                      <p className="text-sm" style={{ color: "var(--text-primary)" }}>{edu.institution}</p>
                    </div>
                    <span className="text-xs font-bold px-2 py-1 bg-black/30 rounded" style={{ color: "var(--text-muted)" }}>{edu.startDate} - {edu.endDate}</span>
                  </div>
                  <p className="text-sm mt-2" style={{ color: "var(--text-secondary)" }}>{edu.field}</p>
                </div>
              ))}
            </div>
          </div>

          <div id="rv5-skill" className="glass-card p-8" style={{ borderRadius: "16px" }}>
            <h2 className="text-xl font-bold mb-6 border-b pb-2" style={{ color: "var(--text-primary)", borderColor: "var(--border-default)" }}>Skills Matrix</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {skills.map(cat => (
                <div key={cat.category}>
                  <h3 className="text-xs font-bold uppercase mb-3" style={{ color: "var(--text-muted)" }}>{cat.category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map(s => <span key={s} className="px-2 py-1 text-xs font-semibold bg-black/40 border rounded" style={{ borderColor: "var(--border-default)", color: "var(--brand-secondary)" }}>{s}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
