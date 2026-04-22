"use client";

import { ArrowLeft, Download } from "lucide-react";
import Link from "next/link";

export default function ResumeToolbar() {
  return (
    <div
      id="resume-toolbar"
      className="no-print sticky top-0 z-50 flex items-center justify-between px-6 py-3"
      style={{
        background: "rgba(13,13,20,0.9)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid var(--border-default)",
      }}
    >
      <Link
        href="/"
        className="flex items-center gap-2 text-sm"
        style={{ color: "var(--text-secondary)", textDecoration: "none" }}
      >
        <ArrowLeft size={16} />
        Back to Portfolio
      </Link>

      <button
        id="resume-print-btn"
        onClick={() => window.print()}
        className="btn-primary flex items-center gap-2"
        style={{ padding: "0.55rem 1.2rem", fontSize: "0.875rem" }}
      >
        <Download size={14} />
        Download / Print
      </button>
    </div>
  );
}
