import type { SVGProps } from "react";

export type TechLogoId =
  | "python"
  | "javascript"
  | "typescript"
  | "sql"
  | "html5"
  | "css3"
  | "react"
  | "nextjs"
  | "tailwind"
  | "nodejs"
  | "rest"
  | "mysql"
  | "postgresql"
  | "prisma"
  | "vscode"
  | "git"
  | "github"
  | "postman"
  | "vercel"
  | "n8n"
  | "antigravity"
  | "canva"
  | "ethereum"
  | "ai-automation"
  | "smart-contracts"
  | "whatsapp-gpt"
  | "cloudinary";

interface TechLogoProps extends SVGProps<SVGSVGElement> {
  id: TechLogoId;
}

/**
 * Renders an authentic vector brand logo/icon for every skill in `data/skills.ts`.
 */
export function TechLogo({ id, className = "h-5 w-5", ...props }: TechLogoProps) {
  switch (id) {
    case "python":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path
            d="M11.9 2C7.4 2 7.8 3.9 7.8 3.9v2h4.2v.6H6.1S3 6.2 3 10.7c0 4.5 2.7 4.3 2.7 4.3h1.6v-2.1s-.1-2.7 2.7-2.7h4.6s2.6 0 2.6-2.5V4.4S17.6 2 11.9 2Zm-2.3 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 22c4.5 0 4.1-1.9 4.1-1.9v-2H12v-.6h5.9S21 17.8 21 13.3c0-4.5-2.7-4.3-2.7-4.3h-1.6v2.1s.1 2.7-2.7 2.7H9.4s-2.6 0-2.6 2.5v3.3S6.4 22 12.1 22Zm2.3-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case "javascript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
          <path
            d="M13.2 17.6c.4.7.9 1.2 1.9 1.2.9 0 1.5-.4 1.5-1.1 0-.7-.6-1-1.6-1.4l-.6-.2c-1.6-.7-2.6-1.5-2.6-3.3 0-1.6 1.2-2.9 3.2-2.9 1.4 0 2.4.5 3.1 1.7l-1.7 1.1c-.4-.7-.8-.9-1.4-.9-.6 0-1 .4-1 .9 0 .6.4.9 1.3 1.3l.6.2c1.9.8 2.9 1.6 2.9 3.4 0 2-1.5 3.1-3.6 3.1-2 0-3.4-.9-4-2.3l1.9-1.8Zm-6.6.2c.3.6.7 1 1.4 1 .7 0 1.1-.3 1.1-1.4V10h2.1v7.5c0 2.3-1.3 3.3-3.3 3.3-1.7 0-2.8-.9-3.3-2l2-1Z"
            fill="#111827"
          />
        </svg>
      );

    case "typescript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#3178C6" />
          <path
            d="M10.8 11.7H8.4V19H6.5v-7.3H4.1V10h6.7v1.7Zm1.6 5.5c.5.4 1.3.8 2.2.8.9 0 1.4-.4 1.4-1 0-.6-.5-.9-1.6-1.3-1.5-.6-2.4-1.3-2.4-2.7 0-1.6 1.3-2.7 3.2-2.7 1.1 0 1.9.3 2.5.7l-.7 1.6c-.5-.3-1.1-.6-1.8-.6-.8 0-1.3.4-1.3.9 0 .6.5.8 1.6 1.3 1.6.6 2.4 1.4 2.4 2.8 0 1.6-1.2 2.8-3.4 2.8-1.2 0-2.3-.4-2.9-.9l.8-1.7Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "sql":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <ellipse cx="12" cy="6" rx="7.5" ry="3" fill="#38BDF8" fillOpacity="0.25" stroke="#38BDF8" strokeWidth="1.6" />
          <path d="M4.5 6v5.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" stroke="#38BDF8" strokeWidth="1.6" />
          <path d="M4.5 11.5V17c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-5.5" stroke="#818CF8" strokeWidth="1.6" />
        </svg>
      );

    case "html5":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path d="M4 3h16l-1.5 15.8L12 21l-6.5-2.2L4 3Z" fill="#E34F26" />
          <path d="M12 4.4v15.2l5.2-1.7L18.4 4.4H12Z" fill="#EF652A" />
          <path d="M7.2 7.5h9.6l-.3 2.3H9.7l.2 2.2h6.4l-.6 5-3.7 1.1-3.7-1.1-.3-2.7h2.2l.1 1.2 1.7.5 1.7-.5.2-2H7.8l-.6-6Z" fill="#FFFFFF" />
        </svg>
      );

    case "css3":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path d="M4 3h16l-1.5 15.8L12 21l-6.5-2.2L4 3Z" fill="#1572B6" />
          <path d="M12 4.4v15.2l5.2-1.7L18.4 4.4H12Z" fill="#33A9DC" />
          <path d="M7.3 7.5h9.4l-.3 2.2h-4.4l4.2 1.6-.5 5.4-3.7 1.1-3.7-1.1-.2-2.6h2.1l.1 1.1 1.7.5 1.7-.5.2-2.1H7.9l.2-2h4.1l-4.6-1.7-.3-1.9Z" fill="#FFFFFF" />
        </svg>
      );

    case "react":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" stroke="#61DAFB" strokeWidth="1.4" />
        </svg>
      );

    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <circle cx="12" cy="12" r="9.5" fill="#111827" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
          <path d="M8.6 16.2V8.1l7.9 10.1" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.4 8.1v5.2" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path
            d="M7 9.8C7.8 6.8 9.7 5.5 12.6 5.5c4.2 0 4.8 3.1 6.9 3.6 1.4.3 2.6-.2 3.5-1.5-.8 3-2.7 4.3-5.6 4.3-4.2 0-4.8-3.1-6.9-3.6-1.4-.3-2.6.2-3.5 1.5Zm-5.5 6C2.3 12.8 4.2 11.5 7.1 11.5c4.2 0 4.8 3.1 6.9 3.6 1.4.3 2.6-.2 3.5-1.5-.8 3-2.7 4.3-5.6 4.3-4.2 0-4.8-3.1-6.9-3.6-1.4-.3-2.6.2-3.5 1.5Z"
            fill="#38BDF8"
          />
        </svg>
      );

    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path
            d="M12 2.4 20.4 7.2v9.6L12 21.6 3.6 16.8V7.2L12 2.4Z"
            fill="#5FA04E"
            fillOpacity="0.2"
            stroke="#5FA04E"
            strokeWidth="1.7"
          />
          <text x="12" y="14.5" textAnchor="middle" fill="#68A063" fontSize="6.8" fontWeight="700" fontFamily="system-ui, sans-serif">
            JS
          </text>
        </svg>
      );

    case "rest":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path d="M8 5C6.3 5 5.5 6 5.5 7.5v2.3c0 1-.6 1.7-1.5 2.2.9.5 1.5 1.2 1.5 2.2v2.3C5.5 18 6.3 19 8 19" stroke="#818CF8" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M16 5c1.7 0 2.5 1 2.5 2.5v2.3c0 1 .6 1.7 1.5 2.2-.9.5-1.5 1.2-1.5 2.2v2.3c0 1.5-.8 2.5-2.5 2.5" stroke="#22D3EE" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="9.5" cy="12" r="1.1" fill="#818CF8" />
          <circle cx="12" cy="12" r="1.1" fill="#A78BFA" />
          <circle cx="14.5" cy="12" r="1.1" fill="#22D3EE" />
        </svg>
      );

    case "mysql":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path
            d="M4 16.5c2.2-5 5.4-8.8 10.4-9.5 2.4-.3 4.2.5 5.6 2-1.6.1-2.7.7-3.4 1.8 1.2.4 2.2 1.2 2.9 2.4-1.7-.4-3.1-.1-4.3.9-1.5 1.2-2.2 2.9-2.2 4.9h-2.1c.1-2.1.7-3.8 1.9-5.2-1.9.3-3.7 1.2-5.4 2.7H4Z"
            fill="#00758F"
          />
          <circle cx="15.8" cy="9.2" r="0.9" fill="#F29111" />
        </svg>
      );

    case "postgresql":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path
            d="M12 4.2c-4.2 0-7.2 2.8-7.2 6.6 0 2.6 1.4 4.8 3.5 5.8v2.2c0 1.2 1 2.2 2.2 2.2h1.2c1 0 1.8-.8 1.8-1.8v-2.4c3.4-.6 5.7-3 5.7-6 0-3.8-3-6.6-7.2-6.6Z"
            fill="#336791"
            fillOpacity="0.24"
            stroke="#60A5FA"
            strokeWidth="1.6"
          />
          <circle cx="9.8" cy="10.2" r="1" fill="#93C5FD" />
          <circle cx="14.2" cy="10.2" r="1" fill="#93C5FD" />
          <path d="M12 12.2v4.6" stroke="#93C5FD" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case "prisma":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path
            d="M12.7 3.2 4.6 16.3a1 1 0 0 0 .3 1.4l4.7 2.8a1.2 1.2 0 0 0 1.1.1l8.5-3.4a1 1 0 0 0 .5-1.3L14.4 3.3a1 1 0 0 0-1.7-.1Z"
            fill="#5A67D8"
            fillOpacity="0.22"
            stroke="#38BDF8"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M13.3 4.2 10.6 20.1" stroke="#818CF8" strokeWidth="1.5" />
        </svg>
      );

    case "vscode":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path d="M17.2 3.2 21 5v14l-3.8 1.8-8.7-8.2L4.7 15.5 3 14.3V9.7l1.7-1.2 3.8 2.9 8.7-8.2Z" fill="#007ACC" />
          <path d="m17.2 7.6-5.1 4.4 5.1 4.4V7.6Z" fill="#050812" fillOpacity="0.45" />
        </svg>
      );

    case "git":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <rect x="12" y="2.2" width="13.8" height="13.8" rx="2.5" transform="rotate(45 12 2.2)" fill="#F05032" />
          <circle cx="12" cy="9" r="1.4" fill="#FFFFFF" />
          <circle cx="12" cy="15.4" r="1.4" fill="#FFFFFF" />
          <circle cx="15.2" cy="12" r="1.4" fill="#FFFFFF" />
          <path d="M12 7.5v7.8M12 9.5l3 2.5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path
            d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.7.3-1.1.6-1.4-2.2-.2-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.2-.4-1.3.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.4.1 2.6.6.7 1 1.6 1 2.7 0 3.9-2.4 4.8-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5Z"
            fill="currentColor"
          />
        </svg>
      );

    case "postman":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <circle cx="12" cy="12" r="9.2" fill="#FF6C37" />
          <path d="m8.2 14.8 7.4-6.4-2.1 7.6-2-2.2-3.3 1Z" fill="#FFFFFF" />
          <circle cx="15.2" cy="8.8" r="1.2" fill="#FF6C37" />
        </svg>
      );

    case "vercel":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path d="M12 3.8 21.2 19.6H2.8L12 3.8Z" fill="currentColor" />
        </svg>
      );

    case "n8n":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path d="M6.5 12h4.2l2.6-4.2H17M10.7 12l2.6 4.2H17" stroke="#EA4B71" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="5" cy="12" r="2.2" fill="#EA4B71" />
          <circle cx="18.5" cy="7.8" r="2.2" fill="#EA4B71" />
          <circle cx="18.5" cy="16.2" r="2.2" fill="#EA4B71" />
        </svg>
      );

    case "antigravity":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <defs>
            <linearGradient id="agyGrad" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6366F1" />
              <stop offset="50%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#22D3EE" />
            </linearGradient>
          </defs>
          <path d="M12 3.2 4.5 19.5h3.2l1.6-3.7h5.4l1.6 3.7h3.2L12 3.2Zm-1.5 9.8L12 9.4l1.5 3.6h-3Z" fill="url(#agyGrad)" />
          <circle cx="18.2" cy="5.5" r="1.5" fill="#22D3EE" />
        </svg>
      );

    case "canva":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <defs>
            <linearGradient id="canvaGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00C4CC" />
              <stop offset="100%" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12" r="9.5" fill="url(#canvaGrad)" />
          <path
            d="M15.3 9.4c-.6-.8-1.4-1.2-2.4-1.2-2 0-3.5 1.6-3.5 3.8 0 2.2 1.4 3.8 3.5 3.8 1.1 0 2-.5 2.6-1.3"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "ethereum":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path d="M12 2.5 5.8 12.2 12 15.8l6.2-3.6L12 2.5Z" fill="#818CF8" fillOpacity="0.9" />
          <path d="M12 2.5v13.3l6.2-3.6L12 2.5Z" fill="#6366F1" />
          <path d="M12 17.2 5.8 13.6 12 21.5l6.2-7.9-6.2 3.6Z" fill="#22D3EE" fillOpacity="0.88" />
        </svg>
      );

    case "ai-automation":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path d="M6 12h4l2-4h5M10 12l2 4h5" stroke="#22D3EE" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="5" cy="12" r="2" fill="#818CF8" />
          <circle cx="18" cy="8" r="2" fill="#22D3EE" />
          <circle cx="18" cy="16" r="2" fill="#A78BFA" />
          <path d="M12 3.5 12.6 5l1.5.6-1.5.6-.6 1.5-.6-1.5-1.5-.6 1.5-.6.6-1.5Z" fill="#22D3EE" />
        </svg>
      );

    case "smart-contracts":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <rect x="4.5" y="3.5" width="15" height="17" rx="3" fill="#6366F1" fillOpacity="0.16" stroke="#818CF8" strokeWidth="1.6" />
          <path d="M8.5 8.5h7M8.5 12h4.5M14.5 14.5l1.5 1.5 2.5-3" stroke="#22D3EE" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "whatsapp-gpt":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path
            d="M12 3.2a8.8 8.8 0 0 0-7.6 13.2L3.3 20.7l4.4-1.1A8.8 8.8 0 1 0 12 3.2Z"
            fill="#10B981"
            fillOpacity="0.2"
            stroke="#34D399"
            strokeWidth="1.6"
          />
          <path d="M12 8.2 12.8 10.6l2.4.8-2.4.8-.8 2.4-.8-2.4-2.4-.8 2.4-.8.8-2.4Z" fill="#34D399" />
        </svg>
      );

    case "cloudinary":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
          <path
            d="M18.2 18.2H6.4a4.2 4.2 0 0 1-.5-8.37A5.6 5.6 0 0 1 16.8 8.4a4.4 4.4 0 0 1 1.4 9.8Z"
            fill="#3448C5"
            stroke="#60A5FA"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M12 15.8v-5.2m0 0-2 2m2-2 2 2M8.4 15.8v-2.4m7.2 2.4v-2.4"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
