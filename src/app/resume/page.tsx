import type { Metadata } from "next";
import siteData from "@/config/siteData";
import ResumeToolbar from "@/components/ResumeToolbar";
import ResumeSection from "@/components/sections/ResumeSection";

export const metadata: Metadata = {
  title: `Resume — ${siteData.meta.title}`,
  description: `Professional resume of ${siteData.hero.name} — ${siteData.hero.roles[0]}`,
};

export default function ResumePage() {
  return (
    <>
      <ResumeToolbar />
      <ResumeSection />
    </>
  );
}
