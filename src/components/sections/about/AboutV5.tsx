import Image from "next/image";
import siteData from "@/config/siteData";

export default function AboutV5() {
  const { about } = siteData;

  return (
    <section id="about" className="section-padding overflow-hidden relative" style={{ background: "var(--bg-base)" }}>
      {/* Horizontal flowing data ribbon */}
      <div className="absolute top-1/2 left-0 right-0 h-[300px] -translate-y-1/2 pointer-events-none opacity-30 flex items-center overflow-hidden z-0">
        <div className="flex w-[200%] animate-[slide_20s_linear_infinite]">
          {[...Array(10)].map((_, i) => (
             <div key={i} className="font-black text-8xl md:text-9xl uppercase px-8" style={{ color: "transparent", WebkitTextStroke: "1px var(--brand-secondary)", opacity: i % 2 === 0 ? 0.3 : 0.8 }}>
               {siteData.hero.name.replace(" ", "_")}
             </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Holographic Cards Layered */}
        <div className="relative h-[500px] w-full flex items-center justify-center">
          
          <div className="absolute w-[280px] h-[380px] rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10 p-6 shadow-2xl rotate-[-5deg] hover:rotate-[0deg] transition-transform duration-500 z-10">
            <div className="w-full h-[60%] rounded-xl overflow-hidden mb-4 relative" style={{ background: "var(--bg-card)" }}>
              {about.avatarImage ? (
                <Image src={about.avatarImage} alt="Avatar" width={300} height={300} className="object-cover w-full h-full grayscale brightness-150 contrast-125" style={{ mixBlendMode: "luminosity" }} />
              ) : (
                <div className="w-full h-full flex items-center justify-center font-black text-6xl text-white">{siteData.hero.name.charAt(0)}</div>
              )}
              <div className="absolute inset-0 border-[4px] border-white/10 rounded-xl pointer-events-none" />
            </div>
            <p className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--brand-primary)" }}>[ ID_PROFILE ]</p>
            <p className="font-bold text-xl mt-1 tracking-tight">{siteData.hero.name}</p>
          </div>

          <div className="absolute lg:bottom-10 lg:-right-10 w-[240px] h-[180px] rounded-2xl bg-black/80 backdrop-blur-3xl border p-6 z-20" style={{ borderColor: "var(--brand-secondary)", transform: "translateZ(50px) rotate(5deg)" }}>
            <p className="font-mono text-xs uppercase tracking-widest text-white/50 mb-2">Systems Online</p>
            <div className="flex gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-3xl font-black" style={{ color: "var(--brand-secondary)" }}>3+</span>
                <span className="text-[10px] uppercase text-white/50">Years</span>
              </div>
              <div className="w-[1px] h-full bg-white/10" />
              <div className="flex flex-col gap-1">
                <span className="text-3xl font-black" style={{ color: "var(--text-primary)" }}>20+</span>
                <span className="text-[10px] uppercase text-white/50">Projects</span>
              </div>
            </div>
          </div>

        </div>

        {/* Console Text Area */}
        <div className="p-8 rounded-2xl border" style={{ borderColor: "var(--border-default)", background: "rgba(0,0,0,0.5)", backdropFilter: "blur(10px)" }}>
           <div className="flex items-center gap-2 mb-6 pb-4 border-b border-white/5">
             <div className="w-2 h-2 rounded-full animate-pulse bg-green-500" />
             <span className="font-mono text-xs text-white/40 uppercase tracking-widest">ABOUT_ME.TXT</span>
           </div>
           
           <h2 className="text-3xl font-black mb-6 uppercase" style={{ color: "var(--text-primary)" }}>{about.title}</h2>
           
           <div className="font-mono text-sm leading-relaxed flex flex-col gap-5 text-white/70">
             {about.paragraphs.map((p, i) => (
                <p key={i} className="pl-4 border-l-2" style={{ borderColor: "var(--brand-primary)" }}>
                  {p.replace(/<[^>]+>/g, '')}
                </p>
             ))}
           </div>
        </div>

      </div>

      <style>{`@keyframes slide { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
    </section>
  );
}
