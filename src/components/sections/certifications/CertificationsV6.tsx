"use client";
import React, { useEffect, useRef } from "react";
import siteData from "@/config/siteData";

export default function CertificationsV6() {
  const { certifications } = siteData;
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Draws a cool hexagon/radar web dynamically based on certifications
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frameId: number;
    let rotation = 0;

    const draw = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetWidth;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const radius = canvas.width / 2 - 30;
      
      const numPoints = Math.max(6, certifications.length);
      rotation += 0.002;

      // Draw Web Rings
      ctx.strokeStyle = "rgba(255,255,255,0.05)";
      for (let level = 1; level <= 4; level++) {
        ctx.beginPath();
        for (let i = 0; i < numPoints; i++) {
          const angle = (Math.PI * 2 * i) / numPoints + rotation;
          const r = radius * (level / 4);
          const x = cx + Math.cos(angle) * r;
          const y = cy + Math.sin(angle) * r;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
      }

      // Draw Data Shape
      ctx.beginPath();
      for (let i = 0; i < certifications.length; i++) {
        const angle = (Math.PI * 2 * i) / certifications.length + rotation;
        // make it jagged
        const r = radius * (0.5 + (i % 2 === 0 ? 0.3 : 0.5));
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = "rgba(34,211,238,0.1)";
      ctx.fill();
      ctx.strokeStyle = "var(--brand-secondary)";
      ctx.lineWidth = 1;
      ctx.stroke();

      frameId = requestAnimationFrame(draw);
    };

    draw();

    return () => cancelAnimationFrame(frameId);
  }, [certifications]);

  return (
    <section id="certifications" className="section-padding bg-[var(--bg-base)]">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Side: Radar Data Web */}
        <div className="relative w-full max-w-[400px] aspect-square mx-auto lg:mx-0 order-2 lg:order-1">
          <canvas ref={canvasRef} className="w-full h-full block" />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-16 h-16 rounded-full border border-[var(--brand-primary)] flex items-center justify-center bg-black/50 backdrop-blur">
              <span className="font-mono text-xs text-white">SYNC</span>
            </div>
          </div>
        </div>

        {/* Right Side: Log Data */}
        <div className="order-1 lg:order-2">
           <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter" style={{ color: "var(--text-primary)" }}>Knowledge Web</h2>
           <p className="font-mono text-sm max-w-sm mt-4 mb-12" style={{ color: "var(--text-secondary)" }}>Interactive map of acquired domain competencies and professional licenses.</p>

           <div className="flex flex-col gap-6">
             {certifications.map((cert) => (
                <div key={cert.id} className="flex gap-4 items-start group">
                  <div className="w-8 h-8 rounded shrink-0 border flex items-center justify-center font-mono text-[10px]" style={{ borderColor: "var(--border-default)", background: "rgba(255,255,255,0.02)", color: "var(--brand-secondary)" }}>
                    {cert.date.slice(-2)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold uppercase text-white group-hover:text-[var(--brand-primary)] transition-colors">{cert.name}</h3>
                    <p className="font-mono text-xs text-white/50">{cert.issuer}</p>
                  </div>
                </div>
             ))}
           </div>
        </div>

      </div>
    </section>
  );
}
