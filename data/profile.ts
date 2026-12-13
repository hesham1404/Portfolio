export interface SocialLink {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "mail";
}

export interface StatCounterItem {
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface ProfileData {
  name: string;
  shortName: string;
  monogram: string;
  title: string;
  availability: string;
  rotatingStack: string[];
  tagline: string;
  bio: string[];
  location: string;
  nationality: string;
  languages: string[];
  email: string;
  phone: string;
  whatsappNumber: string;
  whatsappUrl: string;
  resumeUrl: string;
  avatarUrl: string;
  siteUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  socials: SocialLink[];
  stats: StatCounterItem[];
}

const GITHUB_URL = "https://github.com/hesham1404";
const LINKEDIN_URL = "https://www.linkedin.com/in/amshesham04/";

export const profileData: ProfileData = {
  name: "Mohamed Sali Hesham A",
  shortName: "Mohamed Sali Hesham",
  monogram: "AMS",
  title: "Full-Stack Developer",
  availability: "Available Immediately",
  rotatingStack: [
    "React",
    "Next.js",
    "TypeScript",
    "Blockchain",
    "AI Automation",
  ],
  tagline:
    "Engineering resilient full-stack web applications, verifiable Ethereum smart contracts, and autonomous AI workflows — crafted for speed, clarity, and scale.",
  bio: [
    "I'm a Full-Stack Developer currently based in Muharraq, Bahrain (Indian national), focused on building production-ready web platforms with Next.js, TypeScript, PostgreSQL, and Prisma.",
    "Beyond traditional web engineering, I bridge decentralized trust with Ethereum/Solidity smart contracts and streamline real business operations through n8n AI automation and WhatsApp Cloud integrations.",
    "Whether shipping a high-conversion product interface or automating multi-step backend pipelines, I care deeply about tactile UI details, predictable type-safe APIs, and measurable performance.",
  ],
  location: "Muharraq, Bahrain",
  nationality: "Indian",
  languages: ["Tamil", "Malayalam", "English"],
  email: "salihesham04@gmail.com",
  phone: "+973 33249279",
  whatsappNumber: "97333249279",
  whatsappUrl:
    "https://wa.me/97333249279?text=Hi%20Mohamed%20Sali%20Hesham%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect.",
  resumeUrl: "/Mohamed_Sali_Hesham_Full_Stack_Developer.pdf",
  avatarUrl: "/avatar.webp",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL || "https://salihesham.vercel.app",
  githubUrl: GITHUB_URL,
  linkedinUrl: LINKEDIN_URL,
  socials: [
    {
      label: "GitHub",
      href: GITHUB_URL,
      icon: "github",
    },
    {
      label: "LinkedIn",
      href: LINKEDIN_URL,
      icon: "linkedin",
    },
    {
      label: "Email",
      href: "mailto:salihesham04@gmail.com",
      icon: "mail",
    },
  ],
  stats: [
    {
      value: 1,
      suffix: "+",
      label: "Years Experience",
      detail: "Shipping production Next.js & QA workflows",
    },
    {
      value: 5,
      suffix: "+",
      label: "Projects Built",
      detail: "Full-stack, Ethereum Web3 & AI automation",
    },
    {
      value: 26,
      suffix: "+",
      label: "Technologies",
      detail: "Languages, frameworks, databases & AI tools",
    },
  ],
};
