import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import { profileData } from "@/data/profile";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050711" },
    { media: "(prefers-color-scheme: light)", color: "#f6f7fb" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(profileData.siteUrl),
  title: {
    default: `${profileData.name} — ${profileData.title}`,
    template: `%s | ${profileData.name}`,
  },
  description: profileData.tagline,
  keywords: [
    "Mohamed Sali Hesham A",
    "Full-Stack Developer",
    "Next.js Developer Bahrain",
    "TypeScript Developer",
    "React Developer",
    "Solidity Blockchain Developer",
    "n8n AI Automation",
    "Prisma PostgreSQL",
  ],
  authors: [{ name: profileData.name, url: profileData.siteUrl }],
  creator: profileData.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: profileData.siteUrl,
    siteName: `${profileData.name} Portfolio`,
    title: `${profileData.name} — ${profileData.title}`,
    description: profileData.tagline,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profileData.name} — ${profileData.title}`,
    description: profileData.tagline,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profileData.name,
    jobTitle: profileData.title,
    url: profileData.siteUrl,
    email: `mailto:${profileData.email}`,
    telephone: profileData.phone,
    nationality: profileData.nationality,
    knowsLanguage: profileData.languages,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Muharraq",
      addressCountry: "BH",
    },
    sameAs: [profileData.githubUrl, profileData.linkedinUrl],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Rohini College of Engineering & Technology",
    },
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="relative min-h-full overflow-x-hidden selection:bg-indigo-500/30 selection:text-cyan-200">
        {/* Prevent flash of light theme when dark is default */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('sali-portfolio-theme');var r=document.documentElement;if(t==='light'){r.classList.remove('dark');r.classList.add('light');}else{r.classList.add('dark');r.classList.remove('light');}}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />

        <ThemeProvider>
          <SmoothScrollProvider>
            <div
              aria-hidden="true"
              className="noise-overlay pointer-events-none fixed inset-0 z-30"
            />
            <ScrollProgress />
            <CustomCursor />
            {children}
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
