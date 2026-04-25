"use client";
import { useState } from "react";
import siteData from "@/config/siteData";

export default function CertificationsV4() {
  const { certifications } = siteData;
  const [cards, setCards] = useState(certifications);

  // Click brings card to front or pushes to back
  const cycleCards = () => {
    setCards(prev => {
      const newStack = [...prev];
      const top = newStack.shift();
      if (top) newStack.push(top);
      return newStack;
    });
  };

  return (
    <section id="certifications" className="section-padding overflow-hidden relative" style={{ background: "var(--bg-base)" }}>
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center min-h-[60vh]">
        
        <div>
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter" style={{ color: "var(--text-primary)" }}>Verified<br/><span style={{ color: "var(--brand-secondary)" }}>Skillsets</span></h2>
          <p className="mt-6 font-mono text-sm max-w-sm" style={{ color: "var(--text-secondary)" }}>
            Industry-recognized certifications and licenses proving mastery in core domains. Click the stack to browse.
          </p>
        </div>

        <div className="relative h-[400px] w-full max-w-[450px] mx-auto perspective-[1000px] cursor-pointer" onClick={cycleCards}>
          {cards.map((cert, index) => {
             // To mock a stack, the first item in array is top (index 0).
             // z-index descends, scale descends, Y offsets descend.
             const isTop = index === 0;
             const scale = 1 - index * 0.05;
             const translateY = index * 20;
             const rotateX = index * 5;
             const opacity = 1 - index * 0.2;

             if (index > 3) return null; // Only show top 4

             return (
               <div 
                 key={cert.id} 
                 className="absolute inset-0 w-full h-full p-8 border-2 rounded-2xl flex flex-col justify-between transition-all duration-500 ease-out"
                 style={{
                   zIndex: 10 - index,
                   transform: `translateY(${translateY}px) scale(${scale}) rotateX(${rotateX}deg)`,
                   opacity: opacity,
                   background: "linear-gradient(145deg, rgba(20,20,25,1) 0%, rgba(10,10,15,1) 100%)",
                   borderColor: isTop ? "var(--brand-primary)" : "rgba(255,255,255,0.1)",
                   boxShadow: isTop ? "0 30px 60px rgba(0,0,0,0.8), 0 0 40px rgba(108,99,255,0.2)" : "0 10px 30px rgba(0,0,0,0.5)"
                 }}
               >
                 <div>
                   <div className="flex justify-between items-start mb-8">
                     <div className="w-12 h-12 rounded-full border flex items-center justify-center font-black text-xl" style={{ borderColor: "var(--border-default)", color: "white" }}>
                       {cert.issuer.charAt(0)}
                     </div>
                     <span className="font-mono text-xs px-3 py-1 bg-white/10 rounded-full text-white/50">{cert.date}</span>
                   </div>
                   <h3 className="text-2xl font-bold uppercase leading-tight mb-2 text-white">{cert.name}</h3>
                   <p className="font-mono text-sm uppercase" style={{ color: "var(--brand-secondary)" }}>{cert.issuer}</p>
                 </div>

                 {cert.skills && (
                   <div className="flex flex-wrap gap-2 pt-6 border-t border-white/5">
                     {cert.skills.map(s => (
                       <span key={s} className="px-2 py-1 text-[10px] font-mono border border-white/20 text-white/60 rounded">
                         {s}
                       </span>
                     ))}
                   </div>
                 )}
               </div>
             );
          })}
        </div>

      </div>
    </section>
  );
}
