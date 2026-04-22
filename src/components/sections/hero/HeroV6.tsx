"use client";
import { useState, useEffect } from "react";
import siteData from "@/config/siteData";

export default function HeroV6() {
  const { hero } = siteData;
  const lines = [
    `Initializing system...`,
    `Loading profile data for [ ${hero.name} ]...`,
    `> Roles detected: ${hero.roles.join(", ")}`,
    `> Status: ONLINE & READY`,
    `> Tagline: ${hero.tagline}`,
    ` `,
    `Awaiting command...`
  ];

  const [visibleLines, setVisibleLines] = useState<string[]>([]);
  
  useEffect(() => {
    let currentLine = 0;
    const interval = setInterval(() => {
      setVisibleLines(prev => [...prev, lines[currentLine]]);
      currentLine++;
      if (currentLine >= lines.length) clearInterval(interval);
    }, 600);
    return () => clearInterval(interval);
  }, []); // eslint-disable-line

  const handleCta = (href: string) => {
    if (href.startsWith("#")) document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center p-6" style={{ background: "var(--bg-base)" }}>
      {/* Scanline overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-20" style={{ background: "repeating-linear-gradient(to bottom, transparent, transparent 2px, black 3px)" }} />
      
      <div className="w-full max-w-4xl p-8 border" style={{ borderColor: "var(--brand-primary)", background: "rgba(0,0,0,0.8)", boxShadow: "0 0 20px rgba(108,99,255,0.2)", borderRadius: "8px" }}>
        
        {/* Terminal Header */}
        <div className="flex gap-2 mb-6 border-b pb-4" style={{ borderColor: "var(--border-default)" }}>
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="ml-4 font-mono text-xs text-white/50">root@sys:~</span>
        </div>

        {/* Terminal Body */}
        <div className="font-mono text-sm md:text-base flex flex-col gap-3 min-h-[300px]" style={{ color: "var(--brand-secondary)", textShadow: "0 0 5px var(--brand-secondary)" }}>
          {visibleLines.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
          {visibleLines.length === lines.length && (
             <div className="mt-8 flex flex-wrap gap-4 items-center">
               <span className="text-white/50">Execute program:</span>
               <button onClick={() => handleCta(hero.ctaPrimary.href)} className="px-4 py-1 border hover:bg-white hover:text-black transition-colors" style={{ borderColor: "var(--brand-primary)", color: "var(--brand-primary)" }}>
                 ./{hero.ctaPrimary.label.replace(" ", "_").toLowerCase()}.sh
               </button>
               <button onClick={() => handleCta(hero.ctaSecondary.href)} className="px-4 py-1 border hover:bg-white hover:text-black transition-colors" style={{ borderColor: "var(--text-muted)", color: "var(--text-muted)" }}>
                 ./{hero.ctaSecondary.label.replace(" ", "_").toLowerCase()}.sh
               </button>
               <span className="animate-pulse font-bold ml-2">_</span>
             </div>
          )}
        </div>
        
      </div>
    </section>
  );
}
