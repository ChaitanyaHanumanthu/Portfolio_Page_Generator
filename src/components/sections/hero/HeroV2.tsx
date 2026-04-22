"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import siteData from "@/config/siteData";
import SocialIcon from "@/components/SocialIcon";

export default function HeroV2() {
  const { hero, socials } = siteData;
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const currentRole = hero.roles[roleIndex];
    const speed = isDeleting ? 40 : 80;
    const tick = () => {
      if (!isDeleting && displayText === currentRole) { timeoutRef.current = setTimeout(() => setIsDeleting(true), 2000); return; }
      if (isDeleting && displayText === "") { setIsDeleting(false); setRoleIndex((i) => (i + 1) % hero.roles.length); return; }
      setDisplayText((prev) => isDeleting ? prev.slice(0, -1) : currentRole.slice(0, prev.length + 1));
    };
    timeoutRef.current = setTimeout(tick, speed);
    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, [displayText, isDeleting, roleIndex, hero.roles]);

  const handleCta = (href: string) => {
    if (href.startsWith("#")) document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden" style={{ background: "var(--bg-base)" }}>
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "50%", background: "linear-gradient(135deg, rgba(108,99,255,0.06) 0%, rgba(34,211,238,0.04) 100%)", borderLeft: "1px solid var(--border-default)" }} />
        <div className="absolute pointer-events-none animate-pulse-slow" style={{ width: 700, height: 700, borderRadius: "50%", background: "radial-gradient(circle, rgba(108,99,255,0.1) 0%, transparent 65%)", top: "-200px", right: "-200px" }} />
      </div>
      <div className="noise-overlay" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left: Text */}
        <div>
          <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full" style={{ background: "rgba(108,99,255,0.12)", border: "1px solid var(--border-default)" }}>
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "var(--brand-primary)" }} />
            <span style={{ fontSize: "0.8rem", color: "var(--brand-primary)", fontWeight: 600, letterSpacing: "0.05em" }}>{hero.greeting}</span>
          </div>

          <h1 className="font-extrabold leading-none mb-4" style={{ fontSize: "clamp(2.5rem, 7vw, 5.5rem)", letterSpacing: "-0.03em", color: "var(--text-primary)" }}>
            {hero.name}
          </h1>

          <div className="flex items-center gap-3 mb-6" style={{ minHeight: "2.5rem" }}>
            <span style={{ width: 3, height: 32, background: "var(--gradient-hero)", borderRadius: 4, flexShrink: 0, display: "inline-block" }} />
            <span className="font-semibold gradient-text" style={{ fontSize: "clamp(1rem, 2.5vw, 1.4rem)" }}>{displayText}</span>
            <span className="inline-block w-0.5 h-7 animate-pulse" style={{ background: "var(--brand-primary)", borderRadius: "1px" }} />
          </div>

          <p className="mb-10 max-w-lg" style={{ color: "var(--text-muted)", fontSize: "1.05rem", lineHeight: "1.8" }}>{hero.tagline}</p>

          <div className="flex flex-wrap items-center gap-4 mb-10">
            <button id="hero-cta-primary" onClick={() => handleCta(hero.ctaPrimary.href)} className="btn-primary flex items-center gap-2">
              {hero.ctaPrimary.label} <ArrowRight size={16} />
            </button>
            <button id="hero-cta-secondary" onClick={() => handleCta(hero.ctaSecondary.href)} className="btn-outline">{hero.ctaSecondary.label}</button>
          </div>

          <div className="flex items-center gap-3">
            {socials.map((social) => (
              <a key={social.platform} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.label}
                className="flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-200"
                style={{ background: "var(--bg-card)", border: "1px solid var(--border-default)", color: "var(--text-secondary)", textDecoration: "none" }}
                onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "var(--brand-primary)"; el.style.color = "var(--brand-primary)"; el.style.transform = "translateY(-2px)"; }}
                onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "var(--border-default)"; el.style.color = "var(--text-secondary)"; el.style.transform = "translateY(0)"; }}
              >
                <SocialIcon platform={social.platform} size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Right: Abstract visual */}
        <div className="hidden lg:flex items-center justify-center relative" style={{ height: 520 }}>
          {/* Outer ring */}
          <div className="absolute rounded-full" style={{ width: 460, height: 460, border: "1px dashed var(--border-glow)", animation: "spin 30s linear infinite" }} />
          {/* Mid ring */}
          <div className="absolute rounded-full" style={{ width: 340, height: 340, border: "1px solid var(--border-default)", animation: "spin 20s linear infinite reverse" }} />
          {/* Core glow */}
          <div className="rounded-full flex items-center justify-center" style={{ width: 220, height: 220, background: "radial-gradient(circle, rgba(108,99,255,0.25) 0%, rgba(34,211,238,0.1) 60%, transparent 100%)", border: "1px solid var(--border-glow)", boxShadow: "0 0 80px rgba(108,99,255,0.3)" }}>
            <span className="gradient-text font-black" style={{ fontSize: "5rem", lineHeight: 1 }}>{hero.name.charAt(0)}</span>
          </div>

          {/* Floating orbit dots */}
          {[0, 72, 144, 216, 288].map((deg, i) => (
            <div key={i} className="absolute" style={{ width: 10, height: 10, borderRadius: "50%", background: i % 2 === 0 ? "var(--brand-primary)" : "var(--brand-secondary)", boxShadow: `0 0 12px ${i % 2 === 0 ? "rgba(108,99,255,0.8)" : "rgba(34,211,238,0.8)"}`, transform: `rotate(${deg}deg) translateX(170px)` }} />
          ))}

          {/* Role pills floating */}
          {hero.roles.slice(0, 3).map((role, i) => {
            const positions = [{ top: "5%", left: "-10%" }, { top: "40%", right: "-15%" }, { bottom: "10%", left: "-5%" }];
            return (
              <div key={i} className="absolute glass-card px-3 py-1.5 text-xs font-semibold" style={{ ...positions[i], color: "var(--brand-secondary)", fontSize: "0.75rem", whiteSpace: "nowrap" }}>
                {role}
              </div>
            );
          })}
        </div>
      </div>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </section>
  );
}
