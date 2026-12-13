export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export const experienceData: ExperienceItem[] = [
  {
    id: "matt-engineering",
    role: "Full Stack Developer",
    company: "MATT Engineering Solutions",
    location: "Nagercoil, India",
    period: "June 2025 – July 2026",
    type: "Full-Time",
    summary:
      "Architected and delivered end-to-end web applications with modern React/Next.js frontends, typed REST APIs, and relational databases alongside emerging blockchain and workflow automation initiatives.",
    highlights: [
      "Built modular, production-grade React.js, Next.js, and TypeScript applications with a sharp focus on Core Web Vitals and responsive usability.",
      "Designed and integrated REST APIs backed by PostgreSQL and Prisma ORM for reliable data modeling and zero-downtime schema iterations.",
      "Improved UI rendering speed and overall application responsiveness through clean state management and code-splitting practices.",
      "Gained hands-on exposure to Ethereum/Solidity smart contract integrations and automated multi-step business pipelines using n8n.",
    ],
    stack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "REST APIs",
      "Prisma",
      "PostgreSQL",
      "Solidity",
      "n8n",
    ],
  },
  {
    id: "wenexo-technologies",
    role: "Software Tester",
    company: "WENEXO Technologies",
    location: "India",
    period: "February 2025 – March 2025",
    type: "Internship / Contract",
    summary:
      "Executed structured quality assurance cycles across web modules to catch regressions early and elevate end-user reliability prior to release.",
    highlights: [
      "Conducted thorough manual, functional, regression, and usability testing across desktop and mobile viewports.",
      "Documented clear, reproducible bug reports with step-by-step triage notes to accelerate developer turnaround.",
      "Authored and maintained structured test cases and QA documentation to standardize release sign-off checks.",
    ],
    stack: [
      "Manual Testing",
      "Functional QA",
      "Regression Testing",
      "Usability Testing",
      "Bug Reporting",
      "Test Documentation",
    ],
  },
];
