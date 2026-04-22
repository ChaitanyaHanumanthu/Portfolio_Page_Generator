"use client";
import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import siteData from "@/config/siteData";

export default function ExperienceV4() {
  const { experience } = siteData;
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % experience.length);
  const prevSlide = () => setActiveIndex((prev) => (prev - 1 + experience.length) % experience.length);

  return (
    <section id="experience" className="section-padding overflow-hidden" style={{ background: "var(--bg-base)" }}>
      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="text-center mb-16">
          <span className="section-label">Trajectory</span>
          <h2 className="section-title mt-2" style={{ color: "var(--text-primary)" }}>Professional Arc</h2>
        </div>

        {/* Carousel Container */}
        <div className="relative h-[450px] w-full flex items-center justify-center">
          
          {experience.map((exp, idx) => {
            let offset = idx - activeIndex;
            // Handle wrap around visually
            if (offset < -1 && activeIndex === experience.length - 1 && idx === 0) offset = 1;
            if (offset > 1 && activeIndex === 0 && idx === experience.length - 1) offset = -1;

            const isActive = offset === 0;
            const isVisible = Math.abs(offset) <= 1;

            if (!isVisible && experience.length > 3) return null;

            return (
              <div 
                key={exp.id}
                className="absolute w-full max-w-xl transition-all duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
                style={{
                  transform: `translateX(${offset * 120}%) scale(${isActive ? 1 : 0.8}) perspective(1000px) rotateY(${offset * -30}deg)`,
                  opacity: isActive ? 1 : 0.3,
                  zIndex: isActive ? 10 : 5,
                  pointerEvents: isActive ? "auto" : "none"
                }}
              >
                <div className="glass-card p-10 h-[400px] border border-white/10 flex flex-col justify-between" style={{ borderRadius: "30px", background: isActive ? "rgba(20,20,30,0.9)" : "rgba(10,10,15,0.5)" }}>
                  
                  <div>
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h3 className="text-2xl font-black mb-1" style={{ color: "var(--text-primary)" }}>{exp.role}</h3>
                        <p className="text-lg font-bold" style={{ color: "var(--brand-primary)" }}>{exp.company}</p>
                      </div>
                      <span className="font-mono text-xs px-3 py-1 rounded-full border" style={{ borderColor: "var(--border-default)", color: "var(--text-secondary)" }}>{exp.startDate} - {exp.endDate}</span>
                    </div>

                    <p className="text-sm border-l-2 pl-4 italic mb-6" style={{ borderColor: "var(--brand-secondary)", color: "var(--text-secondary)" }}>
                      {exp.description}
                    </p>

                    <ul className="text-sm flex flex-col gap-2 list-disc pl-5" style={{ color: "var(--text-muted)" }}>
                      {exp.highlights.slice(0, 3).map((h, i) => <li key={i}>{h}</li>)}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-white/5">
                    {exp.technologies.slice(0, 4).map(tech => (
                      <span key={tech} className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded bg-black/50" style={{ color: "var(--brand-secondary)" }}>{tech}</span>
                    ))}
                  </div>

                </div>
              </div>
            );
          })}

        </div>

        {/* Controls */}
        <div className="flex justify-center gap-4 mt-8">
          <button onClick={prevSlide} className="w-12 h-12 rounded-full flex items-center justify-center border hover:bg-white/5 transition-colors" style={{ borderColor: "var(--border-default)", color: "var(--text-primary)" }}>
            <ChevronLeft />
          </button>
          <button onClick={nextSlide} className="w-12 h-12 rounded-full flex items-center justify-center border hover:bg-white/5 transition-colors" style={{ borderColor: "var(--border-default)", color: "var(--text-primary)" }}>
            <ChevronRight />
          </button>
        </div>

      </div>
    </section>
  );
}
