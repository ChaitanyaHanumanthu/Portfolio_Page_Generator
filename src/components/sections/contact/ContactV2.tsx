"use client";

import { useState } from "react";
import { Mail, Send, TerminalSquare, Rss, Fingerprint } from "lucide-react";
import siteData from "@/config/siteData";

export default function ContactV2() {
  const { contactForm } = siteData;
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const handleChange = (name: string, value: string) => setFormData((prev) => ({ ...prev, [name]: value }));
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true); setTimeout(() => setSubmitted(false), 5000); setFormData({}); };

  return (
    <section id="contact" className="section-padding relative overflow-hidden flex items-center justify-center min-h-screen" style={{ background: "var(--bg-base)" }}>
      {/* Deep Cyber Background Grid */}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(34,211,238,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.05) 1px, transparent 1px)", backgroundSize: "30px 30px", transform: "perspective(500px) rotateX(60deg) translateY(-100px) scale(3)", opacity: 0.5 }} />

      <div className="relative z-10 w-full max-w-4xl mx-auto px-6">
        
        {/* Holographic Console Container */}
        <div className="relative p-[1px] overflow-hidden" style={{ borderRadius: "16px", background: "linear-gradient(135deg, var(--brand-primary), var(--brand-secondary))" }}>
          
          <div className="relative w-full h-full p-8 md:p-12 flex flex-col items-center" style={{ background: "rgba(10,10,15,0.9)", backdropFilter: "blur(20px)", borderRadius: "15px" }}>
            
            {/* HUD Scanline overlay inside terminal */}
            <div className="absolute inset-0 pointer-events-none opacity-10" style={{ background: "repeating-linear-gradient(to bottom, transparent, transparent 2px, black 3px)" }} />
            
            {/* Angular bracket borders */}
            <div className="absolute top-4 left-4 w-8 h-8" style={{ borderTop: "2px solid var(--brand-secondary)", borderLeft: "2px solid var(--brand-secondary)" }} />
            <div className="absolute bottom-4 right-4 w-8 h-8" style={{ borderBottom: "2px solid var(--brand-secondary)", borderRight: "2px solid var(--brand-secondary)" }} />

            {/* Header */}
            <div className="text-center mb-10 w-full relative z-10">
              <div className="flex justify-center gap-4 mb-4">
                <TerminalSquare className="animate-pulse" style={{ color: "var(--brand-primary)" }} />
                <Rss style={{ color: "var(--brand-secondary)" }} />
                <Fingerprint style={{ color: "var(--text-muted)" }} />
              </div>
              <h2 className="font-mono text-3xl md:text-5xl font-black uppercase tracking-widest" style={{ color: "var(--text-primary)", textShadow: "0 0 10px var(--brand-secondary)" }}>
                Initialize_Link
              </h2>
              <p className="font-mono text-xs tracking-widest mt-4" style={{ color: "var(--text-secondary)" }}>[ SECURE TRANSMISSION CHANNEL ONLINE ]</p>
            </div>

            {/* Form */}
            <div className="w-full max-w-lg relative z-10">
              {submitted ? (
                <div className="flex flex-col items-center justify-center p-10 text-center border border-dashed rounded-lg" style={{ borderColor: "var(--brand-secondary)", background: "rgba(34,211,238,0.05)" }}>
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: "var(--brand-secondary)", boxShadow: "0 0 20px var(--brand-secondary)" }}>
                    <Mail className="text-black" size={32} />
                  </div>
                  <p className="font-mono font-bold text-lg uppercase tracking-widest" style={{ color: "var(--text-primary)" }}>Payload Delivered</p>
                  <p className="font-mono text-xs mt-2" style={{ color: "var(--brand-secondary)" }}>Awaiting synchronization...</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {contactForm.map((field, i) => (
                    <div key={field.name} className="relative group">
                      <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-1.5 h-6 opacity-0 group-focus-within:opacity-100 transition-opacity" style={{ background: "var(--brand-secondary)", boxShadow: "0 0 10px var(--brand-secondary)" }} />
                      <label className="font-mono text-xs uppercase tracking-widest mb-1.5 block" style={{ color: "var(--brand-primary)" }}>
                        {`// ${field.label}`} {field.required && <span className="text-red-500">*</span>}
                      </label>
                      {field.type === "textarea" ? (
                        <textarea name={field.name} placeholder={field.placeholder} required={field.required} rows={3}
                          className="w-full bg-black/50 border outline-none font-mono text-sm transition-all resize-none"
                          style={{ borderColor: "var(--border-default)", padding: "12px 16px", color: "var(--text-primary)", borderRadius: "4px" }}
                          onFocus={(e) => e.target.style.borderColor = "var(--brand-secondary)"}
                          onBlur={(e) => e.target.style.borderColor = "var(--border-default)"}
                          onChange={(e) => handleChange(field.name, e.target.value)} />
                      ) : (
                        <input type={field.type} name={field.name} placeholder={field.placeholder} required={field.required}
                          className="w-full bg-black/50 border outline-none font-mono text-sm transition-all"
                          style={{ borderColor: "var(--border-default)", padding: "12px 16px", color: "var(--text-primary)", borderRadius: "4px" }}
                          onFocus={(e) => e.target.style.borderColor = "var(--brand-secondary)"}
                          onBlur={(e) => e.target.style.borderColor = "var(--border-default)"}
                          onChange={(e) => handleChange(field.name, e.target.value)} />
                      )}
                    </div>
                  ))}
                  
                  <button type="submit" className="relative overflow-hidden group w-full font-mono uppercase tracking-widest font-bold mt-4" style={{ padding: "16px", border: "1px solid var(--brand-primary)", background: "rgba(108,99,255,0.1)", color: "var(--text-primary)", borderRadius: "4px" }}>
                    <div className="absolute inset-0 bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-secondary)] opacity-0 group-hover:opacity-30 transition-opacity duration-300" />
                    <span className="relative z-10 flex items-center justify-center gap-3">
                      EXECUTE_SEND <Send size={16} />
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
