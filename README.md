# Sreeram S — 3D Developer Portfolio

Personal portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS v4**, **Three.js / React Three Fiber**, **@react-three/drei**, **GSAP / ScrollTrigger**, and **Lucide React**.

## Configuration

Profile metadata, social URLs, and role labels live in [`src/data/profile.ts`](src/data/profile.ts). Update `siteUrl` with your final Vercel production domain for canonical metadata, `sitemap.xml`, and `robots.txt`.

Replace [`public/Sreeram_S_Resume.pdf`](public/Sreeram_S_Resume.pdf) anytime you have a newer resume PDF (the included copy omits phone number, residential address, date of birth, and confidential internal project names).

## Project Structure

```text
src/
  app/          # Root layout, fonts, SEO metadata, sitemap.ts, robots.ts, globals.css
  canvas/       # Lazy-loaded R3F HeroCanvas & bespoke 3D OpticalOrrery centerpiece
  components/   # Navbar, ResumeButton, ProjectLightbox, ErrorBoundary, WebGLFallback
  sections/     # Hero, About, Experience, TalentFit AI, Projects Lab, AI Lab, Skills, Education, Contact
  animations/   # Shared GSAP + ScrollTrigger registration helper
  data/         # Centralized content (profile, experience, projects, aiJourney, skills)
  hooks/        # useReducedMotion, useActiveSection, useInView
  types/        # Shared TypeScript interfaces
public/
  previews/     # Real captured screenshots of CineScope, Pixel Arcade, and Toolbox
  favicon.svg   # Minimal brand monogram icon
  Sreeram_S_Resume.pdf
```

## Development & Build Commands

```bash
npm install
npm run dev       # Local development server
npm run typecheck # Strict TypeScript check
npm run build     # Production build & static prerendering
npm run start     # Serve the production build locally
```

## Deploying to Vercel

1. Push the `portfolio/` directory (or set **Root Directory** to `portfolio` in a monorepo).
2. Vercel auto-detects Next.js and runs `npm run build`.
3. No environment variables are required.
