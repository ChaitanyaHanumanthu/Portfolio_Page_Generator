"use client";
import siteData from "@/config/siteData";
import SocialIcon from "@/components/SocialIcon";

export default function HeroV5() {
  const { hero, socials } = siteData;

  const handleCta = (href: string) => {
    if (href.startsWith("#")) document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ background: "var(--bg-base)" }}>
      {/* Radar / Sonar Rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="absolute rounded-full border border-dashed opacity-20" style={{ width: i * 250, height: i * 250, borderColor: "var(--brand-secondary)", animation: `ping ${i * 4}s cubic-bezier(0, 0, 0.2, 1) infinite` }} />
        ))}
        {/* Radar sweep */}
        <div className="absolute rounded-full" style={{ width: 1000, height: 1000, background: "conic-gradient(from 0deg, transparent 70%, rgba(34,211,238,0.2) 100%)", animation: "spin 4s linear infinite", borderRadius: "50%" }} />
      </div>

      <div className="relative z-10 p-12 glass-card border border-white/10 text-center max-w-4xl w-full mx-6" style={{ borderRadius: "50px", background: "rgba(10, 10, 15, 0.6)", backdropFilter: "blur(20px)" }}>
        
        {/* Holographic Projection Base */}
        <div className="absolute bottom-[-20px] left-1/2 -translate-x-1/2 w-64 h-8 rounded-[100%]" style={{ background: "radial-gradient(ellipse at center, var(--brand-secondary) 0%, transparent 70%)", filter: "blur(10px)", opacity: 0.5 }} />

        <div className="flex justify-center gap-4 mb-4">
          <div className="w-12 h-1 h-[2px] bg-white/20" />
          <p className="font-mono text-[10px] tracking-widest text-white/50 uppercase">Target Detected</p>
          <div className="w-12 h-1 h-[2px] bg-white/20" />
        </div>

        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-widest" style={{ color: "transparent", WebkitTextStroke: "2px var(--brand-secondary)", textShadow: "0 0 20px rgba(34,211,238,0.5)" }}>
          {hero.name}
        </h1>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {hero.roles.map(role => (
            <span key={role} className="font-mono text-xs uppercase tracking-widest px-4 py-2 border rounded-full" style={{ borderColor: "var(--brand-primary)", color: "var(--brand-primary)", background: "rgba(108,99,255,0.1)" }}>
              {role}
            </span>
          ))}
        </div>

        <p className="mt-8 font-mono text-sm max-w-lg mx-auto" style={{ color: "var(--text-secondary)", lineHeight: 1.8 }}>
          {hero.tagline}
        </p>

        <div className="mt-12 flex flex-col items-center gap-6">
          <button onClick={() => handleCta(hero.ctaPrimary.href)} className="font-mono text-xs font-bold uppercase tracking-widest px-10 py-4 hover:scale-105 transition-transform rounded-full" style={{ background: "var(--text-primary)", color: "black", boxShadow: "0 0 30px rgba(255,255,255,0.3)" }}>
            [ {hero.ctaPrimary.label} ]
          </button>
          
          <div className="flex gap-4">
            {socials.map((s) => (
              <a key={s.platform} href={s.url} target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors">
                <SocialIcon platform={s.platform} size={20} />
              </a>
            ))}
          </div>
        </div>

      </div>

      <style>{`@keyframes ping { 75%, 100% { transform: scale(2); opacity: 0; } } @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </section>
  );
}
