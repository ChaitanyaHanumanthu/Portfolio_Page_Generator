"use client";
import siteData from "@/config/siteData";

export default function ProjectsV6() {
  const { projects } = siteData;

  return (
    <section id="projects" className="section-padding bg-black min-h-screen relative overflow-hidden">
      
      {/* Background Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-20" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        
        <div className="mb-12">
          <h2 className="text-3xl font-mono uppercase font-bold text-white">System <span style={{ color: "var(--brand-primary)" }}>Modules</span></h2>
          <p className="text-xs font-mono text-white/50 mt-2">v.2.0 Bento Protocol Loaded.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[250px]">
          {projects.map((proj, i) => {
            // Logic to make items span differently for a bento feel
            let spanClass = "";
            if (i === 0) spanClass = "md:col-span-2 lg:col-span-2 lg:row-span-2";
            else if (i === 1) spanClass = "lg:col-span-1 lg:row-span-2";
            else if (i === 2) spanClass = "md:col-span-2 lg:col-span-3 lg:row-span-1";

            return (
              <div key={proj.id} className={`group relative p-8 border hover:bg-white/5 transition-colors overflow-hidden flex flex-col justify-between ${spanClass}`} style={{ borderColor: "rgba(255,255,255,0.1)", background: "rgba(15,15,20, 0.6)", borderRadius: "24px" }}>
                 
                 <div className="absolute inset-0 bg-gradient-to-br from-[var(--brand-primary)] to-transparent opacity-0 group-hover:opacity-10 transition-opacity duration-500" />
                 
                 <div>
                   <div className="flex justify-between items-start mb-4">
                     <span className="px-3 py-1 bg-white/10 rounded-full font-mono text-[10px] uppercase text-white/70">PROJ_{proj.id}</span>
                     <span className="font-mono text-xs" style={{ color: "var(--brand-secondary)" }}>{proj.year}</span>
                   </div>
                   <h3 className={`font-black uppercase mb-4 text-white ${i === 0 ? 'text-4xl lg:text-5xl' : 'text-2xl'}`}>{proj.title}</h3>
                   <p className="text-gray-400 text-sm line-clamp-3 md:line-clamp-none">{proj.description}</p>
                 </div>

                 <div className="mt-8 flex flex-wrap gap-2">
                   {proj.technologies.map(t => (
                     <span key={t} className="px-2 py-1 text-[10px] font-bold uppercase rounded border text-gray-300" style={{ borderColor: "rgba(255,255,255,0.1)", background: "black" }}>{t}</span>
                   ))}
                 </div>

                 {/* Corner hover effect */}
                 <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-[var(--brand-secondary)] to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-br-[24px]" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
