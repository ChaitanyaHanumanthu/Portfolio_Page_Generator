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
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Certifications", href: "#certifications" },
    { label: "Education", href: "#education" },
    { label: "Resume", href: "/resume" },
    { label: "Contact", href: "#contact" },
  ],

  // ─── HERO ───────────────────────────────────────────────────────────────
  hero: {
    greeting: "Hello, I'm",
    name: "Alex",
    roles: [
      "Full Stack Engineer",
      "MERN Specialist",
      "AI/LLM Integrator",
      "Systems Architect",
    ],
    tagline:
      "I build performant, pixel-perfect web experiences that live at the intersection of design and engineering.",
    ctaPrimary: { label: "View My Work", href: "#experience" },
    ctaSecondary: { label: "Get in Touch", href: "#contact" },
  },

  about: {
    title: "About Me",
    paragraphs: [
      "I'm a Full Stack Engineer with 4+ years of professional experience specializing in the MERN stack and AI integrations. I bridge the gap between traditional robust web architecture and next-generation LLM capabilities.",
      "My core philosophy revolves around shipping impact rather than just code. I've successfully led multiple high-stakes deployments, optimized legacy infrastructures, and integrated cutting-edge RAG pipelines to solve real business bottlenecks.",
      "Beyond daily engineering, I'm deeply invested in exploring the rapidly evolving AI landscape—specifically focusing on vector databases, contextual retrieval, and pushing the boundaries of what's possible in the browser context.",
    ],
    highlightWords: [
      "4+ years",
      "MERN stack",
      "AI integrations",
      "LLM capabilities",
      "RAG pipelines",
      "impact",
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
      company: "Veltris",
      role: "Software Engineer",
      startDate: "Jun 2022",
      endDate: "Present",
      location: "Hybrid",
      description:
        "Leading full-stack development initiatives with a strong focus on AI integration, process automation, and robust scalable architectures.",
      highlights: [
        "Reduced project tracking overhead by 40% using Project Pulse, a custom internal management suite.",
        "Integrated Gemini and RAG architectures to automate contextual data retrieval for enterprise clients.",
        "Optimized core database querying, cutting down P99 API latency across critical endpoints by 35%.",
      ],
      technologies: ["React", "Node.js", "TypeScript", "MongoDB", "Gemini AI"],
    },
    {
      id: "exp-2",
      company: "Hewlett Packard Enterprise (HPE)",
      role: "Full Stack Engineer",
      startDate: "Jan 2020",
      endDate: "May 2022",
      location: "Bangalore, India",
      description:
        "Contributed to enterprise-scale networking monitoring tools, managing huge datasets and complex state architectures.",
      highlights: [
        "Re-architected the main telemetry dashboard, handling 1M+ active data points smoothly without freezing.",
        "Built microservices in Node.js to parallelize data processing and aggregation tasks.",
        "Collaborated tightly with QA to achieve 95% test coverage using Jest and Cypress.",
      ],
      technologies: ["React", "Node.js", "PostgreSQL", "Docker", "Jest"],
    },
  ],

  // ─── SKILLS ─────────────────────────────────────────────────────────────
  skills: [
    {
      id: "sk-1",
      category: "Core (React/Node)",
      icon: "monitor",
      skills: [
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Node.js",
        "Express",
        "MongoDB",
        "PostgreSQL",
      ],
    },
    {
      id: "sk-2",
      category: "AI/LLM",
      icon: "cpu",
      skills: [
        "Gemini API",
        "OpenAI",
        "RAG Architectures",
        "LangChain",
        "Vector Databases",
        "Prompt Engineering",
      ],
    },
    {
      id: "sk-3",
      category: "Cloud/DevOps",
      icon: "cloud",
      skills: [
        "AWS",
        "Vercel",
        "Docker",
        "CI/CD Pipelines",
        "Git/GitHub Actions",
        "Linux",
      ],
    },
  ],

  // ─── PROJECTS ─────────────────────────────────────────────────────────────
  projects: [
    {
      id: "p1",
      title: "OmniSearch AI (RAG)",
      description: "An enterprise document retrieval system powered by Retrieval-Augmented Generation. Users can semantic-search through 10,000+ internal PDFs using natural language and get cited answers instantly.",
      image: "", 
      technologies: ["Next.js", "Gemini", "Pinecone", "LangChain"],
      link: "https://example.com/omnisearch",
      github: "https://github.com/example/omnisearch",
      year: "2025"
    },
    {
      id: "p2",
      title: "Project Pulse",
      description: "A comprehensive project management and resource tracking suite built specifically to reduce managerial overhead. Features real-time sync, velocity tracking, and automated AI summary reports.",
      image: "",
      technologies: ["React", "Node.js", "Express", "MongoDB"],
      github: "https://github.com/example/project-pulse",
      year: "2024"
    },
    {
      id: "p3",
      title: "CodeScribe Agent",
      description: "An autonomous developer tool that analyzes GitHub repositories and automatically generates high-quality technical documentation and architecture diagrams using LLMs.",
      image: "",
      technologies: ["Python", "OpenAI", "React", "Docker"],
      link: "https://example.com/codescribe",
      year: "2024"
    }
  ],

  // ─── CERTIFICATIONS ─────────────────────────────────────────────────────────
  certifications: [
    {
      id: "c1",
      name: "AWS Certified Solutions Architect – Professional",
      issuer: "Amazon Web Services",
      date: "2025",
      skills: ["Cloud Architecture", "System Design", "AWS", "Security"]
    },
    {
      id: "c2",
      name: "Certified Kubernetes Administrator (CKA)",
      issuer: "Cloud Native Computing Foundation",
      date: "2024",
      skills: ["Kubernetes", "Docker", "DevOps", "Networking"]
    },
    {
      id: "c3",
      name: "Google Cloud Professional Data Engineer",
      issuer: "Google Cloud",
      date: "2024",
      skills: ["BigQuery", "Data Pipelines", "Machine Learning"]
    }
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
    experience: "v6", 
    education:  "v6",
    skills:     "v6",  //v6 needs to change completely
    contact:    "v6", 
    resume:     "v6",
    projects:   "v6",
    certifications: "v5",
  },
};

export default siteData;
