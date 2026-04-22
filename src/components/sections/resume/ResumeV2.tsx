import siteData from "@/config/siteData";

export default function ResumeV2() {
  const { hero, resume, experience, education, skills, contact } = siteData;

  return (
    <div className="min-h-screen py-12 px-4 flex justify-center font-mono" style={{ background: "var(--bg-base)" }}>
      <div className="w-full max-w-5xl overflow-hidden p-6" style={{ background: "#0a0a0d", border: "1px solid var(--brand-secondary)", borderRadius: "8px", boxShadow: "0 0 20px rgba(34,211,238,0.15)" }}>
        
        {/* Terminal Header */}
        <div className="mb-8" style={{ borderBottom: "1px dashed var(--brand-secondary)", paddingBottom: "1rem" }}>
          <p style={{ color: "var(--brand-primary)", fontSize: "0.85rem", marginBottom: "10px" }}>root@portfolio:~# cat resume.txt</p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold uppercase" style={{ color: "var(--brand-secondary)" }}>{hero.name}</h1>
              <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>{hero.roles[0]}</p>
            </div>
            <div className="text-xs" style={{ color: "var(--brand-primary)" }}>
              <p>EMAIL: {contact.email}</p>
              <p>LOC: {contact.location}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8">
          
          {/* Sidebar */}
          <div className="flex flex-col gap-8">
            <div>
              <p className="uppercase text-xs font-bold mb-3" style={{ color: "var(--brand-primary)", borderBottom: "1px solid var(--brand-primary)", paddingBottom: "4px" }}>&gt; SUMMARY</p>
              <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>{resume.summary}</p>
            </div>

            <div>
              <p className="uppercase text-xs font-bold mb-3" style={{ color: "var(--brand-primary)", borderBottom: "1px solid var(--brand-primary)", paddingBottom: "4px" }}>&gt; SKILLS_MATRIX</p>
              {skills.map(cat => (
                <div key={cat.category} className="mb-4">
                  <p className="text-[10px] text-white/50 mb-1">[{cat.category}]</p>
                  <p className="text-xs leading-5" style={{ color: "var(--brand-secondary)" }}>{cat.skills.join(" || ")}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="flex flex-col gap-8">
            
            {/* Experience */}
            <div>
              <p className="uppercase text-xs font-bold mb-4" style={{ color: "var(--brand-primary)", borderBottom: "1px solid var(--brand-primary)", paddingBottom: "4px", width: "100%" }}>&gt; EXEC_EXPERIENCE</p>
              <div className="flex flex-col gap-6">
                {experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="mb-2">
                      <p className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>{exp.role} @ <span style={{ color: "var(--brand-secondary)" }}>{exp.company}</span></p>
                      <p className="text-[10px] mt-1" style={{ color: "var(--text-muted)" }}>[ {exp.startDate} -- {exp.endDate} ]</p>
                    </div>
                    <ul className="text-xs flex flex-col gap-1.5" style={{ color: "var(--text-secondary)" }}>
                      {exp.highlights.map((h, i) => <li key={i}>$ {h}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <p className="uppercase text-xs font-bold mb-4" style={{ color: "var(--brand-primary)", borderBottom: "1px solid var(--brand-primary)", paddingBottom: "4px", width: "100%" }}>&gt; SYS_EDUCATION</p>
              <div className="flex flex-col gap-4">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <p className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>{edu.degree}</p>
                    <p className="text-xs mt-1" style={{ color: "var(--brand-secondary)" }}>{edu.institution}</p>
                    <p className="text-[10px] mt-1" style={{ color: "var(--text-muted)" }}>{edu.startDate} -- {edu.endDate}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Blinking cursor */}
        <div className="mt-8 text-xs font-bold animate-pulse" style={{ color: "var(--brand-primary)" }}>_</div>
      </div>
    </div>
  );
}
