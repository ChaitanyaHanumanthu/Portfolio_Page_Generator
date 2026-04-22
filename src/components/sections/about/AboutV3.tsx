import Image from "next/image";
import siteData from "@/config/siteData";

function highlightText(text: string, words: string[]) {
  let result = text;
  words.forEach((word) => {
    result = result.replace(new RegExp(`(${word})`, "gi"), `<mark>$1</mark>`);
  });
  return result;
}

export default function AboutV3() {
  const { about } = siteData;

  return (
    <section id="about" className="section-padding" style={{ background: "var(--bg-surface)" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="section-label">Who I am</span>
          <h2 className="section-title mt-1" style={{ color: "var(--text-primary)" }}>{about.title}</h2>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" style={{ gridTemplateRows: "auto" }}>

          {/* Tile 1: Avatar — large, spans 1 col 2 rows */}
          <div className="glass-card relative overflow-hidden flex flex-col items-center justify-center sm:row-span-2 p-8 gap-4" style={{ minHeight: 320 }}>
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 30%, rgba(108,99,255,0.15) 0%, transparent 60%)", pointerEvents: "none" }} />
            <div className="relative overflow-hidden rounded-full z-10" style={{ width: 140, height: 140, border: "2px solid var(--border-glow)", boxShadow: "var(--glow-primary)" }}>
              {about.avatarImage ? (
                <Image src={about.avatarImage} alt={about.title} width={140} height={140} className="object-cover" style={{ width: "100%", height: "100%" }} />
              ) : (
                <div className="w-full h-full flex items-center justify-center gradient-text font-black" style={{ background: "var(--bg-card)", fontSize: "3.5rem" }}>
                  {siteData.hero.name.charAt(0)}
                </div>
              )}
            </div>
            <div className="text-center z-10">
              <p className="font-bold text-lg" style={{ color: "var(--text-primary)" }}>{siteData.hero.name}</p>
              <p className="gradient-text font-semibold text-sm">{siteData.hero.roles[0]}</p>
              <p style={{ color: "var(--text-muted)", fontSize: "0.8rem", marginTop: 4 }}>{siteData.contact.location}</p>
            </div>
            <div className="flex flex-wrap justify-center gap-2 z-10">
              {siteData.hero.roles.slice(1).map((r) => (
                <span key={r} className="skill-badge" style={{ fontSize: "0.65rem", padding: "0.2rem 0.6rem" }}>{r}</span>
              ))}
            </div>
          </div>

          {/* Tile 2: First paragraph */}
          <div className="glass-card p-7 flex flex-col justify-center relative overflow-hidden">
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "var(--gradient-hero)" }} />
            <p style={{ color: "var(--text-secondary)", lineHeight: "1.8", fontSize: "0.95rem" }} dangerouslySetInnerHTML={{ __html: highlightText(about.paragraphs[0], about.highlightWords) }} />
          </div>

          {/* Tile 3: Stats (2 cells in a mini-grid) */}
          <div className="glass-card p-7 grid grid-cols-2 gap-4">
            {[{ v: "3+", l: "Years exp." }, { v: "20+", l: "Projects" }, { v: "10k+", l: "Reach" }, { v: "50+", l: "OSS PRs" }].map((s) => (
              <div key={s.l} className="flex flex-col gap-1">
                <p className="font-black gradient-text" style={{ fontSize: "1.8rem", lineHeight: 1.1 }}>{s.v}</p>
                <p style={{ color: "var(--text-muted)", fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>{s.l}</p>
              </div>
            ))}
          </div>

          {/* Tile 4: Second paragraph — spans 2 cols */}
          <div className="glass-card p-7 lg:col-span-2 flex flex-col justify-center relative overflow-hidden">
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "linear-gradient(90deg, var(--brand-secondary), var(--brand-primary))" }} />
            <p style={{ color: "var(--text-secondary)", lineHeight: "1.8", fontSize: "0.95rem" }} dangerouslySetInnerHTML={{ __html: highlightText(about.paragraphs[1] ?? about.paragraphs[0], about.highlightWords) }} />
            {about.paragraphs[2] && (
              <p style={{ color: "var(--text-muted)", lineHeight: "1.7", fontSize: "0.88rem", marginTop: 12 }} dangerouslySetInnerHTML={{ __html: highlightText(about.paragraphs[2], about.highlightWords) }} />
            )}
          </div>
        </div>
      </div>
      <style>{`mark { background: transparent; color: var(--brand-secondary); font-weight: 600; }`}</style>
    </section>
  );
}
