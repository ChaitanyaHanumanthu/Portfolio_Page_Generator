import Image from "next/image";
import siteData from "@/config/siteData";

function highlightText(text: string, words: string[]) {
  let result = text;
  words.forEach((word) => {
    result = result.replace(new RegExp(`(${word})`, "gi"), `<mark>$1</mark>`);
  });
  return result;
}

const stats = [
  { label: "Years exp.", value: "3+" },
  { label: "Projects done", value: "20+" },
  { label: "Community reach", value: "10k+" },
  { label: "Open source PRs", value: "50+" },
];

export default function AboutV2() {
  const { about } = siteData;

  return (
    <section id="about" className="section-padding" style={{ background: "var(--bg-surface)" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="section-label">Who I am</span>
          <h2 className="section-title mt-1" style={{ color: "var(--text-primary)" }}>{about.title}</h2>
        </div>

        {/* Horizontal layout card */}
        <div className="glass-card p-8 md:p-12 overflow-hidden relative">
          {/* Background glow */}
          <div className="absolute top-0 left-0 pointer-events-none" style={{ width: 300, height: 300, background: "radial-gradient(circle, rgba(108,99,255,0.1) 0%, transparent 70%)", borderRadius: "50%" }} />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center relative z-10">
            {/* Avatar column */}
            <div className="flex flex-col items-center gap-4">
              <div className="relative overflow-hidden rounded-2xl" style={{ width: 180, height: 180, border: "2px solid var(--border-glow)", boxShadow: "var(--glow-primary)" }}>
                {about.avatarImage ? (
                  <Image src={about.avatarImage} alt={about.title} width={180} height={180} className="object-cover" style={{ width: "100%", height: "100%" }} />
                ) : (
                  <div className="w-full h-full flex items-center justify-center gradient-text font-black" style={{ background: "var(--bg-card)", fontSize: "4rem" }}>
                    {siteData.hero.name.charAt(0)}
                  </div>
                )}
              </div>
              <div className="text-center">
                <p className="font-bold" style={{ color: "var(--text-primary)", fontSize: "1.1rem" }}>{siteData.hero.name}</p>
                <p style={{ color: "var(--brand-primary)", fontSize: "0.85rem" }}>{siteData.hero.roles[0]}</p>
              </div>
            </div>

            {/* Paragraph column */}
            <div className="md:col-span-2 flex flex-col gap-4">
              {about.paragraphs.map((para, i) => (
                <p key={i} dangerouslySetInnerHTML={{ __html: highlightText(para, about.highlightWords) }} style={{ color: "var(--text-secondary)", lineHeight: "1.8", fontSize: "0.95rem" }} />
              ))}
            </div>
          </div>

          {/* Stats bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10 pt-10 relative z-10" style={{ borderTop: "1px solid var(--border-default)" }}>
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-black gradient-text" style={{ fontSize: "2rem", lineHeight: 1.1 }}>{stat.value}</p>
                <p style={{ color: "var(--text-muted)", fontSize: "0.78rem", letterSpacing: "0.08em", textTransform: "uppercase", marginTop: 4 }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`mark { background: transparent; color: var(--brand-secondary); font-weight: 600; }`}</style>
    </section>
  );
}
