// ─── Portfolio Type Definitions ─────────────────────────────────────────────
// Single source of truth for the shape of all portfolio data.
// Every component imports from here — no ad-hoc typing allowed.

// ─── Variant System ──────────────────────────────────────────────────────────
// Change the variant key in siteData.ts → layout to switch section designs.
export type SectionVariant = "v1" | "v2" | "v3" | "v4" | "v5" | "v6";

export interface LayoutConfig {
  hero:       SectionVariant;
  about:      SectionVariant;
  experience: SectionVariant;
  education:  SectionVariant;
  skills:     SectionVariant;
  contact:    SectionVariant;
  resume:     SectionVariant;
  projects:   SectionVariant;
  certifications: SectionVariant;
}

export interface SocialLink {
  platform: "github" | "linkedin" | "instagram" | "twitter" | "email" | "website";
  label: string;
  url: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface HeroData {
  greeting: string;
  name: string;
  roles: string[];
  tagline: string;
  ctaPrimary: { label: string; href: string };
  ctaSecondary: { label: string; href: string };
}

export interface AboutData {
  title: string;
  paragraphs: string[];
  highlightWords: string[];
  avatarImage?: string;
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  description: string;
  gpa?: string;
  location: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  location: string;
  description: string;
  highlights: string[];
  technologies: string[];
}

export interface SkillCategory {
  id: string;
  category: string;
  icon: string;
  skills: string[];
}

export interface ProjectEntry {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  link?: string;
  github?: string;
  year: string;
}

export interface CertificationFullEntry {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url?: string;
  image?: string;
  skills?: string[];
}

export interface ContactInfo {
  email: string;
  phone?: string;
  location: string;
  availability: string;
}

export interface ContactFormField {
  name: string;
  label: string;
  type: "text" | "email" | "textarea";
  placeholder: string;
  required: boolean;
}

export interface FooterData {
  copyright: string;
  tagline: string;
}

export interface ResumeData {
  summary: string;
  interests: string[];
  languages: { language: string; proficiency: string }[];
  certifications: { name: string; issuer: string; date: string }[];
}

export interface SiteData {
  meta: {
    title: string;
    description: string;
    url: string;
    ogImage?: string;
  };
  nav: NavItem[];
  hero: HeroData;
  about: AboutData;
  education: EducationEntry[];
  experience: ExperienceEntry[];
  skills: SkillCategory[];
  projects: ProjectEntry[];
  certifications: CertificationFullEntry[];
  contact: ContactInfo;
  contactForm: ContactFormField[];
  socials: SocialLink[];
  footer: FooterData;
  resume: ResumeData;
  /** Controls which design variant renders for each section.
   *  Change any value to "v1" | "v2" | "v3" to switch designs.
   */
  layout: LayoutConfig;
}
