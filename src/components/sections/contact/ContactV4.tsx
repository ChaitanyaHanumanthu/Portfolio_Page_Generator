"use client";
import { useState, useRef, useEffect } from "react";
import siteData from "@/config/siteData";

export default function ContactV4() {
  const { contactForm } = siteData;
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [logs, setLogs] = useState<string[]>([
    "INITIATING SECURE CONTACT PROTOCOL...",
    "ESTABLISHING CONNECTION...",
    "CONNECTION SECURE.",
    "PLEASE INPUT REQUIRED DATA.",
    "---------------------------------"
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const [currentInput, setCurrentInput] = useState("");

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && currentInput.trim()) {
      e.preventDefault();
      
      const currentField = contactForm[step];
      
      setLogs(prev => [
        ...prev, 
        `> [${currentField.label.toUpperCase()}]: ${currentInput}`,
      ]);
      
      setFormData(prev => ({...prev, [currentField.name]: currentInput}));
      setCurrentInput("");
      
      if (step < contactForm.length - 1) {
        setStep(step + 1);
      } else {
        setStep(step + 1);
        setLogs(prev => [...prev, "PREPARING PAYLOAD...", "SENDING...", "MESSAGE TRANSMITTED SUCCESSFULLY."]);
        // Simulate real submit here
      }
    }
  };

  useEffect(() => {
    if (inputRef.current) inputRef.current.focus();
  }, [step]); // Focus input on step change

  return (
    <section id="contact" className="section-padding flex items-center justify-center font-mono overflow-hidden" style={{ minHeight: "100vh", background: "#050505" }}>
      <div className="w-full max-w-3xl p-8 border border-white/10 rounded overflow-hidden" style={{ background: "#0a0a0f", boxShadow: "0 0 40px rgba(0,0,0,1)" }}>
        
        {/* Terminal Header */}
        <div className="flex items-center gap-2 mb-6 pb-2 border-b border-white/5">
          <div className="w-2 h-2 rounded-full bg-red-500" />
          <div className="w-2 h-2 rounded-full bg-yellow-500" />
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <span className="text-[10px] uppercase tracking-widest text-white/30 ml-2">Secure CLI</span>
        </div>

        {/* Terminal History */}
        <div className="flex flex-col gap-2 text-sm md:text-base mb-6" style={{ color: "var(--brand-secondary)", textShadow: "0 0 5px rgba(34,211,238,0.3)" }}>
          {logs.map((log, i) => (
            <div key={i}>{log}</div>
          ))}
        </div>

        {/* Current Prompt */}
        {step < contactForm.length && (
          <div className="flex flex-col sm:flex-row gap-2 sm:items-center w-full">
            <span className="text-white/60 text-sm whitespace-nowrap">INPUT {contactForm[step].label.toUpperCase()}: </span>
            <input 
              ref={inputRef}
              type="text" 
              value={currentInput}
              onChange={(e) => setCurrentInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="bg-transparent border-none outline-none grow text-white"
              style={{ color: "var(--brand-primary)" }}
              autoFocus
            />
          </div>
        )}

      </div>
    </section>
  );
}
