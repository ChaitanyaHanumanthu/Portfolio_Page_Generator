"use client";
import React, { useState } from "react";
import siteData from "@/config/siteData";

export default function ProjectsV5() {
  const { projects } = siteData;
  const [hoveredData, setHoveredData] = useState<string | null>(null);

  return (
    <section id="projects" className="section-padding relative overflow-hidden font-mono text-sm" style={{ background: "#050505", minHeight: "100vh" }}>
      <div className="max-w-6xl mx-auto px-6 relative z-10 flex flex-col h-full justify-center mt-20">
        
        <div className="flex border-b border-white/20 pb-4 mb-4 font-bold text-white/40 uppercase tracking-widest text-[10px] md:text-xs">
          <div className="w-16">ID</div>
          <div className="flex-1">Title</div>
          <div className="hidden md:block w-1/4">Stack</div>
          <div className="w-20 text-right">Year</div>
        </div>

        <div className="flex flex-col relative">
          {projects.map((proj, i) => (
            <div 
              key={proj.id} 
              className="flex items-center border-b border-white/5 py-6 md:py-8 group cursor-crosshair transition-colors hover:bg-white/5"
              onMouseEnter={() => setHoveredData(proj.id)}
              onMouseLeave={() => setHoveredData(null)}
            >
              <div className="w-16 text-white/30 group-hover:text-[var(--brand-primary)] transition-colors">0{i + 1}</div>
              <div className="flex-1 text-2xl md:text-5xl font-black uppercase text-white/70 group-hover:text-white transition-all transform group-hover:translate-x-4">
                {proj.title}
              </div>
              <div className="hidden md:block w-1/4 text-[10px] uppercase text-white/50 space-x-2">
                {proj.technologies.slice(0, 3).map(t => <span key={t}>{t}</span>)}
              </div>
              <div className="w-20 text-right text-white/50 group-hover:text-[var(--brand-secondary)] transition-colors">{proj.year}</div>

              {/* Minimal floating details block on hover */}
              {hoveredData === proj.id && (
                <div className="absolute top-1/2 left-[60%] -translate-y-1/2 w-[300px] pointer-events-none hidden lg:block z-50">
                   <div className="p-6 bg-black/80 backdrop-blur border rounded shadow-2xl animate-in fade-in zoom-in duration-200" style={{ borderColor: "var(--brand-secondary)", boxShadow: "0 20px 50px rgba(0,0,0,1)" }}>
                     <p className="text-white mb-4 line-clamp-4">{proj.description}</p>
                     <div className="w-full h-px bg-white/20 mb-4" />
                     <p className="text-[10px] text-[var(--brand-primary)]">STATUS: ONLINE // VERIFIED</p>
                   </div>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
