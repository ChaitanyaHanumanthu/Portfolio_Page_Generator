"use client";
import React, { useEffect, useRef } from "react";
import siteData from "@/config/siteData";

export default function AboutV6() {
  const { about } = siteData;
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Simple glowing particles animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    
    let animationFrameId: number;
    let particles: Array<{x: number; y: number; vx: number; vy: number; radius: number}> = [];
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = 600;
      particles = Array.from({ length: 50 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        radius: Math.random() * 2 + 1
      }));
    };
    
    window.addEventListener("resize", resize);
    resize();

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update & Draw
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(34, 211, 238, 0.8)";
        ctx.fill();
        
        // Connect nearby
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(108, 99, 255, ${1 - dist / 100})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      });
      
      animationFrameId = requestAnimationFrame(draw);
    };
    
    draw();
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section id="about" className="relative section-padding overflow-hidden bg-black flex items-center">
      
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-50 block" />

      <div className="max-w-5xl mx-auto px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          <div>
            <span className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--brand-primary)" }}>[ Synopsis ]</span>
            <h2 className="text-4xl md:text-6xl font-black mt-2 mb-6" style={{ color: "var(--text-primary)" }}>{about.title}</h2>
            <div className="flex flex-col gap-4">
               {about.paragraphs.map((p, i) => (
                 <p key={i} className="text-sm font-semibold" style={{ color: "var(--text-secondary)", lineHeight: 1.8 }}>
                   {p.replace(/<[^>]+>/g, '')}
                 </p>
               ))}
            </div>
          </div>

          <div className="flex justify-end p-6">
            <div className="relative group w-full max-w-[350px]">
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-secondary)] rounded-3xl blur-xl opacity-30 group-hover:opacity-60 transition-opacity duration-500" />
              <div className="relative bg-[#0d0d14] p-8 rounded-3xl border border-white/10 flex flex-col items-center gap-6">
                
                <div className="w-32 h-32 rounded-full flex items-center justify-center border-4" style={{ borderColor: "var(--brand-secondary)", boxShadow: "0 0 20px var(--brand-secondary)" }}>
                  <span className="text-4xl font-black text-white">{siteData.hero.name.charAt(0)}</span>
                </div>
                
                <div className="text-center w-full">
                  <h3 className="text-2xl font-black">{siteData.hero.name}</h3>
                  <p className="font-mono text-xs mt-1 mb-6 text-white/50">{siteData.hero.roles[0]}</p>
                  
                  <div className="grid grid-cols-2 gap-4 w-full border-t border-white/5 pt-6">
                    <div>
                      <p className="text-3xl font-black" style={{ color: "var(--brand-primary)" }}>3+</p>
                      <p className="font-mono text-[9px] uppercase tracking-widest text-white/50 mt-1">Exp Years</p>
                    </div>
                    <div>
                      <p className="text-3xl font-black" style={{ color: "var(--brand-secondary)" }}>20+</p>
                      <p className="font-mono text-[9px] uppercase tracking-widest text-white/50 mt-1">Projects</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
