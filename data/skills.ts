import type { TechLogoId } from "@/components/ui/TechLogos";

export type SkillGroupIcon =
  | "code"
  | "layout"
  | "server"
  | "database"
  | "wrench"
  | "sparkles";

export interface SkillItem {
  name: string;
  logo: TechLogoId;
  glow: string;
  role?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  icon: SkillGroupIcon;
  colSpanClass: string;
  tileGridClass: string;
  highlight?: boolean;
  items: SkillItem[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    subtitle: "Component architectures, fluid motion & responsive UI",
    icon: "layout",
    colSpanClass: "md:col-span-7",
    tileGridClass: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5",
    items: [
      { name: "HTML5", logo: "html5", glow: "rgba(227, 79, 38, 0.24)" },
      { name: "CSS3", logo: "css3", glow: "rgba(51, 169, 220, 0.24)" },
      { name: "React.js", logo: "react", glow: "rgba(97, 218, 251, 0.25)" },
      { name: "Next.js", logo: "nextjs", glow: "rgba(255, 255, 255, 0.16)" },
      { name: "Tailwind CSS", logo: "tailwind", glow: "rgba(56, 189, 248, 0.25)" },
    ],
  },
  {
    id: "languages",
    title: "Core Languages",
    subtitle: "Type-safe logic & query fluency",
    icon: "code",
    colSpanClass: "md:col-span-5",
    tileGridClass: "grid-cols-2 sm:grid-cols-4 md:grid-cols-2",
    items: [
      { name: "Python", logo: "python", glow: "rgba(55, 118, 171, 0.28)" },
      { name: "JavaScript", logo: "javascript", glow: "rgba(247, 223, 30, 0.22)" },
      { name: "TypeScript", logo: "typescript", glow: "rgba(49, 120, 198, 0.28)" },
      { name: "SQL", logo: "sql", glow: "rgba(56, 189, 248, 0.25)" },
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    subtitle: "Server logic & integrations",
    icon: "server",
    colSpanClass: "md:col-span-4",
    tileGridClass: "grid-cols-2",
    items: [
      { name: "Node.js", logo: "nodejs", glow: "rgba(95, 160, 78, 0.26)" },
      { name: "REST APIs", logo: "rest", glow: "rgba(129, 140, 248, 0.26)" },
    ],
  },
  {
    id: "database",
    title: "Databases & ORM",
    subtitle: "Relational schema design & type-safe queries",
    icon: "database",
    colSpanClass: "md:col-span-8",
    tileGridClass: "grid-cols-1 sm:grid-cols-3",
    items: [
      { name: "MySQL", logo: "mysql", glow: "rgba(0, 117, 143, 0.28)" },
      { name: "PostgreSQL", logo: "postgresql", glow: "rgba(96, 165, 250, 0.25)" },
      { name: "Prisma ORM", logo: "prisma", glow: "rgba(56, 189, 248, 0.25)" },
    ],
  },
  {
    id: "tools",
    title: "Tooling & Platforms",
    subtitle: "Daily shipping, testing, automation & design dock",
    icon: "wrench",
    colSpanClass: "md:col-span-12",
    tileGridClass: "grid-cols-2 sm:grid-cols-4 lg:grid-cols-8",
    items: [
      { name: "VS Code", logo: "vscode", glow: "rgba(0, 122, 204, 0.28)" },
      { name: "Git", logo: "git", glow: "rgba(240, 80, 50, 0.25)" },
      { name: "GitHub", logo: "github", glow: "rgba(226, 232, 240, 0.18)" },
      { name: "Postman", logo: "postman", glow: "rgba(255, 108, 55, 0.26)" },
      { name: "Vercel", logo: "vercel", glow: "rgba(255, 255, 255, 0.18)" },
      { name: "n8n", logo: "n8n", glow: "rgba(234, 75, 113, 0.28)" },
      { name: "Antigravity", logo: "antigravity", glow: "rgba(139, 92, 246, 0.28)" },
      { name: "Canva", logo: "canva", glow: "rgba(0, 196, 204, 0.26)" },
      { name: "Cloudinary", logo: "cloudinary", glow: "rgba(52, 72, 197, 0.28)" },
    ],
  },
  {
    id: "differentiators",
    title: "Specialized Edge",
    subtitle: "Where full-stack engineering meets Web3 & intelligent workflows",
    icon: "sparkles",
    colSpanClass: "md:col-span-12",
    tileGridClass: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
    highlight: true,
    items: [
      {
        name: "Solidity / Ethereum",
        role: "Smart contracts, Truffle & Ganache",
        logo: "ethereum",
        glow: "rgba(99, 102, 241, 0.3)",
      },
      {
        name: "AI Automation with n8n",
        role: "Multi-step GPT & webhook pipelines",
        logo: "ai-automation",
        glow: "rgba(34, 211, 238, 0.28)",
      },
      {
        name: "Merkle Proof Systems",
        role: "Batch credential verification",
        logo: "smart-contracts",
        glow: "rgba(139, 92, 246, 0.28)",
      },
      {
        name: "WhatsApp Cloud & GPT",
        role: "24/7 customer AI & lead sync",
        logo: "whatsapp-gpt",
        glow: "rgba(16, 185, 129, 0.28)",
      },
    ],
  },
];

export const marqueeTechnologies: SkillItem[] = [
  { name: "Next.js", logo: "nextjs", glow: "rgba(255,255,255,0.16)" },
  { name: "TypeScript", logo: "typescript", glow: "rgba(49,120,198,0.28)" },
  { name: "React.js", logo: "react", glow: "rgba(97,218,251,0.25)" },
  { name: "Tailwind CSS", logo: "tailwind", glow: "rgba(56,189,248,0.25)" },
  { name: "Node.js", logo: "nodejs", glow: "rgba(95,160,78,0.26)" },
  { name: "PostgreSQL", logo: "postgresql", glow: "rgba(96,165,250,0.25)" },
  { name: "Prisma ORM", logo: "prisma", glow: "rgba(56,189,248,0.25)" },
  { name: "Solidity / Ethereum", logo: "ethereum", glow: "rgba(99,102,241,0.3)" },
  { name: "n8n", logo: "n8n", glow: "rgba(234,75,113,0.28)" },
  { name: "Python", logo: "python", glow: "rgba(55,118,171,0.28)" },
  { name: "MySQL", logo: "mysql", glow: "rgba(0,117,143,0.28)" },
  { name: "Postman", logo: "postman", glow: "rgba(255,108,55,0.26)" },
  { name: "Vercel", logo: "vercel", glow: "rgba(255,255,255,0.18)" },
  { name: "GitHub", logo: "github", glow: "rgba(226,232,240,0.18)" },
];
