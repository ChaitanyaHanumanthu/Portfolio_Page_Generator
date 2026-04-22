"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import siteData from "@/config/siteData";
import SocialIcon from "@/components/SocialIcon";

export default function ContactV3() {
  const { contact, contactForm, socials } = siteData;
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const handleChange = (name: string, value: string) => setFormData((prev) => ({ ...prev, [name]: value }));
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true); setTimeout(() => setSubmitted(false), 5000); setFormData({}); };

  const items = [
    { icon: <Mail size={20} />, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { icon: <Phone size={20} />, label: "Phone", value: contact.phone, href: contact.phone ? `tel:${contact.phone}` : undefined },
    { icon: <MapPin size={20} />, label: "Location", value: contact.location },
    { icon: <Clock size={20} />, label: "Availability", value: contact.availability },
  ].filter((i) => i.value);

  return (
    <section id="contact" className="section-padding" style={{ background: "var(--bg-surface)" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="section-label">Let&apos;s Talk</span>
          <h2 className="section-title mt-1" style={{ color: "var(--text-primary)" }}>Get in Touch</h2>
        </div>

        {/* Full-width split */}
        <div className="glass-card overflow-hidden" style={{ borderRadius: "1.5rem" }}>
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left dark panel */}
            <div className="relative p-10 flex flex-col justify-between overflow-hidden" style={{ background: "var(--bg-card)", borderRight: "1px solid var(--border-default)" }}>
              <div className="absolute pointer-events-none" style={{ width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(108,99,255,0.15) 0%, transparent 70%)", top: "-100px", left: "-100px" }} />

              <div className="relative z-10">
                <h3 className="font-black mb-2" style={{ fontSize: "1.6rem", color: "var(--text-primary)" }}>Say Hello 👋</h3>
                <p style={{ color: "var(--text-muted)", lineHeight: "1.75", marginBottom: 40 }}>I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your vision.</p>

                <div className="flex flex-col gap-6">
                  {items.map((item) => (
                    <div key={item.label} className="flex items-start gap-4">
                      <div className="flex items-center justify-center flex-shrink-0 w-10 h-10 rounded-xl" style={{ background: "rgba(108,99,255,0.15)", color: "var(--brand-primary)" }}>{item.icon}</div>
                      <div>
                        <p style={{ color: "var(--text-muted)", fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 2, fontWeight: 700 }}>{item.label}</p>
                        {item.href ? <a href={item.href} style={{ color: "var(--text-primary)", textDecoration: "none", fontWeight: 500 }}>{item.value}</a> : <p style={{ color: "var(--text-primary)", fontWeight: 500 }}>{item.value}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative z-10 mt-10">
                <p className="mb-4 font-semibold uppercase tracking-widest" style={{ color: "var(--text-muted)", fontSize: "0.7rem" }}>Connect with me</p>
                <div className="flex flex-wrap gap-2">
                  {socials.map((s) => (
                    <a key={s.platform} href={s.url} target="_blank" rel="noopener noreferrer"
                      className="flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-200 hover:-translate-y-1"
                      style={{ background: "rgba(108,99,255,0.12)", color: "var(--text-secondary)", border: "1px solid var(--border-default)", textDecoration: "none" }}
                      onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.color = "var(--brand-primary)"; el.style.borderColor = "var(--brand-primary)"; }}
                      onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.color = "var(--text-secondary)"; el.style.borderColor = "var(--border-default)"; }}>
                      <SocialIcon platform={s.platform} size={16} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: form */}
            <div className="p-10">
              {submitted ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 py-16 text-center">
                  <CheckCircle size={56} style={{ color: "var(--brand-secondary)" }} />
                  <h3 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>Message sent! 🎉</h3>
                  <p style={{ color: "var(--text-muted)" }}>I&apos;ll get back to you soon.</p>
                </div>
              ) : (
                <form id="contact-form" onSubmit={handleSubmit} className="flex flex-col gap-5 h-full">
                  <h3 className="font-bold mb-2" style={{ color: "var(--text-primary)", fontSize: "1.2rem" }}>Send a Message</h3>
                  {contactForm.map((field) => (
                    <div key={field.name} className="flex flex-col gap-1.5">
                      <label htmlFor={`cv3-${field.name}`} style={{ color: "var(--text-secondary)", fontSize: "0.875rem", fontWeight: 600 }}>{field.label}{field.required && <span style={{ color: "var(--brand-primary)", marginLeft: 2 }}>*</span>}</label>
                      {field.type === "textarea" ? (
                        <textarea id={`cv3-${field.name}`} name={field.name} placeholder={field.placeholder} required={field.required} rows={5} className="form-input" value={formData[field.name] ?? ""} onChange={(e) => handleChange(field.name, e.target.value)} />
                      ) : (
                        <input id={`cv3-${field.name}`} type={field.type} name={field.name} placeholder={field.placeholder} required={field.required} className="form-input" value={formData[field.name] ?? ""} onChange={(e) => handleChange(field.name, e.target.value)} />
                      )}
                    </div>
                  ))}
                  <button type="submit" className="btn-primary flex items-center justify-center gap-2 mt-auto"><Send size={16} />Send Message</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
