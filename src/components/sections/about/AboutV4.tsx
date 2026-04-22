import Image from "next/image";
import siteData from "@/config/siteData";

export default function AboutV4() {
  const { about } = siteData;

  return (
    <section id="about" className="section-padding overflow-hidden relative" style={{ background: "var(--bg-surface)" }}>
      {/* Hex background pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-5" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='100' viewBox='0 0 60 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l25.98 15v30L30 60 4.02 45V15z' fill='none' stroke='white' stroke-width='1'/%3E%3C/svg%3E")`, backgroundSize: "120px 200px" }} />

      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Hex Mesh Visual */}
        <div className="flex justify-center relative h-[400px]">
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[300px] flex items-center justify-center overflow-hidden z-20" style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)", border: "2px solid var(--brand-secondary)", boxShadow: "0 0 30px var(--brand-secondary)" }}>
            {about.avatarImage ? (
               <Image src={about.avatarImage} alt="Avatar" width={300} height={350} className="object-cover w-full h-full opacity-80" />
            ) : (
               <div className="w-full h-full flex items-center justify-center font-black text-6xl bg-black text-white">{siteData.hero.name.charAt(0)}</div>
            )}
          </div>

          <div className="absolute top-[20%] left-[10%] w-[120px] h-[140px] flex flex-col items-center justify-center bg-black/60 backdrop-blur z-10 border" style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)", borderColor: "var(--brand-primary)", boxShadow: "0 0 20px var(--brand-primary)" }}>
            <span className="font-black text-xl gradient-text">3+</span>
            <span className="text-[9px] uppercase tracking-widest text-white/50">Years</span>
          </div>

          <div className="absolute bottom-[10%] right-[10%] w-[140px] h-[160px] flex flex-col items-center justify-center bg-black/60 backdrop-blur z-10 border" style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)", borderColor: "var(--brand-secondary)", boxShadow: "0 0 20px var(--brand-secondary)" }}>
            <span className="font-black text-2xl" style={{ color: "var(--brand-secondary)" }}>20+</span>
            <span className="text-[9px] uppercase tracking-widest text-white/50">Projects</span>
          </div>

        </div>

        {/* Text Area */}
        <div>
           <div className="inline-block px-3 py-1 border rounded-lg font-mono text-[10px] tracking-widest uppercase mb-4" style={{ borderColor: "var(--brand-primary)", color: "var(--brand-primary)" }}>Who I am</div>
           <h2 className="text-4xl md:text-5xl font-black mb-6 uppercase" style={{ color: "var(--text-primary)" }}>{about.title}</h2>
           <div className="flex flex-col gap-4 font-mono text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
             {about.paragraphs.map((p, i) => <p key={i}>&gt; {p.replace(/<[^>]+>/g, '')}</p>)}
           </div>
        </div>

      </div>
    </section>
  );
}
