import type { Profile } from "./schema";

/** Synthetic profile for zero-config previewing without a Gemini API key. */
export const SAMPLE_PROFILE: Profile = {
  name: "Alex Sharma",
  headline: "Full Stack Developer",
  about:
    "Full stack engineer focused on building fast, accessible web applications and reliable backend APIs. Experienced with TypeScript, React, Node.js, and PostgreSQL across end-to-end product delivery.",
  contact: {
    email: "alex.sharma@example.dev",
    phone: "+91 98765 01234",
    location: "Bengaluru, India",
  },
  links: [
    { label: "GitHub", url: "https://github.com/alexsharma-dev" },
    { label: "LinkedIn", url: "https://linkedin.com/in/alexsharma-dev" },
    { label: "Portfolio", url: "https://alexsharma.dev" },
  ],
  skills: [
    {
      category: "Frontend",
      items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML5", "CSS3"],
    },
    {
      category: "Backend & APIs",
      items: ["Node.js", "Express", "Python", "FastAPI", "REST APIs"],
    },
    {
      category: "Databases & Cloud",
      items: ["PostgreSQL", "SQL", "Redis", "Docker", "GitHub Actions"],
    },
  ],
  experience: [
    {
      role: "Software Engineer",
      company: "Northstar Cloud Systems",
      start: "Jul 2025",
      end: "Present",
      highlights: [
        "Built customer-facing analytics dashboards in Next.js and TypeScript serving 18,000+ monthly active users.",
        "Designed REST API endpoints and PostgreSQL queries that reduced p95 report load time by 42%.",
        "Added automated schema validation and integration checks in CI to catch payload regressions before release.",
      ],
    },
    {
      role: "Full Stack Engineering Intern",
      company: "FinStack Labs",
      start: "Jan 2025",
      end: "Jun 2025",
      highlights: [
        "Implemented role-based onboarding workflows and reusable form components in React.",
        "Built a background document-processing service in Python and FastAPI with structured error reporting.",
      ],
    },
  ],
  projects: [
    {
      title: "Analytics Dashboard",
      description:
        "Interactive SaaS metrics workspace with cohort filtering, CSV exports, and responsive charts.",
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
      url: "https://github.com/alexsharma-dev/analytics-dashboard",
    },
    {
      title: "Career Platform",
      description:
        "Campus placement portal matching student profiles with engineering roles and interview schedules.",
      tech: ["React", "Node.js", "Express", "SQL"],
      url: "https://github.com/alexsharma-dev/career-platform",
    },
    {
      title: "DocuFlow Parser",
      description:
        "CLI and HTTP service that extracts structured metadata and embedded hyperlinks from PDF documents.",
      tech: ["Python", "FastAPI", "Docker"],
      url: "https://github.com/alexsharma-dev/docuflow-parser",
    },
  ],
  education: [
    {
      degree: "B.Tech in Computer Science & Engineering",
      institution: "National Institute of Technology, Bengaluru",
      start: "2021",
      end: "2025",
      score: "8.9 / 10 CGPA",
    },
  ],
  certifications: [
    "AWS Certified Cloud Practitioner",
    "Google Cloud Digital Leader",
  ],
  achievements: [
    "Winner, Campus FinTech Hackathon 2024 (out of 65 teams)",
    "Top 5% finalist in National Full Stack Coding Challenge 2024",
  ],
};
