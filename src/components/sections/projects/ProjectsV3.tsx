"use client";
import siteData from "@/config/siteData";
import { FolderGit2, ArrowUpRight } from "lucide-react";

export default function ProjectsV3() {
  const { projects } = siteData;

  return (
    <section id="projects" className="section-padding" style={{ background: "var(--bg-base)" }}>
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="mb-20">
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter" style={{ color: "var(--text-primary)" }}>Projects <span className="opacity-30">Archive</span></h2>
          <div className="w-full h-px mt-8 bg-gradient-to-r from-[var(--brand-primary)] to-transparent opacity-50" />
        </div>

        <div className="flex flex-col gap-32">
          {projects.map((proj, i) => (
            <div key={proj.id} className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center group">
              
              {/* Image side - Alternates left/right on desktop */}
              <div className={`relative aspect-[4/3] rounded-sm overflow-hidden flex items-center justify-center border ${i % 2 !== 0 ? 'lg:order-2' : ''}`} style={{ borderColor: "var(--border-default)", background: "var(--bg-card)" }}>
                 
                 {/* Decorative Corner Brackets */}
                 <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2" style={{ borderColor: "var(--brand-primary)" }} />
                 <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2" style={{ borderColor: "var(--brand-primary)" }} />

                 <FolderGit2 size={80} className="opacity-20 group-hover:scale-125 transition-transform duration-700" style={{ color: "var(--brand-primary)" }} />
              </div>

              {/* Text Side */}
              <div className={`flex flex-col ${i % 2 !== 0 ? 'lg:order-1 lg:text-right lg:items-end' : 'text-left items-start'}`}>
                 <div className="font-mono text-xs uppercase tracking-widest mb-4 inline-block px-3 py-1 bg-white/5 border rounded" style={{ borderColor: "var(--border-default)", color: "var(--brand-secondary)" }}>
                   Phase {i + 1} // {proj.year}
                 </div>
                 
                 <h3 className="text-4xl lg:text-5xl font-black uppercase leading-tight mb-6" style={{ color: "var(--text-primary)" }}>{proj.title}</h3>
                 
                 <div className={`w-12 h-1 mb-8 ${i % 2 !== 0 ? 'ml-auto' : ''}`} style={{ background: "var(--brand-secondary)" }} />

                 <p className="text-lg leading-relaxed text-gray-400 mb-8 max-w-lg">
                   {proj.description}
                 </p>

                 <div className={`flex flex-wrap gap-2 mb-10 ${i % 2 !== 0 ? 'justify-end' : 'justify-start'}`}>
                   {proj.technologies.map(tech => (
                     <span key={tech} className="font-mono textxs px-2 py-1 text-white/50 border-b border-white/20">{tech}</span>
                   ))}
                 </div>

                 <div className="flex gap-6">
                   {proj.link && (
                     <a href={proj.link} target="_blank" rel="noreferrer" className="flex items-center gap-2 font-mono text-sm uppercase tracking-widest hover:text-[var(--brand-primary)] transition-colors group/link" style={{ color: "var(--text-primary)" }}>
                       Live Demo <ArrowUpRight size={16} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                     </a>
                   )}
                   {proj.github && (
                     <a href={proj.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 font-mono text-sm uppercase tracking-widest hover:text-[var(--brand-secondary)] transition-colors group/link" style={{ color: "var(--text-muted)" }}>
                       Repository <ArrowUpRight size={16} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                     </a>
                   )}
                 </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
