import { Monitor, Server, Database, Wrench } from "lucide-react";
import React from "react";
import siteData from "@/config/siteData";

const iconMap: Record<string, React.ReactNode> = {
  monitor: <Monitor size={18} />, server: <Server size={18} />,
  database: <Database size={18} />, wrench: <Wrench size={18} />,
};

const categoryMeta: Record<string, { pct: number; color: string }> = {
  Frontend:       { pct: 92, color: "var(--brand-primary)" },
  Backend:        { pct: 80, color: "var(--brand-secondary)" },
  Database:       { pct: 75, color: "#fbbf24" },
  "DevOps & Tools": { pct: 70, color: "#34d399" },
};

export default function SkillsV3() {
  const { skills } = siteData;

  return (
    <section id="skills" className="section-padding" style={{ background: "var(--bg-base)" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="section-label">My Toolkit</span>
          <h2 className="section-title mt-1" style={{ color: "var(--text-primary)" }}>Skills</h2>
          <p className="mt-3 max-w-xl mx-auto" style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>Proficiency by category — built over years of shipping real products.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((category) => {
            const meta = categoryMeta[category.category] ?? { pct: 70, color: "var(--brand-primary)" };
            return (
              <div key={category.id} className="glass-card p-6 relative overflow-hidden">
                {/* Glow corner */}
                <div className="absolute top-0 right-0 pointer-events-none" style={{ width: 120, height: 120, background: `radial-gradient(circle at top right, ${meta.color}22 0%, transparent 70%)` }} />

                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-9 h-9 rounded-lg" style={{ background: `${meta.color}20`, color: meta.color }}>
                      {iconMap[category.icon] ?? <Monitor size={18} />}
                    </div>
                    <h3 className="font-bold" style={{ color: "var(--text-primary)" }}>{category.category}</h3>
                  </div>
                  <span className="font-black" style={{ color: meta.color, fontSize: "1.1rem" }}>{meta.pct}%</span>
                </div>

                {/* Progress bar */}
                <div className="rounded-full mb-5 overflow-hidden" style={{ height: 6, background: "var(--bg-card)" }}>
                  <div className="h-full rounded-full" style={{ width: `${meta.pct}%`, background: `linear-gradient(90deg, ${meta.color}, ${meta.color}99)`, boxShadow: `0 0 8px ${meta.color}66`, transition: "width 1s ease" }} />
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span key={skill} style={{ padding: "0.25rem 0.7rem", borderRadius: "9999px", fontSize: "0.78rem", fontWeight: 600, background: `${meta.color}15`, color: meta.color, border: `1px solid ${meta.color}30` }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
