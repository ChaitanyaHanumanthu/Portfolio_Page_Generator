import siteData from "@/config/siteData";

export default function EducationV5() {
  const { education } = siteData;

  return (
    <section id="education" className="section-padding overflow-hidden relative min-h-screen flex items-center" style={{ background: "#0a0a0c" }}>
      
      {/* Brick wall texture placeholder (subtle noise) */}
      <div className="absolute inset-0 pointer-events-none opacity-20" style={{ background: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')" }} />

      <div className="max-w-4xl mx-auto w-full px-6 relative z-10 flex flex-col items-center">
        
        {/* Neon Sign title */}
        <h2 className="text-4xl md:text-7xl font-sans font-black italic tracking-tighter mb-20 text-center" style={{ color: "transparent", WebkitTextStroke: "2px var(--brand-secondary)", textShadow: "0 0 10px var(--brand-secondary), 0 0 20px var(--brand-secondary), 0 0 40px var(--brand-secondary)" }}>
          EDUCATION
        </h2>

        <div className="flex flex-col gap-12 w-full">
          {education.map((edu, i) => (
            <div key={edu.id} className="relative group p-8 md:p-12 border-2 rounded-3xl backdrop-blur-sm transition-all duration-300" style={{ borderColor: i % 2 === 0 ? "var(--brand-primary)" : "var(--brand-secondary)", background: "rgba(0,0,0,0.5)", boxShadow: `inset 0 0 20px ${i % 2 === 0 ? "var(--brand-primary)" : "var(--brand-secondary)"}33` }} onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `inset 0 0 20px ${i % 2 === 0 ? "var(--brand-primary)" : "var(--brand-secondary)"}33, 0 0 30px ${i % 2 === 0 ? "var(--brand-primary)" : "var(--brand-secondary)"}66`; }}>
              
              <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 relative z-10">
                <div className="flex-1">
                  <h3 className="text-2xl md:text-4xl font-bold uppercase" style={{ color: "white", textShadow: `0 0 10px ${i % 2 === 0 ? "var(--brand-primary)" : "var(--brand-secondary)"}` }}>{edu.degree}</h3>
                  <p className="font-mono text-sm uppercase tracking-widest mt-2" style={{ color: i % 2 === 0 ? "var(--brand-primary)" : "var(--brand-secondary)" }}>{edu.institution}</p>
                </div>
                
                <div className="text-left md:text-right shrink-0">
                  <div className="inline-block px-4 py-2 rounded-full font-mono text-xs font-bold border" style={{ borderColor: "white", color: "white", background: i % 2 === 0 ? "var(--brand-primary)" : "var(--brand-secondary)", boxShadow: `0 0 15px ${i % 2 === 0 ? "var(--brand-primary)" : "var(--brand-secondary)"}` }}>
                    {edu.startDate} — {edu.endDate}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-4 items-center relative z-10">
                 <p className="text-gray-400 italic text-sm">{edu.field}</p>
                 {edu.gpa && (
                   <p className="text-xs px-2 py-1 rounded bg-white/10" style={{ color: i % 2 === 0 ? "var(--brand-primary)" : "var(--brand-secondary)" }}>GPA: {edu.gpa}</p>
                 )}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
