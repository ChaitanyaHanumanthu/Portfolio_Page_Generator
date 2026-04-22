import siteData from "@/config/siteData";

export default function ResumeV4() {
  const { resume, experience, education } = siteData;

  const combinedTimeline = [
    ...experience.map(e => ({ type: "exp", date: e.startDate, title: e.role, subtitle: e.company, desc: e.highlights[0] })),
    ...education.map(e => ({ type: "edu", date: e.startDate, title: e.degree, subtitle: e.institution, desc: e.field }))
  ].sort((a, b) => parseInt(b.date) - parseInt(a.date)); // Very loose sort, assume dates have years, in production use proper dates

  return (
    <div className="min-h-screen py-12 px-4 flex justify-center overflow-hidden" style={{ background: "var(--bg-base)" }}>
      <div className="w-full max-w-4xl relative">
        
        {/* Holographic grid bg */}
        <div className="absolute inset-0 pointer-events-none opacity-30" style={{ backgroundImage: "linear-gradient(rgba(108,99,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(108,99,255,0.1) 1px, transparent 1px)", backgroundSize: "30px 30px", transform: "perspective(200px) rotateX(45deg) scale(2)", transformOrigin: "top" }} />

        <div className="text-center mb-16 relative z-10">
          <h1 className="text-3xl font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-secondary)]" style={{ textShadow: "0 0 20px rgba(108,99,255,0.5)" }}>Digital Trace</h1>
          <p className="text-sm mt-4 text-center mx-auto max-w-xl" style={{ color: "var(--text-muted)" }}>{resume.summary}</p>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-2xl px-4">
          <div className="absolute left-[30px] md:left-1/2 top-0 bottom-0 w-1 md:-translate-x-1/2 bg-gradient-to-b from-[var(--brand-primary)] via-[var(--brand-secondary)] to-transparent opacity-50" />
          
          {combinedTimeline.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <div key={idx} className={`relative flex items-center mb-12 ${isLeft ? "md:flex-row-reverse" : "md:flex-row"}`}>
                
                <div className="absolute left-[30px] md:left-1/2 transform -translate-x-1/2 shrink-0">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center bg-black border-2" style={{ borderColor: item.type === "exp" ? "var(--brand-primary)" : "var(--brand-secondary)", boxShadow: `0 0 15px ${item.type === "exp" ? "var(--brand-primary)" : "var(--brand-secondary)"}` }}>
                    <div className="w-2 h-2 rounded-full" style={{ background: item.type === "exp" ? "var(--brand-primary)" : "var(--brand-secondary)" }} />
                  </div>
                </div>

                <div className="hidden md:block w-1/2" />

                <div className={`ml-14 md:ml-0 md:w-1/2 ${isLeft ? "md:pr-10 text-left md:text-right" : "md:pl-10 text-left"}`}>
                  <p className="font-mono text-xs font-bold mb-1 tracking-widest" style={{ color: "var(--brand-primary)" }}>{item.date}</p>
                  <h3 className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>{item.title}</h3>
                  <p className="text-sm mt-1" style={{ color: item.type === "exp" ? "var(--brand-secondary)" : "var(--text-muted)" }}>{item.subtitle}</p>
                  <p className="text-xs mt-2 p-3 rounded bg-black/40 border" style={{ borderColor: "var(--border-default)", color: "var(--text-secondary)" }}>{item.desc}</p>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
