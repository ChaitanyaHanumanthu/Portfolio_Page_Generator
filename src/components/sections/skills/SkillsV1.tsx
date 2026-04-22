import { Monitor, Server, Database, Wrench } from "lucide-react";
import React from "react";
import siteData from "@/config/siteData";

const iconMap: Record<string, React.ReactNode> = {
  monitor: <Monitor size={22} />, server: <Server size={22} />,
  database: <Database size={22} />, wrench: <Wrench size={22} />,
};

export default function SkillsV1() {
  const { skills } = siteData;
  return (
    <section id="skills" className="section-padding" style={{ background: "var(--bg-base)" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="section-label">My Toolkit</span>
          <h2 className="section-title mt-1" style={{ color: "var(--text-primary)" }}>Skills</h2>
          <p className="mt-3 max-w-xl mx-auto" style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>Technologies and tools I work with — categorized for clarity.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {skills.map((category) => (
            <div key={category.id} className="glass-card p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="flex items-center justify-center w-11 h-11 rounded-xl" style={{ background: "rgba(108,99,255,0.15)", color: "var(--brand-primary)" }}>
                  {iconMap[category.icon] ?? <Monitor size={22} />}
                </div>
                <h3 className="font-bold text-lg" style={{ color: "var(--text-primary)" }}>{category.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => <span key={skill} className="skill-badge">{skill}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
