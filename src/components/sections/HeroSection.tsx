"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import siteData from "@/config/siteData";
import SocialIcon from "@/components/SocialIcon";


export default function HeroSection() {
  const { hero, socials } = siteData;
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Typewriter effect
  useEffect(() => {
    const currentRole = hero.roles[roleIndex];
    const speed = isDeleting ? 40 : 80;
    const pauseOnComplete = 2000;

    const tick = () => {
      if (!isDeleting && displayText === currentRole) {
        timeoutRef.current = setTimeout(() => setIsDeleting(true), pauseOnComplete);
        return;
      }
      if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setRoleIndex((i) => (i + 1) % hero.roles.length);
        return;
      }
      setDisplayText((prev) =>
        isDeleting ? prev.slice(0, -1) : currentRole.slice(0, prev.length + 1)
      );
    };

    timeoutRef.current = setTimeout(tick, speed);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [displayText, isDeleting, roleIndex, hero.roles]);

  const handleCta = (href: string) => {
    if (href.startsWith("#")) {
      document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "var(--bg-base)" }}
    >
      {/* Ambient glow blobs */}
      <div
        className="absolute pointer-events-none animate-pulse-slow"
        style={{
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(108,99,255,0.18) 0%, transparent 70%)",
          top: "-150px",
          left: "-150px",
        }}
      />
      <div
        className="absolute pointer-events-none animate-pulse-slow"
        style={{
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(34,211,238,0.12) 0%, transparent 70%)",
          bottom: "-100px",
          right: "-100px",
          animationDelay: "2s",
        }}
      />

      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(108,99,255,0.05) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(108,99,255,0.05) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Greeting */}
        <p
          className="section-label animate-fade-up"
          style={{ animationDelay: "0.1s" }}
        >
          {hero.greeting}
        </p>

        {/* Name */}
        <h1
          className="gradient-text font-extrabold leading-none animate-fade-up"
          style={{
            fontSize: "clamp(3rem, 10vw, 7rem)",
            letterSpacing: "-0.03em",
            animationDelay: "0.2s",
          }}
        >
          {hero.name}
        </h1>

        {/* Typewriter role */}
        <div
          className="flex items-center justify-center gap-2 mt-4 animate-fade-up"
          style={{ animationDelay: "0.35s", minHeight: "2.5rem" }}
        >
          <span
            className="font-semibold"
            style={{ fontSize: "clamp(1.1rem, 3vw, 1.6rem)", color: "var(--text-secondary)" }}
          >
            {displayText}
          </span>
          <span
            className="inline-block w-0.5 h-7 animate-pulse"
            style={{ background: "var(--brand-primary)", borderRadius: "1px" }}
          />
        </div>

        {/* Tagline */}
        <p
          className="mt-6 mx-auto max-w-2xl animate-fade-up"
          style={{
            color: "var(--text-muted)",
            fontSize: "clamp(1rem, 2vw, 1.15rem)",
            lineHeight: "1.8",
            animationDelay: "0.5s",
          }}
        >
          {hero.tagline}
        </p>

        {/* CTAs */}
        <div
          className="flex flex-wrap items-center justify-center gap-4 mt-10 animate-fade-up"
          style={{ animationDelay: "0.65s" }}
        >
          <button
            id="hero-cta-primary"
            onClick={() => handleCta(hero.ctaPrimary.href)}
            className="btn-primary"
          >
            {hero.ctaPrimary.label}
          </button>
          <button
            id="hero-cta-secondary"
            onClick={() => handleCta(hero.ctaSecondary.href)}
            className="btn-outline"
          >
            {hero.ctaSecondary.label}
          </button>
        </div>

        {/* Social icons */}
        <div
          className="flex items-center justify-center gap-4 mt-10 animate-fade-up"
          style={{ animationDelay: "0.8s" }}
        >
          {socials
            .map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex items-center justify-center w-12 h-12 rounded-full transition-all duration-200"
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-default)",
                  color: "var(--text-secondary)",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "var(--brand-primary)";
                  el.style.color = "var(--brand-primary)";
                  el.style.transform = "translateY(-3px)";
                  el.style.boxShadow = "var(--glow-primary)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "var(--border-default)";
                  el.style.color = "var(--text-secondary)";
                  el.style.transform = "translateY(0)";
                  el.style.boxShadow = "none";
                }}
              >
                <SocialIcon platform={social.platform} size={20} />
              </a>
            ))}
        </div>

        {/* Scroll cue */}
        <div
          className="flex flex-col items-center gap-2 mt-16 animate-pulse-slow"
          style={{ color: "var(--text-muted)" }}
        >
          <span style={{ fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase" }}>
            Scroll
          </span>
          <ArrowDown size={16} />
        </div>
      </div>
    </section>
  );
}
