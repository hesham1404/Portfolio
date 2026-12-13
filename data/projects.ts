export type ProjectCategory = "All" | "Full-Stack" | "Blockchain" | "Automation";

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, "All">;
  tags: Exclude<ProjectCategory, "All">[];
  year: string;
  tagline: string;
  description: string;
  highlights: string[];
  techStack: string[];
  thumbnail: string;
  accentGradient: string;
  githubUrl: string;
  liveUrl: string;
  liveLabel?: string;
  featured?: boolean;
}

export const projectFilters: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "Blockchain",
  "Automation",
];

/**
 * Edit or append projects here. Replace `thumbnail` with a screenshot path
 * in `/public/images/projects/` whenever real captures are ready.
 */
export const projectsData: ProjectItem[] = [
  {
    id: "matrimony-platform",
    title: "Matrimony Platform",
    shortTitle: "myindianpartner.com",
    category: "Full-Stack",
    tags: ["Full-Stack"],
    year: "2025",
    tagline:
      "Full-stack matrimonial platform with verified profiles, mutual matching, Razorpay unlocks & admin console.",
    description:
      "A full-stack matrimonial platform enabling users to create verified profiles, discover compatible matches with advanced filters, unlock premium contact details via Razorpay, and manage operations through a centralized admin dashboard.",
    highlights: [
      "Secure registration, login, account verification, and detailed matrimonial profile management",
      "Profile search, advanced filters, match suggestions, likes, and mutual matching workflows",
      "Razorpay integration to unlock premium profiles and reveal full contact details after payment",
      "Admin dashboard to manage users, profiles, matches, payments, pricing, notifications & content",
    ],
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Prisma ORM",
      "PostgreSQL",
      "NextAuth",
      "Razorpay",
      "Cloudinary",
    ],
    thumbnail: "/images/projects/matrimony-platform.svg",
    accentGradient: "from-indigo-500/30 via-violet-500/20 to-cyan-500/30",
    githubUrl: "https://github.com/salihesham/matrimony-platform",
    liveUrl: "https://myindianpartner.com",
    liveLabel: "myindianpartner.com",
    featured: true,
  },
  {
    id: "office-billing-system",
    title: "Office Billing System",
    shortTitle: "Smart Billing Suite",
    category: "Full-Stack",
    tags: ["Full-Stack", "Automation"],
    year: "2025",
    tagline:
      "Full-stack invoice tracking with REST APIs, branded pdf-lib exports & automated WhatsApp notifications.",
    description:
      "A full-stack billing platform built to manage and track student project invoices with secure authentication, REST API workflows, dynamic branded PDF generation, and automated WhatsApp alerts.",
    highlights: [
      "Full-stack billing system to manage, organize, and track student project invoices",
      "REST API routes for billing entry creation, retrieval, and instant PDF export",
      "Branded PDF invoices with company logo and signature rendered via pdf-lib",
      "Automated WhatsApp invoice notifications via CallMeBot API & secure user authentication",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "pdf-lib",
      "CallMeBot API",
    ],
    thumbnail: "/images/projects/office-billing.svg",
    accentGradient: "from-cyan-500/30 via-indigo-500/20 to-violet-500/25",
    githubUrl: "https://github.com/salihesham/office-billing-system",
    liveUrl: "https://office-billing-demo.vercel.app",
    featured: true,
  },
  {
    id: "decentralized-voting",
    title: "Blockchain-Based Decentralized Voting System",
    shortTitle: "Decentralized Voting",
    category: "Blockchain",
    tags: ["Blockchain", "Full-Stack"],
    year: "2025",
    tagline:
      "Tamper-proof Ethereum e-voting with role-based access, immutable hashes & MetaMask admin controls.",
    description:
      "A decentralized voting platform built on Ethereum smart contracts enforcing role-based access for Voters, Observers, and Admins, storing immutable votes on-chain with MetaMask integration.",
    highlights: [
      "Decentralized voting platform powered by Solidity smart contracts on Ethereum",
      "Role-based access control for Voters, Observers, and election Admins",
      "Immutable on-chain vote storage and verification via transaction hashes",
      "MetaMask-integrated admin dashboard for election creation, candidates & voter management",
    ],
    techStack: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Solidity",
      "Ethereum",
      "Ganache",
      "Truffle",
      "MetaMask",
    ],
    thumbnail: "/images/projects/decentralized-voting.svg",
    accentGradient: "from-violet-500/30 via-fuchsia-500/20 to-indigo-500/30",
    githubUrl: "https://github.com/salihesham/decentralized-voting-dapp",
    liveUrl: "https://votechain-demo.vercel.app",
  },
  {
    id: "certificate-verification",
    title: "Blockchain-Based Academic Certificate Verification System",
    shortTitle: "CertChain Verification",
    category: "Blockchain",
    tags: ["Blockchain", "Full-Stack"],
    year: "2025",
    tagline:
      "Forgery-proof credential verification using Merkle Trees, Solidity contracts, CSV batching & QR codes.",
    description:
      "A blockchain-based verification platform designed to prevent academic certificate forgery using Solidity smart contracts, Merkle Tree batch proofs, CSV processing, and instant QR-code validation.",
    highlights: [
      "Blockchain verification system built to validate academic credentials and prevent forgery",
      "Merkle Tree structure paired with Solidity smart contracts for tamper-proof validation",
      "CSV upload, batch processing, and streamlined certificate management workflows",
      "Instant QR-based verification portal for real-time credential authenticity checks",
    ],
    techStack: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Solidity",
      "Ethereum",
      "Ganache",
      "Truffle",
    ],
    thumbnail: "/images/projects/cert-verification.svg",
    accentGradient: "from-indigo-500/30 via-violet-500/20 to-cyan-500/30",
    githubUrl: "https://github.com/salihesham/blockchain-certificate-verification",
    liveUrl: "https://certchain-demo.vercel.app",
  },
];
