"use client";
import siteData from "@/config/siteData";
import { FolderGit2 } from "lucide-react";
import { useRef } from "react";

export default function ProjectsV2() {
  const { projects } = siteData;
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => scrollRef.current?.scrollBy({ left: -400, behavior: "smooth" });
  const scrollRight = () => scrollRef.current?.scrollBy({ left: 400, behavior: "smooth" });

  return (
    <section id="projects" className="section-padding overflow-hidden relative" style={{ background: "var(--bg-surface)" }}>
      <div className="max-w-[1400px] mx-auto px-6 mb-12 flex justify-between items-end">
        <div>
           <span className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--brand-primary)" }}>[ Database Access ]</span>
           <h2 className="text-4xl md:text-5xl font-black mt-2 uppercase" style={{ color: "var(--text-primary)" }}>Core Projects</h2>
        </div>
        <div className="flex gap-4 hidden md:flex">
          <button onClick={scrollLeft} className="w-12 h-12 rounded-full border flex items-center justify-center hover:bg-white/5 transition-colors" style={{ borderColor: "var(--border-default)", color: "var(--text-primary)" }}>←</button>
          <button onClick={scrollRight} className="w-12 h-12 rounded-full border flex items-center justify-center hover:bg-white/5 transition-colors" style={{ borderColor: "var(--border-default)", color: "var(--text-primary)" }}>→</button>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex gap-8 px-6 md:px-[calc(50vw-700px)] overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-10"
      >
        {projects.map((proj, i) => (
          <div key={proj.id} className="min-w-[85vw] md:min-w-[600px] shrink-0 snap-center relative group">
            
            <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden relative border" style={{ borderColor: "var(--border-default)", background: "#0a0a0f" }}>
               {/* Huge watermark number */}
               <div className="absolute top-4 right-6 font-black text-9xl pointer-events-none opacity-[0.03]" style={{ color: "white" }}>
                 0{i + 1}
               </div>
               
               <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-60 transition-opacity duration-700">
                 <FolderGit2 size={80} style={{ color: "var(--brand-secondary)" }} />
               </div>

               {/* Gradient overlay */}
               <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent opacity-90" />
               
               {/* Hover scanline effect */}
               <div className="absolute inset-0 opacity-0 group-hover:opacity-20 pointer-events-none transition-opacity duration-500" style={{ background: "repeating-linear-gradient(0deg, transparent, transparent 2px, var(--brand-primary) 3px)" }} />
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
               <div className="flex justify-between items-end mb-4">
                 <h3 className="text-3xl font-bold font-sans" style={{ color: "white", textShadow: "0 0 20px rgba(0,0,0,0.8)" }}>{proj.title}</h3>
                 <span className="font-mono text-sm px-3 py-1 bg-black/60 rounded backdrop-blur" style={{ color: "var(--brand-primary)" }}>{proj.year}</span>
               </div>
               
               <p className="text-sm text-gray-300 max-w-lg mb-6 line-clamp-2 mix-blend-difference">{proj.description}</p>
               
               <div className="flex flex-wrap gap-2">
                 {proj.technologies.slice(0, 5).map(t => (
                   <span key={t} className="px-3 py-1 text-[10px] uppercase font-bold tracking-widest border rounded-full backdrop-blur-md transition-colors group-hover:border-[var(--brand-secondary)]" style={{ borderColor: "rgba(255,255,255,0.2)", color: "white", background: "rgba(0,0,0,0.5)" }}>{t}</span>
                 ))}
               </div>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}
