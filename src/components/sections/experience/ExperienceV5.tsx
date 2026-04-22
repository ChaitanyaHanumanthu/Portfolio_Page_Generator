import { Plus, Minus, GitCommit } from "lucide-react";
import siteData from "@/config/siteData";

export default function ExperienceV5() {
  const { experience } = siteData;

  return (
    <section id="experience" className="section-padding overflow-hidden font-mono" style={{ background: "var(--bg-card)" }}>
      <div className="max-w-5xl mx-auto px-6">
        
        <div className="mb-10 flex items-center justify-between border-b pb-4" style={{ borderColor: "var(--border-default)" }}>
          <div className="flex items-center gap-4">
            <GitCommit size={28} style={{ color: "var(--brand-primary)" }} />
            <div>
              <h2 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>Commit History</h2>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>main / src / experience / index.ts</p>
            </div>
          </div>
          <span className="text-xs px-2 py-1 rounded bg-black/50" style={{ color: "var(--brand-secondary)" }}>{experience.length} commits</span>
        </div>

        <div className="flex flex-col gap-12">
          {experience.map(exp => (
            <div key={exp.id} className="relative">
              
              {/* Commit header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs" style={{ background: "var(--brand-primary)", color: "black" }}>
                  {exp.company.charAt(0)}
                </div>
                <div className="flex-1 border" style={{ borderColor: "var(--border-default)", background: "var(--bg-base)", borderRadius: "6px" }}>
                  <div className="px-4 py-2 flex justify-between items-center bg-white/5 border-b" style={{ borderColor: "var(--border-default)" }}>
                    <p className="text-xs font-bold" style={{ color: "var(--text-primary)" }}>
                      feat(work): added <span style={{ color: "var(--brand-secondary)" }}>{exp.role.toLowerCase().replace(/ /g, "-")}</span> role
                    </p>
                    <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>{exp.startDate}</span>
                  </div>
                  <div className="px-4 py-2 text-xs text-white/50">
                    --company="{exp.company}" --location="{exp.location}"
                  </div>
                </div>
              </div>

              {/* Code diff block */}
              <div className="ml-11 border rounded-lg overflow-hidden" style={{ borderColor: "var(--border-default)", background: "#0d1117" }}>
                
                {/* Deletions (Challenges/Past state) - We fake this for visual diff effect */}
                <div className="flex w-full text-xs" style={{ background: "rgba(248, 81, 73, 0.1)" }}>
                  <div className="w-10 flex-shrink-0 text-center py-1 border-r select-none" style={{ borderColor: "var(--border-default)", color: "rgba(248, 81, 73, 0.5)" }}>1</div>
                  <div className="w-10 flex-shrink-0 text-center py-1 border-r select-none" style={{ borderColor: "var(--border-default)", color: "rgba(248, 81, 73, 0.5)" }}> </div>
                  <div className="w-6 flex-shrink-0 flex justify-center py-1 text-red-500"><Minus size={12} /></div>
                  <div className="py-1 px-2 text-red-300 w-full opacity-60 line-through">const status = "seeking-opportunities";</div>
                </div>

                {/* Additions (Highlights) */}
                <div className="flex flex-col w-full text-xs" style={{ background: "rgba(46, 160, 67, 0.1)" }}>
                  {exp.highlights.map((h, i) => (
                    <div key={i} className="flex w-full">
                      <div className="w-10 flex-shrink-0 text-center py-1 border-r select-none" style={{ borderColor: "var(--border-default)", color: "var(--text-muted)" }}> </div>
                      <div className="w-10 flex-shrink-0 text-center py-1 border-r select-none" style={{ borderColor: "var(--border-default)", color: "rgba(46, 160, 67, 0.8)" }}>{i + 2}</div>
                      <div className="w-6 flex-shrink-0 flex justify-center py-1 text-green-500"><Plus size={12} /></div>
                      <div className="py-1 px-2 text-green-300 w-full tracking-wide">{h}</div>
                    </div>
                  ))}
                </div>

                {/* Technologies added */}
                <div className="flex w-full text-xs border-t" style={{ borderColor: "var(--border-default)", background: "rgba(56, 139, 253, 0.1)" }}>
                  <div className="w-10 flex-shrink-0 text-center py-1 border-r select-none" style={{ borderColor: "var(--border-default)", color: "var(--text-muted)" }}> </div>
                  <div className="w-10 flex-shrink-0 text-center py-1 border-r select-none" style={{ borderColor: "var(--border-default)", color: "rgba(56, 139, 253, 0.8)" }}>{exp.highlights.length + 2}</div>
                  <div className="w-6 flex-shrink-0 flex justify-center py-1 text-blue-400"><Plus size={12} /></div>
                  <div className="py-1 px-2 min-h-[30px] flex items-center flex-wrap gap-2 text-blue-300 w-full">
                    <span className="text-white/50">export const tech = [</span>
                    {exp.technologies.slice(0, 5).map(t => `'${t}', `)}
                    <span className="text-white/50">];</span>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
