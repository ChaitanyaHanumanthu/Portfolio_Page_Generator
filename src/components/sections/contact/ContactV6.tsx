"use client";
import { useState, useEffect } from "react";
import siteData from "@/config/siteData";
import { ShieldAlert, Lock, Unlock } from "lucide-react";

export default function ContactV6() {
  const { contactForm } = siteData;
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [encryptionStatus, setEncryptionStatus] = useState<"establishing" | "secure" | "sending" | "sent">("establishing");
  const [hexBg, setHexBg] = useState("");

  const handleChange = (name: string, value: string) => setFormData(prev => ({...prev, [name]: value}));
  
  const handleSubmit = (e: React.FormEvent) => { 
    e.preventDefault(); 
    setEncryptionStatus("sending");
    setTimeout(() => setEncryptionStatus("sent"), 3000);
  };

  useEffect(() => {
    setTimeout(() => { setEncryptionStatus("secure") }, 2000);
    // Matrix bg effect
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*";
    const int = setInterval(() => {
       const str = Array.from({length: 100}).map(() => chars[Math.floor(Math.random() * chars.length)]).join(" ");
       setHexBg(str);
    }, 100);
    return () => clearInterval(int);
  }, []);

  return (
    <section id="contact" className="section-padding relative overflow-hidden" style={{ minHeight: "100vh", background: "#000" }}>
      
      {/* Encrypted Background */}
      <div className="absolute inset-0 overflow-hidden opacity-[0.03] font-mono text-[10px] text-green-500 break-words pointer-events-none p-4" style={{ lineHeight: 1 }}>
         {hexBg}
      </div>

      <div className="max-w-3xl mx-auto px-6 relative z-10 flex flex-col items-center pt-10">
        
        {/* Shield Icon Context */}
        <div className="w-20 h-20 rounded-full border-2 flex items-center justify-center mb-6 transition-all duration-500" style={{ borderColor: encryptionStatus === "secure" ? "var(--brand-secondary)" : encryptionStatus === "sent" ? "var(--brand-primary)" : "red" }}>
          {encryptionStatus === "secure" ? <Lock size={30} style={{ color: "var(--brand-secondary)" }} /> : 
           encryptionStatus === "sent" ? <Unlock size={30} style={{ color: "var(--brand-primary)" }} /> :
           <ShieldAlert size={30} className="text-red-500 animate-pulse" />}
        </div>
        
        <h2 className="font-mono text-2xl md:text-3xl font-black tracking-widest uppercase mb-1 text-center" style={{ color: "white" }}>Secure Channel</h2>
        <p className="font-mono text-[10px] tracking-widest uppercase mb-12 text-center" style={{ color: encryptionStatus === "secure" ? "var(--brand-secondary)" : "red" }}>
          {encryptionStatus === "establishing" && "Negotiating RSA handshake..."}
          {encryptionStatus === "secure" && "End-to-End Encryption Enabled"}
          {encryptionStatus === "sending" && "Encrypting envelope..."}
          {encryptionStatus === "sent" && "Transmission completely successful."}
        </p>

        {encryptionStatus === "sent" ? (
          <div className="p-8 border border-white/20 bg-white/5 rounded-lg text-center w-full">
            <h3 className="font-mono text-xl text-white mb-2">Message Delivered</h3>
            <p className="font-mono text-sm text-white/50">Your transmission has been securely logged.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="w-full flex flex-col gap-6 p-8 border" style={{ borderColor: "rgba(255,255,255,0.1)", background: "rgba(0,0,0,0.8)", borderRadius: "8px" }}>
             {contactForm.map(f => (
               <div key={f.name}>
                 <label className="font-mono text-[10px] uppercase tracking-widest text-white/50 mb-2 block">&gt; {f.label}</label>
                 {f.type === "textarea" ? (
                   <textarea rows={4} required={f.required} onChange={e => handleChange(f.name, e.target.value)} className="w-full bg-transparent border-b outline-none font-mono text-sm text-white focus:border-white transition-colors py-2 resize-none" style={{ borderColor: "rgba(255,255,255,0.2)" }} />
                 ) : (
                   <input type={f.type} required={f.required} onChange={e => handleChange(f.name, e.target.value)} className="w-full bg-transparent border-b outline-none font-mono text-sm text-white focus:border-white transition-colors py-2" style={{ borderColor: "rgba(255,255,255,0.2)" }} />
                 )}
               </div>
             ))}
             <button disabled={encryptionStatus !== "secure"} className="mt-4 py-4 border font-mono font-bold uppercase tracking-widest text-xs transition-colors disabled:opacity-50" style={{ borderColor: "var(--brand-primary)", color: "var(--brand-primary)", background: "rgba(108,99,255,0.1)" }}>
               {encryptionStatus === "secure" ? "Encrypt & Send" : "Awaiting Security Lock..."}
             </button>
          </form>
        )}

      </div>
    </section>
  );
}
