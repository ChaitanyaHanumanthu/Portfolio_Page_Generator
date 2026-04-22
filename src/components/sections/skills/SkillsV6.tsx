"use client";
import React, { useEffect, useRef } from "react";
import siteData from "@/config/siteData";

export default function SkillsV6() {
  const { skills } = siteData;
  const flatSkills = skills.flatMap(cat => cat.skills.map(s => ({ skill: s, category: cat.category })));
  const containerRef = useRef<HTMLDivElement>(null);

  // Very simple floating logic using CSS animations via inline styles generated on render
  return (
    <section id="skills" className="section-padding overflow-hidden relative min-h-screen flex items-center" style={{ background: "var(--bg-base)" }}>
      {/* Dark fade gradient over background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full px-6 relative z-10 text-center mb-auto">
        <h2 className="text-5xl font-black uppercase text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20">Skill Particles</h2>
        <p className="font-mono text-sm mt-4 text-white/50 uppercase tracking-widest border-b border-white/10 pb-4 inline-block">Hover to inspect node</p>
      </div>

      <div ref={containerRef} className="absolute inset-0 top-[20%] overflow-hidden pointer-events-none p-10">
        {flatSkills.map((item, i) => {
          // generate random positions
          const size = Math.random() * 40 + 60; // 60px to 100px
          const left = Math.random() * 90; // 0 to 90%
          const top = Math.random() * 80; // 0 to 80%
          const animationDuration = Math.random() * 10 + 10;
          const animationDelay = Math.random() * -20;
          
          return (
            <div 
              key={i} 
              className="absolute flex items-center justify-center font-bold text-xs text-center p-2 rounded-full backdrop-blur-sm transition-transform hover:scale-125 hover:z-50 cursor-pointer pointer-events-auto border group"
              style={{
                width: size,
                height: size,
                left: `${left}%`,
                top: `${top}%`,
                background: "rgba(255,255,255,0.05)",
                borderColor: "rgba(255,255,255,0.1)",
                animation: `float ${animationDuration}s ease-in-out ${animationDelay}s infinite alternate`
              }}
              onMouseEnter={(e) => {
                 e.currentTarget.style.borderColor = "var(--brand-primary)";
                 e.currentTarget.style.boxShadow = "0 0 20px var(--brand-primary)";
                 e.currentTarget.style.background = "rgba(108,99,255,0.2)";
              }}
              onMouseLeave={(e) => {
                 e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                 e.currentTarget.style.boxShadow = "none";
                 e.currentTarget.style.background = "rgba(255,255,255,0.05)";
              }}
            >
              <span className="text-white/80 group-hover:text-white truncate w-full px-1">{item.skill}</span>
            </div>
          );
        })}
      </div>

      <style>{`@keyframes float { 0% { transform: translateY(0px) translateX(0px); } 100% { transform: translateY(-50px) translateX(20px); } }`}</style>
    </section>
  );
}
