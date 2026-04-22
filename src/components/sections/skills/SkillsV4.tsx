"use client";
import React, { useEffect, useRef } from "react";
import siteData from "@/config/siteData";

export default function SkillsV4() {
  const { skills } = siteData;
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame: number;
    // Flatten skills to get data points
    const dataPoints = skills.map(cat => ({
      label: cat.category,
      value: Math.random() * 0.4 + 0.6 // Fake proficiency 60-100%
    }));
    
    // We want at least 3 points for a polygon
    while (dataPoints.length < 3) {
      dataPoints.push({ label: "Misc", value: 0.5 });
    }

    let angleOffset = 0;

    const draw = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetWidth; // Square
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const radius = canvas.width / 2 - 40;

      // Draw Grid
      ctx.strokeStyle = "rgba(255,255,255,0.1)";
      ctx.lineWidth = 1;
      for (let level = 1; level <= 4; level++) {
        ctx.beginPath();
        for (let i = 0; i < dataPoints.length; i++) {
          const angle = (Math.PI * 2 * i) / dataPoints.length;
          const r = radius * (level / 4);
          const x = cx + Math.cos(angle) * r;
          const y = cy + Math.sin(angle) * r;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();

        // Draw circles too for radar feel
        ctx.beginPath();
        ctx.arc(cx, cy, radius * (level / 4), 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw Data Polygon
      angleOffset += 0.005; // slowly rotate the chart
      ctx.beginPath();
      const points: {x: number, y: number}[] = [];
      for (let i = 0; i < dataPoints.length; i++) {
        const angle = (Math.PI * 2 * i) / dataPoints.length + angleOffset;
        const r = radius * dataPoints[i].value;
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        points.push({x, y});
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();

      // Style polygon
      ctx.fillStyle = "rgba(108,99,255,0.2)";
      ctx.fill();
      ctx.strokeStyle = "var(--brand-primary)";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw Node points and text
      points.forEach((p, i) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = "var(--brand-secondary)";
        ctx.fill();

        // Draw label outside
        const angle = (Math.PI * 2 * i) / dataPoints.length + angleOffset;
        const labelR = radius + 20;
        const lx = cx + Math.cos(angle) * labelR;
        const ly = cy + Math.sin(angle) * labelR;
        ctx.fillStyle = "rgba(255,255,255,0.6)";
        ctx.font = "10px monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(dataPoints[i].label, lx, ly);
      });

      frame = requestAnimationFrame(draw);
    };

    draw();

    return () => cancelAnimationFrame(frame);
  }, [skills]);

  return (
    <section id="skills" className="section-padding overflow-hidden relative" style={{ background: "var(--bg-base)" }}>
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        <div>
          <span className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--brand-primary)" }}>[ Analysis ]</span>
          <h2 className="text-4xl md:text-5xl font-black mt-2 mb-8 uppercase" style={{ color: "var(--text-primary)" }}>Skill Matrix</h2>
          
          <div className="flex flex-col gap-6 max-h-[500px] overflow-y-auto pr-4 custom-scrollbar">
            {skills.map((cat, i) => (
              <div key={cat.id} className="p-4 border-l-2 bg-white/5" style={{ borderColor: i % 2 === 0 ? "var(--brand-primary)" : "var(--brand-secondary)" }}>
                <h3 className="font-mono text-sm tracking-widest uppercase mb-4" style={{ color: "var(--text-primary)" }}>{cat.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map(s => (
                    <span key={s} className="px-2 py-1 text-[10px] uppercase font-bold text-white bg-black/50 border border-white/10 rounded">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center relative">
           {/* Radar Wrapper */}
           <div className="w-full max-w-[500px] aspect-square relative rounded-full border border-white/10 flex items-center justify-center p-8 bg-black/30 backdrop-blur-sm">
             <canvas ref={canvasRef} className="w-full h-full block" />
             {/* Center Blip */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow-[0_0_10px_white] animate-pulse" />
           </div>
        </div>

      </div>
    </section>
  );
}
