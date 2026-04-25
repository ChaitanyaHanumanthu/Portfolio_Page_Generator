"use client";
import siteData from "@/config/siteData";

export default function SkillsV6() {
  const { skills } = siteData;

  // Flatten skills down to a long array
  const allSkills = skills.flatMap(cat => 
    cat.skills.map(skill => ({
       category: cat.category,
       skill: skill
    }))
  );

  return (
    <section id="skills" className="section-padding bg-black relative overflow-hidden font-mono min-h-screen border-t" style={{ borderColor: "var(--border-default)" }}>
      
      {/* Matrix Background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/cubes.png')" }} />
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black pointer-events-none z-10" />

      <div className="max-w-[1400px] mx-auto px-6 relative z-20">
        
        {/* Header HUD */}
        <div className="flex flex-col md:flex-row justify-between md:items-end mb-16 gap-6 border-b pb-8" style={{ borderColor: "var(--border-default)" }}>
           <div>
             <div className="flex items-center gap-2 mb-4">
               <div className="w-2 h-2 rounded-full bg-[var(--brand-secondary)] animate-pulse" />
               <span className="text-[10px] uppercase tracking-widest text-[var(--brand-secondary)]">Live Data Feed</span>
             </div>
             <h2 className="text-4xl md:text-5xl font-black uppercase text-white tracking-widest">Global Protocol Stack</h2>
           </div>
           
           <div className="flex gap-4">
             {skills.map((s, i) => (
                <div key={s.id} className="text-[10px] uppercase text-white/40 flex flex-col items-end">
                  <span>Module 0{i+1}:<span className="text-white ml-2">{s.category}</span></span>
                </div>
             ))}
           </div>
        </div>

        {/* Data Stream Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-0">
          {allSkills.map((item, index) => (
            <div 
              key={`${item.skill}-${index}`} 
              className="relative group p-6 border flex flex-col justify-end aspect-square cursor-crosshair transition-colors duration-300 hover:bg-white/5"
              style={{ borderColor: "rgba(255,255,255,0.05)" }}
            >
              {/* Corner target marks */}
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l opacity-0 group-hover:opacity-100 transition-opacity" style={{ borderColor: "var(--brand-primary)" }} />
              <div className="absolute top-0 right-0 w-2 h-2 border-t border-r opacity-0 group-hover:opacity-100 transition-opacity" style={{ borderColor: "var(--brand-primary)" }} />
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l opacity-0 group-hover:opacity-100 transition-opacity" style={{ borderColor: "var(--brand-primary)" }} />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r opacity-0 group-hover:opacity-100 transition-opacity" style={{ borderColor: "var(--brand-primary)" }} />

              <div className="absolute inset-0 bg-gradient-to-t from-[var(--brand-secondary)] to-transparent opacity-0 group-hover:opacity-[0.05] transition-opacity duration-300" />
              
              <div className="absolute top-4 right-4 text-[9px] uppercase tracking-widest text-white/20 select-none group-hover:text-white/40 transition-colors">
                ID_{index.toString().padStart(3, '0')}
              </div>

              <div>
                <p className="text-[9px] uppercase tracking-widest mb-1 opacity-0 group-hover:opacity-100 text-[var(--brand-primary)] transition-all duration-300 -translate-y-2 group-hover:translate-y-0">
                  {item.category}
                </p>
                <h3 className="text-sm md:text-base font-bold text-white/70 group-hover:text-white transition-colors">
                  {item.skill}
                </h3>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
