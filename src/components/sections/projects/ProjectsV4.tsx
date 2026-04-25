"use client";
import React, { useState } from "react";
import siteData from "@/config/siteData";
import { FolderGit2, ChevronLeft, ChevronRight } from "lucide-react";

export default function ProjectsV4() {
  const { projects } = siteData;
  const [activeIndex, setActiveIndex] = useState(1);

  const prev = () => setActiveIndex(i => (i - 1 + projects.length) % projects.length);
  const next = () => setActiveIndex(i => (i + 1) % projects.length);

  return (
    <section id="projects" className="section-padding overflow-hidden relative" style={{ background: "var(--bg-card)", minHeight: "90vh" }}>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_0%,var(--bg-card)_100%)] z-10 pointer-events-none" />

      <div className="text-center mb-16 relative z-20">
        <h2 className="text-sm font-mono tracking-[0.5em] uppercase mb-4" style={{ color: "var(--brand-primary)" }}>Innovation Lab</h2>
        <h3 className="text-4xl font-black uppercase" style={{ color: "white" }}>System Schematics</h3>
      </div>

      <div className="relative h-[500px] w-full flex items-center justify-center perspective-[1500px] z-20">
        {projects.map((proj, idx) => {
          let offset = idx - activeIndex;
          if (offset < -Math.floor(projects.length / 2)) offset += projects.length;
          if (offset > Math.floor(projects.length / 2)) offset -= projects.length;

          const isActive = offset === 0;
          const isVisible = Math.abs(offset) <= 2;

          if (!isVisible && projects.length > 5) return null;

          return (
            <div 
              key={proj.id}
              className="absolute w-[300px] md:w-[450px] aspect-[4/5] md:aspect-[16/10] transition-all duration-700 cursor-pointer"
              style={{
                transform: `translateX(${offset * 40}%) scale(${1 - Math.abs(offset) * 0.2}) translateZ(${Math.abs(offset) * -100}px) rotateY(${offset * -15}deg)`,
                opacity: 1 - Math.abs(offset) * 0.3,
                zIndex: 10 - Math.abs(offset),
                filter: isActive ? "none" : "blur(4px)"
              }}
              onClick={() => setActiveIndex(idx)}
            >
              <div className="w-full h-full border-2 rounded-2xl p-6 md:p-10 flex flex-col justify-between" style={{ borderColor: isActive ? "var(--brand-secondary)" : "rgba(255,255,255,0.1)", background: isActive ? "rgba(10,10,15,0.9)" : "rgba(0,0,0,0.5)", backdropFilter: "blur(10px)", boxShadow: isActive ? "0 20px 50px rgba(0,0,0,0.8), 0 0 30px rgba(34,211,238,0.2)" : "none" }}>
                
                <div className="absolute top-4 right-4 text-white/5 font-black text-6xl uppercase truncate max-w-full z-0 select-none pointer-events-none">
                  {proj.title}
                </div>

                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-6">
                    <FolderGit2 size={30} style={{ color: isActive ? "var(--brand-primary)" : "white" }} className="opacity-50" />
                    <span className="font-mono text-xs px-2 py-1 rounded bg-white/10">{proj.year}</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4" style={{ color: "white" }}>{proj.title}</h3>
                  <p className="text-xs md:text-sm text-gray-400 line-clamp-3">{proj.description}</p>
                </div>

                <div className="relative z-10 pt-4 border-t border-white/10 mt-auto">
                  <div className="flex flex-wrap gap-2">
                    {proj.technologies.slice(0,4).map(t => <span key={t} className="text-[9px] uppercase tracking-widest text-[#22d3ee] bg-[#22d3ee]/10 px-2 py-1 rounded">{t}</span>)}
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-center gap-6 mt-12 relative z-20">
        <button onClick={prev} className="p-4 rounded-full border border-white/20 hover:bg-white/10 transition-colors text-white"><ChevronLeft /></button>
        <button onClick={next} className="p-4 rounded-full border border-white/20 hover:bg-white/10 transition-colors text-white"><ChevronRight /></button>
      </div>

    </section>
  );
}
