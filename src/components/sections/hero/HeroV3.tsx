"use client";

import { useState } from "react";
import { ArrowDownRight } from "lucide-react";
import siteData from "@/config/siteData";
import SocialIcon from "@/components/SocialIcon";

export default function HeroV3() {
  const { hero, socials } = siteData;
  const [hovered, setHovered] = useState(false);

  const handleCta = (href: string) => {
    if (href.startsWith("#")) document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-end overflow-hidden" style={{ background: "var(--bg-base)" }}>
      {/* Giant watermark name */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="font-black uppercase tracking-tighter" style={{
          fontSize: "clamp(8rem, 22vw, 22rem)",
          lineHeight: 0.85,
          color: "transparent",
          WebkitTextStroke: "1px rgba(108,99,255,0.12)",
          letterSpacing: "-0.04em",
        }}>
          {hero.name}
        </span>
      </div>

      {/* Subtle gradient mesh */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 80% 60% at 50% 80%, rgba(108,99,255,0.1) 0%, transparent 70%)" }} />
      <div className="noise-overlay" />

      {/* Top-left accent */}
      <div className="absolute top-10 left-10 flex flex-col gap-2">
        <span className="section-label" style={{ fontSize: "0.7rem" }}>Portfolio</span>
        <span className="section-label" style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>2024</span>
      </div>

      {/* Top-right socials */}
      <div className="absolute top-10 right-10 flex gap-3">
        {socials.slice(0, 3).map((social) => (
          <a key={social.platform} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.label}
            className="flex items-center justify-center w-9 h-9 rounded-full transition-colors duration-200"
            style={{ color: "var(--text-muted)", textDecoration: "none" }}
            onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.color = "var(--brand-primary)"}
            onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"}
          >
            <SocialIcon platform={social.platform} size={16} />
          </a>
        ))}
      </div>

      {/* Main content — bottom aligned */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-end">
          {/* Left: greeting + role pills */}
          <div className="flex flex-col gap-4">
            <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", letterSpacing: "0.12em", textTransform: "uppercase" }}>{hero.greeting}</p>
            <div className="flex flex-wrap gap-2">
              {hero.roles.map((role) => (
                <span key={role} className="skill-badge" style={{ fontSize: "0.7rem" }}>{role}</span>
              ))}
            </div>
          </div>

          {/* Center: main name */}
          <div className="text-center lg:text-left">
            <h1 className="font-extrabold leading-none" style={{ fontSize: "clamp(3rem, 8vw, 6rem)", letterSpacing: "-0.04em" }}>
              <span className="gradient-text">{hero.name}</span>
            </h1>
          </div>

          {/* Right: tagline + CTA */}
          <div className="flex flex-col gap-5 lg:items-end">
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: "1.7", maxWidth: 280, textAlign: "right" }}>{hero.tagline}</p>
            <div className="flex gap-3">
              <button
                id="hero-cta-primary"
                onClick={() => handleCta(hero.ctaPrimary.href)}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                className="flex items-center gap-2 font-bold transition-all duration-300"
                style={{ color: hovered ? "var(--brand-primary)" : "var(--text-primary)", fontSize: "0.9rem", background: "none", border: "none", cursor: "pointer", padding: 0 }}
              >
                {hero.ctaPrimary.label}
                <ArrowDownRight size={18} style={{ transform: hovered ? "translate(3px,3px)" : "translate(0,0)", transition: "transform 0.3s" }} />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal divider with stats */}
        <div className="flex items-center gap-8 mt-12 pt-8" style={{ borderTop: "1px solid var(--border-default)" }}>
          <div>
            <p className="font-black gradient-text" style={{ fontSize: "1.8rem" }}>3+</p>
            <p style={{ color: "var(--text-muted)", fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>Years Experience</p>
          </div>
          <div style={{ width: 1, height: 40, background: "var(--border-default)" }} />
          <div>
            <p className="font-black gradient-text" style={{ fontSize: "1.8rem" }}>20+</p>
            <p style={{ color: "var(--text-muted)", fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>Projects</p>
          </div>
          <div style={{ width: 1, height: 40, background: "var(--border-default)" }} />
          <div>
            <p className="font-black gradient-text" style={{ fontSize: "1.8rem" }}>10k+</p>
            <p style={{ color: "var(--text-muted)", fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>Community Reach</p>
          </div>
        </div>
      </div>
    </section>
  );
}
