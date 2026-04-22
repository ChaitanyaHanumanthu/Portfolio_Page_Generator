import siteData from "@/config/siteData";

export default function SkillsV5() {
  const { skills } = siteData;

  return (
    <section id="skills" className="section-padding overflow-hidden relative" style={{ background: "var(--bg-card)" }}>
      <div className="max-w-5xl mx-auto px-6 font-mono">
        
        {/* Terminal Header */}
        <div className="border border-b-0 rounded-t-lg bg-[#0d1117] p-3 flex gap-2 items-center" style={{ borderColor: "var(--border-default)" }}>
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <p className="text-xs text-white/50 text-center flex-1 pr-10">~/skills/matrix.sh</p>
        </div>

        {/* Terminal Body */}
        <div className="border rounded-b-lg p-6 md:p-10 bg-[#0d1117] text-sm" style={{ borderColor: "var(--border-default)" }}>
          <p className="text-white/50 mb-6">$ ./load_skills.sh --all</p>

          <div className="flex flex-col gap-8">
            {skills.map((cat, i) => (
              <div key={cat.id}>
                <p className="text-xs uppercase mb-2 font-bold" style={{ color: "var(--brand-primary)" }}>{`> ${cat.category} [${cat.skills.length}]`}</p>
                <div className="pl-4 border-l border-white/10 flex flex-col gap-1">
                  {cat.skills.map((s, idx) => (
                    <div key={s} className="flex items-center gap-4 group">
                      <span className="text-white/30 text-xs w-6 text-right">{(idx+1).toString().padStart(2, "0")}</span>
                      <span className="text-[var(--brand-secondary)] group-hover:text-white transition-colors cursor-crosshair">{s}</span>
                      {/* Fake loading bar */}
                      <div className="hidden sm:flex grow items-center gap-1 opacity-20 group-hover:opacity-100 transition-opacity">
                        <div className="h-[2px] bg-white/20 grow" />
                        <span className="text-[10px] text-white/50">OK</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="text-white/50 mt-8 mb-2">$ system_status checking...</p>
          <p className="text-green-400">All skills verified and ready for deployment.</p>
          <div className="mt-4 flex items-center">
            <span className="text-white/50 mr-2">$</span>
            <span className="w-2 h-4 bg-white/50 animate-pulse" />
          </div>
        </div>

      </div>
    </section>
  );
}
