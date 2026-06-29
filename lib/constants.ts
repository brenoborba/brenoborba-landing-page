export const site = {
  name: "Breno Borba",
  domain: "brenoborba.com",
  tagline: "Full-Stack Developer",
  email: "brenoborba99@gmail.com",
  phone: "(+351) 934 928 481",
  location: "Braganca, Portugal",
  github: "https://github.com/brenoborba",
  linkedin: "https://linkedin.com/in/breno-borba",
  availability:
    "Available for full-time contracts & nearshore B2B engagements across the EU",
  description:
    "Full-Stack Developer with 5+ years building large-scale web platforms for banking, government & enterprise clients.",
};

export const nav = {
  sections: [
    { id: "hero", label: "Hero" },
    { id: "about", label: "About" },
    { id: "tech-stack", label: "Tech Stack" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ],
};

export const about = {
  lines: [
    "/**",
    " * Full-Stack Developer with 5+ years building",
    " * large-scale, high-traffic web platforms for",
    " * banking, government & enterprise clients.",
    " *",
    " * Based in Braganca, Portugal. Available for full-time",
    " * contracts & nearshore B2B engagements across the EU.",
    " */",
  ],
  object: {
    location: "Braganca, PT",
    languages: ["pt", "en", "es"],
    availability: true,
  },
};

export const techStack = [
  {
    category: "Front-end",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "TailwindCSS",
      "Micro Frontends",
      "Storybook",
    ],
  },
  {
    category: "Back-end",
    skills: [
      "NestJS",
      "Express",
      "Spring Boot",
      "Spring Data JPA",
      "Spring Security",
      "Prisma ORM",
    ],
  },
  {
    category: "DevOps & Cloud",
    skills: [
      "Docker",
      "NGINX",
      "GitHub Actions",
      "Azure DevOps",
      "Vercel",
      "Cloudflare",
    ],
  },
  {
    category: "Testing",
    skills: ["Jest", "Playwright", "Cypress", "Vitest"],
  },
  {
    category: "Databases",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Drizzle ORM"],
  },
  {
    category: "Languages",
    skills: ["TypeScript", "JavaScript", "Java", "HTML/CSS"],
  },
];

export const experience = [
  {
    company: "Capgemini",
    role: "Front-End Developer",
    period: "Nov 2025 – Present",
    description:
      "Engineering the Agora Design System — a large-scale component library adopted across all Portuguese government entities. Driving WCAG/W3C accessibility compliance across components.",
    tech: ["TypeScript", "React", "Next.js", "Storybook", "WCAG"],
  },
  {
    company: "ITSector",
    role: "Front-End Developer",
    period: "Sep 2024 – Nov 2025",
    description:
      "Developed micro frontend modules for MillenniumBCP credit broker platform — one of Portugal's largest banking institutions. Ensured banking-grade regulatory compliance and accessibility.",
    tech: ["TypeScript", "React", "Micro Frontends", "Jest", "Playwright"],
  },
  {
    company: "VisionSpace Technologies",
    role: "Full-Stack Developer",
    period: "Feb 2023 – Sep 2024",
    description:
      "Built a company-wide project management platform from scratch. Integrated Microsoft Entra ID SSO and Graph API. Architected CI/CD with GitLab, Docker, and Azure.",
    tech: ["TypeScript", "React", "NestJS", "Prisma", "Azure", "Docker"],
  },
  {
    company: "TechX Digital Solutions",
    role: "Full-Stack Developer",
    period: "Feb 2021 – Feb 2023",
    description:
      "Delivered a full-stack smart cities platform for municipal illumination management. Integrated E-Redes API for real-time geospatial infrastructure mapping.",
    tech: ["TypeScript", "React", "Next.js", "Spring Boot", "PostgreSQL"],
  },
];

export const projects = [
  {
    featured: true,
    name: "Volts Insights",
    description:
      "Mobile-first field-service management app for contractors and field service businesses. Manage customers, generate quotes & invoices, upload job documents & photos, and track jobs from dispatch to completion — all on-site.",
    tech: [
      "Next.js",
      "Drizzle",
      "Neon PostgreSQL",
      "Cloudflare",
      "Better Auth",
    ],
  },
  {
    name: "Agora Design System",
    description:
      "Large-scale component library for all Portuguese government entities. WCAG/W3C compliant, serving hundreds of developers nationwide.",
    tech: ["TypeScript", "React", "Next.js", "Storybook", "Jest", "Playwright", "WCAG"],
  },
  {
    name: "Smart Cities Platform",
    description:
      "Full-stack public illumination management system. Real-time geospatial mapping via E-Redes API, digitalized end-to-end bureaucratic processes.",
    tech: ["TypeScript", "React", "Next.js", "ChakraUI", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Vercel"],
  },
];
