"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import siteData from "@/config/siteData";

export default function ContactSection() {
  const { contact, contactForm, socials } = siteData;
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, wire up to an API route / email service
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({});
  };

  const contactMetaItems = [
    { icon: <Mail size={18} />, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { icon: <Phone size={18} />, label: "Phone", value: contact.phone, href: contact.phone ? `tel:${contact.phone}` : undefined },
    { icon: <MapPin size={18} />, label: "Location", value: contact.location },
    { icon: <Clock size={18} />, label: "Availability", value: contact.availability },
  ].filter((item) => item.value);

  return (
    <section
      id="contact"
      className="section-padding"
      style={{ background: "var(--bg-surface)" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="section-label">Let&apos;s Talk</span>
          <h2 className="section-title mt-1" style={{ color: "var(--text-primary)" }}>
            Get in Touch
          </h2>
          <p
            className="mt-3 max-w-xl mx-auto"
            style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}
          >
            Have a project in mind? Want to collaborate? Or just want to say hi? I&apos;m all ears.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left — contact info */}
          <div className="flex flex-col gap-6">
            {/* Info cards */}
            {contactMetaItems.map((item) => (
              <div key={item.label} className="glass-card p-5 flex items-center gap-4">
                <div
                  className="flex items-center justify-center flex-shrink-0 w-10 h-10 rounded-xl"
                  style={{ background: "rgba(108,99,255,0.15)", color: "var(--brand-primary)" }}
                >
                  {item.icon}
                </div>
                <div>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.75rem", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 600 }}>
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      style={{ color: "var(--text-primary)", textDecoration: "none", fontWeight: 500 }}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p style={{ color: "var(--text-primary)", fontWeight: 500 }}>{item.value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Social links */}
            <div>
              <p
                className="mb-3 font-semibold uppercase tracking-widest"
                style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}
              >
                Find me on
              </p>
              <div className="flex flex-wrap gap-3">
                {socials.map((s) => (
                  <a
                    key={s.platform}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: "none" }}
                  >
                    <span
                      className="skill-badge"
                      style={{ cursor: "pointer" }}
                    >
                      {s.label}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div className="glass-card p-6 md:p-8">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full gap-4 py-12 text-center">
                <CheckCircle size={56} style={{ color: "var(--brand-secondary)" }} />
                <h3 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>
                  Message sent! 🎉
                </h3>
                <p style={{ color: "var(--text-muted)" }}>
                  Thanks for reaching out. I&apos;ll get back to you soon.
                </p>
              </div>
            ) : (
              <form id="contact-form" onSubmit={handleSubmit} className="flex flex-col gap-5">
                {contactForm.map((field) => (
                  <div key={field.name} className="flex flex-col gap-1.5">
                    <label
                      htmlFor={`contact-${field.name}`}
                      style={{ color: "var(--text-secondary)", fontSize: "0.875rem", fontWeight: 600 }}
                    >
                      {field.label}
                      {field.required && (
                        <span style={{ color: "var(--brand-primary)", marginLeft: 2 }}>*</span>
                      )}
                    </label>

                    {field.type === "textarea" ? (
                      <textarea
                        id={`contact-${field.name}`}
                        name={field.name}
                        placeholder={field.placeholder}
                        required={field.required}
                        rows={5}
                        className="form-input"
                        value={formData[field.name] ?? ""}
                        onChange={(e) => handleChange(field.name, e.target.value)}
                      />
                    ) : (
                      <input
                        id={`contact-${field.name}`}
                        type={field.type}
                        name={field.name}
                        placeholder={field.placeholder}
                        required={field.required}
                        className="form-input"
                        value={formData[field.name] ?? ""}
                        onChange={(e) => handleChange(field.name, e.target.value)}
                      />
                    )}
                  </div>
                ))}

                <button
                  id="contact-submit"
                  type="submit"
                  className="btn-primary flex items-center justify-center gap-2 mt-2"
                >
                  <Send size={16} />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
