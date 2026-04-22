"use client";
import { useState } from "react";
import siteData from "@/config/siteData";

export default function ContactV5() {
  const { contactForm, contact, socials } = siteData;
  const [formData, setFormData] = useState<Record<string, string>>({});
  const handleChange = (name: string, value: string) => setFormData(prev => ({...prev, [name]: value}));
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); alert("Sent"); };

  return (
    <section id="contact" className="section-padding relative overflow-hidden" style={{ background: "var(--bg-card)", minHeight: "100vh" }}>
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Holographic Globe / Map visual */}
        <div className="relative w-full aspect-square max-w-[500px] mx-auto flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-dashed animate-[spin_60s_linear_infinite]" style={{ borderColor: "var(--brand-primary)", opacity: 0.2 }} />
          <div className="absolute inset-4 rounded-full border animate-[spin_30s_linear_infinite_reverse]" style={{ borderColor: "var(--brand-secondary)", opacity: 0.1 }} />
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-gradient-to-tr from-[var(--brand-primary)] to-[var(--brand-secondary)] opacity-10 blur-2xl" />

          {/* Fake Grid lines styling */}
          <svg className="absolute w-full h-full" viewBox="0 0 100 100">
            <path d="M50 0 L50 100 M0 50 L100 50" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
            <circle cx="50" cy="50" r="20" fill="none" stroke="var(--brand-primary)" strokeWidth="0.5" opacity="0.5" />
            <circle cx="50" cy="50" r="40" fill="none" stroke="var(--brand-secondary)" strokeWidth="0.5" opacity="0.3" strokeDasharray="2 2" />
          </svg>

          {/* Location Pin */}
          <div className="absolute border p-2 rounded bg-black/50 backdrop-blur" style={{ top: "30%", right: "20%", borderColor: "var(--brand-primary)" }}>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: "var(--brand-primary)" }} />
              <span className="font-mono text-[10px] uppercase tracking-widest">{contact.location}</span>
            </div>
            <p className="font-mono text-[8px] text-white/50 mt-1">LAT: 34.0522 // LNG: -118.2437</p>
          </div>
        </div>

        {/* Form Panel */}
        <div className="glass-card p-10 relative" style={{ borderRadius: "20px" }}>
          <h2 className="text-3xl font-black uppercase tracking-widest mb-2 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Comm<br/>Interface</h2>
          <p className="font-mono text-[10px] text-white/50 mb-8 border-b border-white/5 pb-4 uppercase tracking-widest">Global Comms Network v2.4</p>
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {contactForm.map(f => (
              <div key={f.name} className="relative">
                <label className="absolute -top-2 left-4 px-1 bg-[#1a1a2e] font-mono text-[9px] uppercase tracking-widest" style={{ color: "var(--brand-secondary)" }}>{f.label}</label>
                {f.type === "textarea" ? (
                  <textarea rows={4} className="w-full bg-black/20 border outline-none font-mono text-sm p-4 rounded-lg resize-none" style={{ borderColor: "rgba(255,255,255,0.1)", color: "white" }} placeholder={f.placeholder} onChange={(e) => handleChange(f.name, e.target.value)} />
                ) : (
                  <input type="text" className="w-full bg-black/20 border outline-none font-mono text-sm p-4 rounded-lg" style={{ borderColor: "rgba(255,255,255,0.1)", color: "white" }} placeholder={f.placeholder} onChange={(e) => handleChange(f.name, e.target.value)} />
                )}
              </div>
            ))}
            <button className="w-full py-4 rounded-lg font-bold uppercase tracking-widest text-xs transition-colors hover:bg-white hover:text-black" style={{ border: "1px solid var(--text-primary)", color: "var(--text-primary)" }}>Transmit Signal</button>
          </form>

          <div className="mt-8 pt-4 border-t border-white/5 flex flex-col gap-2 font-mono text-[10px] text-white/50">
             <p>EMAIL // {contact.email}</p>
             <div className="flex gap-4 mt-2">
               {socials.map(s => <a key={s.platform} href={s.url} className="hover:text-white transition-colors uppercase">{s.platform}</a>)}
             </div>
          </div>
        </div>

      </div>
    </section>
  );
}
