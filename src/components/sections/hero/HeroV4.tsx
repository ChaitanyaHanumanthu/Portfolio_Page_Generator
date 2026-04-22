"use client";
import { useState, useEffect } from "react";
import siteData from "@/config/siteData";
import SocialIcon from "@/components/SocialIcon";

export default function HeroV4() {
  const { hero, socials } = siteData;
  const [glitchText, setGlitchText] = useState(hero.name);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isHovering) {
      interval = setInterval(() => {
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()";
        setGlitchText(hero.name.split("").map(c => Math.random() > 0.8 ? chars[Math.floor(Math.random() * chars.length)] : c).join(""));
      }, 50);
    } else {
      setGlitchText(hero.name);
    }
    return () => clearInterval(interval);
  }, [isHovering, hero.name]);

  const handleCta = (href: string) => {
    if (href.startsWith("#")) document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ background: "var(--bg-base)" }}>
      {/* Glitch Grid BG */}
      <div className="absolute inset-0 pointer-events-none opacity-20" style={{ backgroundImage: "linear-gradient(rgba(108,99,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.4) 1px, transparent 1px)", backgroundSize: "100px 100px", transform: "perspective(1000px) rotateX(60deg) scale(2.5)", transformOrigin: "bottom" }} />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
        
        <p className="font-mono text-sm tracking-[0.3em] uppercase mb-4" style={{ color: "var(--brand-secondary)" }}>{hero.greeting}</p>
        
        {/* Glitch Name */}
        <h1 
          className="text-6xl md:text-8xl font-black uppercase tracking-tighter cursor-crosshair transition-transform"
          style={{ color: "var(--text-primary)", textShadow: isHovering ? "4px 0 var(--brand-primary), -4px 0 var(--brand-secondary)" : "none" }}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          {glitchText}
        </h1>

        <div className="flex gap-4 mt-6">
          {hero.roles.map((role, i) => (
            <span key={i} className="font-mono text-xs uppercase px-3 py-1 border" style={{ borderColor: i % 2 === 0 ? "var(--brand-primary)" : "var(--brand-secondary)", color: i % 2 === 0 ? "var(--brand-primary)" : "var(--brand-secondary)", background: "rgba(0,0,0,0.5)" }}>
              {role}
            </span>
          ))}
        </div>

        <p className="mt-8 font-mono text-sm max-w-2xl mx-auto leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          &gt; {hero.tagline}
        </p>

        <div className="flex gap-6 mt-12">
          <button onClick={() => handleCta(hero.ctaPrimary.href)} className="font-mono text-sm uppercase px-8 py-3 font-bold relative group overflow-hidden" style={{ background: "var(--brand-primary)", color: "#fff", clipPath: "polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)" }}>
            <span className="relative z-10">{hero.ctaPrimary.label}</span>
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
          </button>
          
          <div className="flex gap-3 items-center">
            {socials.map((s) => (
              <a key={s.platform} href={s.url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center border hover:scale-110 transition-transform" style={{ borderColor: "var(--border-default)", color: "var(--text-muted)", background: "rgba(0,0,0,0.5)" }} onMouseEnter={(e) => { e.currentTarget.style.color = "var(--brand-secondary)"; e.currentTarget.style.borderColor = "var(--brand-secondary)"; }} onMouseLeave={(e) => { e.currentTarget.style.color = "var(--text-muted)"; e.currentTarget.style.borderColor = "var(--border-default)"; }}>
                <SocialIcon platform={s.platform} size={18} />
              </a>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
