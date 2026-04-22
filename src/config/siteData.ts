import { SiteData } from "@/types/portfolio";

const siteData: SiteData = {
  // ─── META ───────────────────────────────────────────────────────────────
  meta: {
    title: "Chaitanya | Full Stack Web Developer",
    description:
      "Portfolio of Chaitanya — a passionate Full Stack Web Developer crafting performant, beautiful, and scalable web applications.",
    url: "https://chaitanya.dev",
  },

  // ─── NAVIGATION ─────────────────────────────────────────────────────────
  nav: [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Education", href: "#education" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
    { label: "Resume", href: "/resume" },
  ],

  // ─── HERO ───────────────────────────────────────────────────────────────
  hero: {
    greeting: "Hello, I'm",
    name: "Chaitanya",
    roles: [
      "Full Stack Web Developer",
      "React Specialist",
      "Next.js Enthusiast",
      "UI/UX Thinker",
    ],
    tagline:
      "I build performant, pixel-perfect web experiences that live at the intersection of design and engineering.",
    ctaPrimary: { label: "View My Work", href: "#experience" },
    ctaSecondary: { label: "Get in Touch", href: "#contact" },
  },

  about: {
    title: "About Me",
    paragraphs: [
      "I'm a Full Stack Web Developer who loves turning complex problems into elegant, intuitive interfaces. With a strong foundation in both front-end and back-end technologies, I enjoy building products that users love — from the database all the way to the pixel.",
      "When I'm not coding, you'll find me exploring new frameworks, contributing to open-source projects, or sketching UI ideas on a whiteboard. I believe great software is built at the intersection of empathy, craft, and relentless curiosity.",
      "I'm currently exploring the latest in React Server Components, edge computing, and AI-assisted development tools. Always learning, always shipping.",
    ],
    highlightWords: [
      "Full Stack Web Developer",
      "elegant",
      "intuitive",
      "empathy",
      "craft",
      "curiosity",
    ],
    avatarImage: "/images/avatar.png",
  },

  // ─── EDUCATION ──────────────────────────────────────────────────────────
  education: [
    {
      id: "edu-1",
      institution: "Indian Institute of Technology, Delhi",
      degree: "Bachelor of Technology",
      field: "Computer Science & Engineering",
      startDate: "Aug 2019",
      endDate: "May 2023",
      description:
        "Focused on algorithms, data structures, and software engineering. Led the college web-dev club and won multiple hackathons.",
      gpa: "9.1 / 10",
      location: "New Delhi, India",
    },
    {
      id: "edu-2",
      institution: "Delhi Public School, R.K. Puram",
      degree: "Higher Secondary (XII)",
      field: "Science — PCM with Computer Science",
      startDate: "Apr 2017",
      endDate: "Mar 2019",
      description:
        "Scored 96% in CBSE board examinations. Represented the school at national-level science olympiads.",
      location: "New Delhi, India",
    },
  ],

  // ─── EXPERIENCE ─────────────────────────────────────────────────────────
  experience: [
    {
      id: "exp-1",
      company: "Vercel",
      role: "Software Engineer — Frontend",
      startDate: "Jun 2023",
      endDate: "Present",
      location: "Remote",
      description:
        "Building the future of the web with the Next.js core team. Focused on developer experience, performance, and design systems.",
      highlights: [
        "Shipped critical improvements to the Next.js App Router, reducing cold-start times by 35%.",
        "Designed and implemented an internal design system adopted by 8 product teams.",
        "Authored RFCs for streaming metadata and partial pre-rendering.",
      ],
      technologies: ["Next.js", "React", "TypeScript", "Vercel Edge", "Figma"],
    },
    {
      id: "exp-2",
      company: "Razorpay",
      role: "Full Stack Developer Intern",
      startDate: "Jan 2023",
      endDate: "May 2023",
      location: "Bangalore, India",
      description:
        "Worked on Razorpay's merchant dashboard, handling high-throughput payment data visualization and real-time notifications.",
      highlights: [
        "Built a real-time transaction monitoring dashboard serving 500k+ merchants.",
        "Reduced API response time by 40% through query optimization and caching.",
        "Implemented A/B testing framework that increased checkout conversion by 12%.",
      ],
      technologies: ["React", "Node.js", "PostgreSQL", "Redis", "Docker"],
    },
    {
      id: "exp-3",
      company: "Google Summer of Code",
      role: "Open Source Contributor",
      startDate: "May 2022",
      endDate: "Aug 2022",
      location: "Remote",
      description:
        "Contributed to a major open-source organization, building accessibility tooling for React component libraries.",
      highlights: [
        "Developed an automated accessibility audit tool for React component libraries.",
        "Contributions merged into core — impacting 10k+ downstream projects.",
        "Published technical blog posts with 15k+ views across the community.",
      ],
      technologies: ["React", "TypeScript", "Jest", "Axe-core", "GitHub Actions"],
    },
    {
      id: "exp-4",
      company: "Freelance",
      role: "Frontend Developer",
      startDate: "Aug 2021",
      endDate: "May 2022",
      location: "Remote",
      description:
        "Partnered with design agencies and early-stage startups to build high-performance marketing websites and MVPs.",
      highlights: [
        "Built 10+ responsive websites using Next.js, Framer Motion, and Tailwind CSS.",
        "Integrated headless CMS solutions (Sanity, Contentful) for client content management.",
        "Achieved 95+ Lighthouse performance scores across all delivered projects.",
      ],
      technologies: ["Next.js", "Tailwind CSS", "Framer Motion", "Sanity"],
    },
  ],

  // ─── SKILLS ─────────────────────────────────────────────────────────────
  skills: [
    {
      id: "sk-1",
      category: "Frontend",
      icon: "monitor",
      skills: [
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "HTML5",
        "CSS3",
        "Framer Motion",
        "GSAP",
      ],
    },
    {
      id: "sk-2",
      category: "Backend",
      icon: "server",
      skills: [
        "Node.js",
        "Express",
        "Python",
        "Django",
        "REST APIs",
        "GraphQL",
        "WebSockets",
      ],
    },
    {
      id: "sk-3",
      category: "Database",
      icon: "database",
      skills: [
        "PostgreSQL",
        "MongoDB",
        "Redis",
        "Prisma",
        "Drizzle ORM",
        "Supabase",
      ],
    },
    {
      id: "sk-4",
      category: "DevOps & Tools",
      icon: "wrench",
      skills: [
        "Git",
        "Docker",
        "CI/CD",
        "Vercel",
        "AWS",
        "Linux",
        "Figma",
        "VS Code",
      ],
    },
  ],

  // ─── CONTACT ────────────────────────────────────────────────────────────
  contact: {
    email: "hello@chaitanya.dev",
    phone: "+91 98765 43210",
    location: "New Delhi, India",
    availability: "Open to full-time & freelance opportunities",
  },

  contactForm: [
    {
      name: "name",
      label: "Your Name",
      type: "text",
      placeholder: "John Doe",
      required: true,
    },
    {
      name: "email",
      label: "Your Email",
      type: "email",
      placeholder: "john@example.com",
      required: true,
    },
    {
      name: "message",
      label: "Message",
      type: "textarea",
      placeholder: "Hey Chaitanya, I'd love to chat about…",
      required: true,
    },
  ],

  // ─── SOCIALS ────────────────────────────────────────────────────────────
  socials: [
    {
      platform: "github",
      label: "GitHub",
      url: "https://github.com/chaitanya",
    },
    {
      platform: "linkedin",
      label: "LinkedIn",
      url: "https://linkedin.com/in/chaitanya",
    },
    {
      platform: "instagram",
      label: "@devReacts",
      url: "https://instagram.com/devReacts",
    },
    {
      platform: "twitter",
      label: "Twitter",
      url: "https://twitter.com/chaitanya_dev",
    },
    {
      platform: "email",
      label: "Email",
      url: "mailto:hello@chaitanya.dev",
    },
  ],

  // ─── FOOTER ─────────────────────────────────────────────────────────────
  footer: {
    copyright: `© ${new Date().getFullYear()} Chaitanya. All rights reserved.`,
    tagline: "Designed & built with ❤️ and Next.js",
  },

  // ─── RESUME EXTRAS ──────────────────────────────────────────────────────
  resume: {
    summary:
      "Results-driven Full Stack Web Developer with 3+ years of experience shipping production-grade web applications. Proficient in React, Next.js, Node.js, and cloud infrastructure. Passionate about developer experience, performance optimization, and beautiful UI.",
    interests: [
      "Open Source",
      "System Design",
      "UI/UX",
      "AI & ML",
      "Technical Writing",
    ],
    languages: [
      { language: "English", proficiency: "Professional" },
      { language: "Hindi", proficiency: "Native" },
    ],
    certifications: [
      {
        name: "AWS Certified Cloud Practitioner",
        issuer: "Amazon Web Services",
        date: "2023",
      },
      {
        name: "Meta Front-End Developer Professional Certificate",
        issuer: "Meta / Coursera",
        date: "2022",
      },
    ],
  },

  // ─── LAYOUT VARIANTS ──────────────────────────────────────────────────────────────
  // ✨ Change any value to "v1" through "v6" to instantly swap section designs.
  // This is the ONLY place you ever need to touch to change layouts.
  layout: {
    hero:       "v1",
    about:      "v6",
    experience: "v6", //v2 needs to change
    education:  "v6",
    skills:     "v6",
    contact:    "v6", //v2 needs to change
    resume:     "v6",
  },
};

export default siteData;
