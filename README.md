# Mohamed Sali Hesham A — Personal Portfolio

A custom-crafted, dark-first Full-Stack Developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **Lenis**, and **Resend**.

## Features

- **Aesthetic & Motion**: Electric indigo/violet-to-cyan palette, film-grain noise texture, animated gradient mesh hero, masked text reveals, top scroll progress bar, 3D spotlight tilt cards, magnetic buttons, and a fine-pointer custom cursor.
- **Dark / Light Theme Toggle**: Dark by default with persistent `localStorage` preference.
- **Accessible & Smooth**: Lenis smooth scrolling, keyboard focus rings, semantic landmarks, and full `prefers-reduced-motion` support.
- **Data-Driven Architecture**: All personal bio, skills, experience, projects, and education content lives in `/data/*.ts`.
- **Working Contact API**: React Hook Form + Zod validation on client & server (`/api/contact`) powered by Resend.
- **SEO Ready**: Dynamic Open Graph image, `sitemap.xml`, `robots.txt`, JSON-LD `Person` schema, custom `404`, and loading animation.

## Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
cp .env.example .env.local
# Fill in RESEND_API_KEY and NEXT_PUBLIC_SITE_URL in .env.local

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

- **Profile, Bio, Stats & Contact**: Edit `data/profile.ts`
- **Skills & Marquee**: Edit `data/skills.ts`
- **Experience Timeline**: Edit `data/experience.ts`
- **Projects & Categories**: Edit `data/projects.ts`
- **Education**: Edit `data/education.ts`
- **Images & Resume**:
  - Replace `public/images/avatar-portrait.svg` (and update `avatarUrl` in `data/profile.ts`) with your portrait photo.
  - Replace the SVG thumbnails in `public/images/projects/` with real application screenshots.
  - Replace `public/resume.pdf` with your latest CV PDF.

## Deploy to Vercel

1. Push the repository to GitHub.
2. Import the project in [Vercel](https://vercel.com/new).
3. Set the Environment Variables in Vercel Project Settings:
   - `NEXT_PUBLIC_SITE_URL`
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL`
   - `CONTACT_FROM_EMAIL`
4. Click **Deploy**.
