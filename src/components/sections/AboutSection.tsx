import Image from "next/image";
import siteData from "@/config/siteData";

export default function AboutSection() {
  const { about } = siteData;

  // Highlight key words in the paragraph text
  const highlightText = (text: string) => {
    let result = text;
    about.highlightWords.forEach((word) => {
      result = result.replace(
        new RegExp(`(${word})`, "gi"),
        `<mark>$1</mark>`
      );
    });
    return result;
  };

  return (
    <section
      id="about"
      className="section-padding"
      style={{ background: "var(--bg-surface)" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Decorative avatar block */}
          <div className="relative flex items-center justify-center order-2 lg:order-1">
            {/* Orbit ring */}
            <div
              className="absolute rounded-full"
              style={{
                width: 340,
                height: 340,
                border: "1px dashed var(--border-glow)",
                animation: "spin 20s linear infinite",
              }}
            />
            {/* Avatar card */}
            <div
              className="relative z-10 glass-card flex items-center justify-center overflow-hidden"
              style={{ width: 240, height: 240, borderRadius: "50%" }}
            >
              {about.avatarImage ? (
                <Image
                  src={about.avatarImage}
                  alt={about.title}
                  width={240}
                  height={240}
                  className="rounded-full object-cover"
                  style={{ width: "100%", height: "100%", borderRadius: "50%" }}
                />
              ) : (
                <div
                  className="flex items-center justify-center rounded-full gradient-text font-black select-none"
                  style={{
                    width: 200,
                    height: 200,
                    background: "var(--bg-card)",
                    fontSize: "5rem",
                    borderRadius: "50%",
                  }}
                >
                  C
                </div>
              )}
            </div>

            {/* Stat pills */}
            <div
              className="absolute top-0 right-0 glass-card px-4 py-3 text-center"
              style={{ borderRadius: "var(--radius-md)", minWidth: 100 }}
            >
              <p className="text-2xl font-bold gradient-text">3+</p>
              <p style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Years exp.</p>
            </div>
            <div
              className="absolute bottom-0 left-0 glass-card px-4 py-3 text-center"
              style={{ borderRadius: "var(--radius-md)", minWidth: 100 }}
            >
              <p className="text-2xl font-bold gradient-text">20+</p>
              <p style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Projects</p>
            </div>
          </div>

          {/* Text content */}
          <div className="order-1 lg:order-2">
            <span className="section-label">Who I am</span>
            <h2 className="section-title mt-1 mb-6" style={{ color: "var(--text-primary)" }}>
              {about.title}
            </h2>

            <div className="flex flex-col gap-5">
              {about.paragraphs.map((para, i) => (
                <p
                  key={i}
                  dangerouslySetInnerHTML={{ __html: highlightText(para) }}
                  style={{
                    color: "var(--text-secondary)",
                    lineHeight: "1.85",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Inline style for highlighted words and spin animation */}
      <style>{`
        mark {
          background: transparent;
          color: var(--brand-secondary);
          font-weight: 600;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
