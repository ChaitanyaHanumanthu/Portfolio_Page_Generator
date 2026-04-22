"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import siteData from "@/config/siteData";
import { SocialLink } from "@/types/portfolio";
import SocialIcon from "@/components/SocialIcon";



export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--bg-surface)",
        borderTop: "1px solid var(--border-default)",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Top row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          {/* Brand */}
          <div>
            <p className="text-2xl font-bold gradient-text">&lt;Chaitanya /&gt;</p>
            <p className="mt-1" style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
              {siteData.footer.tagline}
            </p>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-3">
            {siteData.socials.map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="flex items-center justify-center w-10 h-10 rounded-full transition-all duration-200"
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-default)",
                  color: "var(--text-secondary)",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "var(--brand-primary)";
                  (e.currentTarget as HTMLElement).style.color =
                    "var(--brand-primary)";
                  (e.currentTarget as HTMLElement).style.transform =
                    "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "var(--border-default)";
                  (e.currentTarget as HTMLElement).style.color =
                    "var(--text-secondary)";
                  (e.currentTarget as HTMLElement).style.transform =
                    "translateY(0)";
                }}
              >
                <SocialIcon platform={social.platform} size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6"
          style={{ borderTop: "1px solid var(--border-default)" }}
        >
          <p style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
            {siteData.footer.copyright}
          </p>

          <div className="flex items-center gap-6">
            <Link
              href="/resume"
              style={{
                color: "var(--text-muted)",
                fontSize: "0.85rem",
                textDecoration: "none",
              }}
              className="hover:text-white transition-colors duration-150"
            >
              Resume
            </Link>
            <button
              id="scroll-to-top"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-1.5 cursor-pointer border-0 bg-transparent"
              style={{ color: "var(--brand-primary)", fontSize: "0.85rem", fontWeight: 600 }}
            >
              <ArrowUp size={14} />
              Back to top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
