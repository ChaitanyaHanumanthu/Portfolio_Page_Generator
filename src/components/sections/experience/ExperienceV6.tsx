"use client";
import { useState, useEffect } from "react";
import siteData from "@/config/siteData";

export default function ExperienceV6() {
  const { experience } = siteData;
  const [activeNode, setActiveNode] = useState(experience[0].id);
  const [stars, setStars] = useState<any[]>([]);

  useEffect(() => {
    const generatedStars = [...Array(50)].map(() => ({
      width: Math.random() * 3,
      height: Math.random() * 3,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      opacity: Math.random() * 0.5 + 0.1,
      duration: Math.random() * 5 + 3
    }));
    setStars(generatedStars);
  }, []);

  const activeExp = experience.find(e => e.id === activeNode) || experience[0];

  return (
    <section id="experience" className="section-padding overflow-hidden relative min-h-screen flex items-center text-white" style={{ background: "#020205" }}>
      
      {/* Background Starfield */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        {stars.map((star, i) => (
          <div key={i} className="absolute rounded-full bg-white" style={{ 
            width: star.width, 
            height: star.height, 
            left: star.left, 
            top: star.top,
            opacity: star.opacity,
            animation: `ping ${star.duration}s infinite`
          }} />
        ))}
      </div>

      <div className="max-w-7xl mx-auto w-full px-6 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-12 relative z-10">
        
        {/* Galaxy Map Nodes */}
        <div className="relative h-[400px] flex items-center justify-center">
           {/* Connecting Line */}
           <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
             <path d="M50 50 Q 150 150 250 100 T 350 300" stroke="var(--brand-primary)" strokeWidth="2" fill="none" className="animate-pulse" />
           </svg>

           {experience.map((exp, i) => {
             // Calculate orbital positions
             const angle = (i / experience.length) * Math.PI * 2;
             const radius = 120;
             const x = Math.cos(angle) * radius;
             const y = Math.sin(angle) * radius;

             const isActive = activeNode === exp.id;

             return (
               <div 
                 key={exp.id} 
                 onClick={() => setActiveNode(exp.id)}
                 className="absolute cursor-pointer group transition-all duration-300"
                 style={{ 
                   transform: `translate(${x}px, ${y}px) scale(${isActive ? 1.2 : 1})`,
                   zIndex: isActive ? 10 : 1
                 }}
               >
                 <div className="relative w-12 h-12 flex items-center justify-center">
                   {isActive && <div className="absolute inset-[-10px] rounded-full animate-ping opacity-30" style={{ background: "var(--brand-secondary)" }} />}
                   <div className="w-8 h-8 rounded-full border-2 transition-colors duration-300 flex items-center justify-center font-bold text-xs" style={{ borderColor: isActive ? "var(--brand-secondary)" : "rgba(255,255,255,0.2)", background: isActive ? "rgba(34,211,238,0.2)" : "transparent" }}>
                     {i + 1}
                   </div>
                 </div>
                 
                 <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 whitespace-nowrap text-[10px] font-mono tracking-widest uppercase transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'}`} style={{ color: isActive ? "var(--brand-secondary)" : "white" }}>
                   {exp.company}
                 </div>
               </div>
             );
           })}
        </div>

        {/* Info Panel */}
        <div className="flex flex-col justify-center">
          
          <div className="relative p-10 border overflow-hidden" style={{ borderColor: "var(--border-default)", background: "rgba(10,10,20,0.6)", backdropFilter: "blur(20px)", borderRadius: "20px" }}>
            <div className="absolute top-0 right-0 w-32 h-32 rounded-full transform translate-x-16 -translate-y-16 blur-3xl opacity-30 pointer-events-none" style={{ background: "var(--brand-primary)" }} />

            <div className="flex flex-col sm:flex-row justify-between sm:items-end mb-8 gap-4 border-b pb-6" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
              <div>
                 <p className="font-mono text-xs uppercase tracking-widest mb-2" style={{ color: "var(--brand-secondary)" }}>Sector // {activeExp.company}</p>
                 <h3 className="text-3xl md:text-5xl font-black uppercase text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">{activeExp.role}</h3>
              </div>
              <div className="text-right">
                <p className="font-mono text-xs text-white/50">{activeExp.location}</p>
                <p className="font-mono text-sm mt-1">{activeExp.startDate} TO {activeExp.endDate}</p>
              </div>
            </div>

            <p className="text-sm text-gray-400 mb-6 italic">&quot;{activeExp.description}&quot;</p>

            <div className="flex flex-col gap-3">
              {activeExp.highlights.map((h, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "var(--brand-primary)" }} />
                  <p className="text-sm text-gray-300 leading-relaxed">{h}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t flex flex-wrap gap-2" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
              {activeExp.technologies.map(t => (
                 <span key={t} className="px-3 py-1 font-mono text-[10px] uppercase rounded-full border border-white/10 text-white/70 bg-white/5">{t}</span>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
