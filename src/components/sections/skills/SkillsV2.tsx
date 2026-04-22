import siteData from "@/config/siteData";

const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
  Frontend: { bg: "rgba(108,99,255,0.12)", text: "var(--brand-primary)", border: "rgba(108,99,255,0.3)" },
  Backend: { bg: "rgba(34,211,238,0.10)", text: "var(--brand-secondary)", border: "rgba(34,211,238,0.25)" },
  Database: { bg: "rgba(251,191,36,0.10)", text: "#fbbf24", border: "rgba(251,191,36,0.25)" },
  "DevOps & Tools": { bg: "rgba(52,211,153,0.10)", text: "#34d399", border: "rgba(52,211,153,0.25)" },
};

export default function SkillsV2() {
  const { skills } = siteData;

  return (
    <section id="skills" className="section-padding" style={{ background: "var(--bg-base)" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="section-label">My Toolkit</span>
          <h2 className="section-title mt-1" style={{ color: "var(--text-primary)" }}>Skills</h2>
          <p className="mt-3 max-w-xl mx-auto" style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>Everything I use to ship great products — colour-coded by discipline.</p>
        </div>

        <div className="glass-card p-8 md:p-12">
          <div className="flex flex-col gap-10">
            {skills.map((category) => {
              const color = categoryColors[category.category] ?? categoryColors["Frontend"];
              return (
                <div key={category.id}>
                  <div className="flex items-center gap-3 mb-5">
                    <span className="font-bold tracking-widest uppercase" style={{ fontSize: "0.7rem", color: color.text, letterSpacing: "0.18em" }}>{category.category}</span>
                    <div className="flex-grow h-px" style={{ background: `linear-gradient(90deg, ${color.border}, transparent)` }} />
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {category.skills.map((skill, i) => {
                      const size = i % 3 === 0 ? "1rem" : i % 3 === 1 ? "0.9rem" : "0.8rem";
                      return (
                        <span key={skill} className="transition-all duration-200 hover:-translate-y-1 cursor-default"
                          style={{ padding: "0.45rem 1rem", borderRadius: "9999px", background: color.bg, color: color.text, border: `1px solid ${color.border}`, fontSize: size, fontWeight: 600, whiteSpace: "nowrap" }}>
                          {skill}
                        </span>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
