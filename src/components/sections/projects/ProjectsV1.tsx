"use client";
import siteData from "@/config/siteData";
import { FolderGit2, ExternalLink, GitBranch } from "lucide-react";

export default function ProjectsV1() {
  const { projects } = siteData;

  return (
    <section id="projects" className="section-padding" style={{ background: "var(--bg-base)" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <span className="section-label">Selected Works</span>
          <h2 className="section-title mt-2" style={{ color: "var(--text-primary)" }}>Engineering Highlights</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((proj) => (
            <div key={proj.id} className="glass-card flex flex-col overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
              
              {/* Fake Image Placeholder */}
              <div className="w-full h-48 bg-black/40 border-b relative flex items-center justify-center overflow-hidden" style={{ borderColor: "var(--border-default)" }}>
                <FolderGit2 size={48} className="opacity-20 group-hover:scale-110 transition-transform duration-500" style={{ color: "var(--brand-primary)" }} />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-card)] to-transparent opacity-80" />
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>{proj.title}</h3>
                  <span className="text-xs font-mono px-2 py-1 rounded bg-black/30" style={{ color: "var(--brand-secondary)" }}>{proj.year}</span>
                </div>
                
                <p className="text-sm mb-6 flex-grow" style={{ color: "var(--text-secondary)", lineHeight: 1.6 }}>
                  {proj.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {proj.technologies.slice(0,4).map(tech => (
                    <span key={tech} className="text-[10px] uppercase tracking-widest font-mono text-white/50 bg-white/5 px-2 py-1 rounded">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 pt-4 border-t" style={{ borderColor: "var(--border-default)" }}>
                  {proj.github && (
                    <a href={proj.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-xs font-mono hover:text-white transition-colors" style={{ color: "var(--text-muted)" }}>
                      <GitBranch size={16} /> Source
                    </a>
                  )}
                  {proj.link && (
                    <a href={proj.link} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-xs font-mono hover:text-white transition-colors" style={{ color: "var(--text-muted)" }}>
                      <ExternalLink size={16} /> Deploy
                    </a>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
