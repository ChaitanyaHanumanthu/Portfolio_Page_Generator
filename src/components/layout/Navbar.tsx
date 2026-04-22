"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import siteData from "@/config/siteData";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Update active section based on scroll position
      const sections = siteData.nav
        .filter((n) => n.href.startsWith("#"))
        .map((n) => n.href.slice(1));

      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleAnchorClick = (href: string) => {
    setMobileOpen(false);
    if (href.startsWith("#")) {
      const el = document.getElementById(href.slice(1));
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: isScrolled
          ? "rgba(13, 13, 20, 0.85)"
          : "transparent",
        backdropFilter: isScrolled ? "blur(20px)" : "none",
        borderBottom: isScrolled ? "1px solid var(--border-default)" : "none",
      }}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-bold gradient-text select-none"
          style={{ textDecoration: "none" }}
        >
          &lt;Chaitanya /&gt;
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {siteData.nav.map((item) =>
            item.href.startsWith("/") ? (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="btn-primary text-sm py-2 px-5"
                  style={{ textDecoration: "none" }}
                >
                  {item.label}
                </Link>
              </li>
            ) : (
              <li key={item.href}>
                <button
                  onClick={() => handleAnchorClick(item.href)}
                  className={`nav-link bg-transparent border-0 cursor-pointer ${
                    activeSection === item.href.slice(1) ? "active" : ""
                  }`}
                >
                  {item.label}
                </button>
              </li>
            )
          )}
        </ul>

        {/* Mobile hamburger */}
        <button
          id="mobile-menu-toggle"
          className="md:hidden p-2 rounded-lg border cursor-pointer"
          style={{
            background: "transparent",
            borderColor: "var(--border-glow)",
            color: "var(--text-primary)",
          }}
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          className="md:hidden px-6 pb-6 pt-2 flex flex-col gap-4"
          style={{
            background: "rgba(13, 13, 20, 0.95)",
            backdropFilter: "blur(20px)",
            borderBottom: "1px solid var(--border-default)",
          }}
        >
          {siteData.nav.map((item) =>
            item.href.startsWith("/") ? (
              <Link
                key={item.href}
                href={item.href}
                className="btn-primary text-center"
                style={{ textDecoration: "none" }}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ) : (
              <button
                key={item.href}
                onClick={() => handleAnchorClick(item.href)}
                className="nav-link bg-transparent border-0 cursor-pointer text-left py-1"
                style={{ fontSize: "1rem" }}
              >
                {item.label}
              </button>
            )
          )}
        </div>
      )}
    </header>
  );
}
