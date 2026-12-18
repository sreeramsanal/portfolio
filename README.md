# Sreeram S — 3D Developer Portfolio

Personal portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS v4**, **Three.js / React Three Fiber**, **@react-three/drei**, **GSAP / ScrollTrigger**, and **Lucide React**.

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
