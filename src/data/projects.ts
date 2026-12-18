import type { EducationEntry, PersonalProject } from "@/types/portfolio";

export const TALENTFIT_URL = "https://talentfit-ai-sree.streamlit.app/";

export const TALENTFIT_CAPABILITIES = [
  "Resume upload (PDF & TXT processing)",
  "Structured candidate profile extraction",
  "AI-powered skill analysis",
  "Job description matching",
  "Matched & missing skill breakdown",
  "Candidate matching scores",
  "Candidate ranking",
  "CSV export",
];

export const TALENTFIT_STACK = [
  "Python",
  "Google Gemini",
  "Streamlit",
  "Pydantic",
  "PDF processing",
];

export const PERSONAL_PROJECTS: PersonalProject[] = [
  {
    id: "cinescope",
    title: "CineScope",
    category: "Personal Project · React Application",
    url: "https://cinescope-sree.vercel.app/",
    ctaLabel: "Explore CineScope",
    tagline: "Multi-language cinema discovery, comparison, and personal screening archive.",
    description:
      "A frontend-only React and TypeScript movie discovery platform powered by the TMDb v3 API and browser LocalStorage. Built to surface Indian regional cinema alongside Hollywood with filtering, trailers, watchlists, a screening diary, side-by-side comparison, quizzes, and local viewing analytics.",
    previewImage: "/previews/cinescope.png",
    previewAlt: "CineScope movie discovery interface preview",
    technologies: ["React 18", "TypeScript", "TMDb API v3", "Tailwind CSS", "Recharts"],
    accentColor: "#F59E0B",
    secondaryAccent: "#4EDEA3",
    languages: ["Malayalam", "Tamil", "Telugu", "Hindi", "Kannada", "Hollywood"],
    highlights: [
      "Trending, popular, upcoming, and top-rated carousels with cross-row deduplication",
      "Multi-language discovery filters, cast details, ratings, and embedded YouTube trailers",
      "Watchlist statuses and personal movie diary persisted in browser LocalStorage",
      "Side-by-side movie comparison with runtime, rating, cast, and financial charts",
      "Interactive Movie Picker roulette, 4 timed quiz modes, and local statistics",
    ],
  },
  {
    id: "arcade-games",
    title: "Arcade Games",
    category: "Personal Project · Interactive Web Development",
    url: "https://arcade-games-sree.vercel.app/",
    ctaLabel: "Play Now",
    tagline: "Zero-backend browser arcade with Canvas 2D physics, grid games, and procedural Web Audio.",
    description:
      "A client-side retro-inspired gaming hub (Pixel Arcade) featuring 8 playable browser games, a deterministic daily Memory Rush challenge, custom WebGL background shaders, procedural Web Audio sound synthesis, mobile touch controls, and LocalStorage high scores and trophies.",
    previewImage: "/previews/arcade-games.png",
    previewAlt: "Pixel Arcade browser gaming collection preview",
    technologies: ["React 18", "TypeScript", "HTML5 Canvas 2D", "WebGL Shaders", "Web Audio API"],
    accentColor: "#FF4D6D",
    secondaryAccent: "#00F3FF",
    highlights: [
      "4 Canvas 2D action loops using mutable refs and requestAnimationFrame",
      "4 responsive DOM grid and reflex games with sub-millisecond timing",
      "Synthesized retro audio effects via AudioContext with zero external audio files",
      "Seeded daily 8-number Memory Rush drill and local XP/trophy progression",
    ],
    games: [
      { title: "Snake", mode: "Canvas 2D", category: "Classic", accent: "#FFB703" },
      { title: "Space Shooter", mode: "Canvas 2D", category: "Action", accent: "#FF2A4B" },
      { title: "Breakout", mode: "Canvas 2D", category: "Classic", accent: "#FF5260" },
      { title: "Pong (vs AI)", mode: "Canvas 2D", category: "Quick", accent: "#00F3FF" },
      { title: "Memory Match", mode: "DOM / Grid", category: "Puzzle", accent: "#A855F7" },
      { title: "Minesweeper", mode: "DOM / Grid", category: "Puzzle", accent: "#38BDF8" },
      { title: "2048", mode: "DOM / Grid", category: "Puzzle", accent: "#FFB703" },
      { title: "Reaction Test", mode: "DOM / Grid", category: "Quick", accent: "#22C55E" },
    ],
  },
  {
    id: "toolbox",
    title: "Toolbox",
    category: "Personal Project · Utility Application",
    url: "https://toolbox-sree.vercel.app/",
    ctaLabel: "Explore Toolbox",
    tagline: "Nine focused, everyday utilities that run directly in the browser.",
    description:
      "A clean frontend-only utility and productivity hub built with React and TypeScript. Zero backend servers, zero accounts, and clean empty states—pairing live public CORS APIs (Open-Meteo, GitHub REST API, Open Exchange Rate) with LocalStorage persistence, ⌘K quick search, and light/dark themes.",
    previewImage: "/previews/toolbox.png",
    previewAlt: "Toolbox utility hub interface preview",
    technologies: ["React 19", "TypeScript", "Tailwind CSS", "Open-Meteo API", "GitHub REST API"],
    accentColor: "#6366F1",
    secondaryAccent: "#22D3EE",
    highlights: [
      "Keyboard-first ⌘K quick search across every utility",
      "Offline fallback handling for exchange rates and cached API lookups",
      "Client-side DOMParser web extraction and safe Markdown rendering",
      "Light and dark theme variables with FOUC-free initialization",
    ],
    toolCategories: [
      {
        name: "Dev & Web",
        tools: [
          { name: "GitHub Profile", note: "Public developer & repo explorer" },
          { name: "Web Extractor", note: "URL metadata & DOM selector view" },
        ],
      },
      {
        name: "Calculators",
        tools: [
          { name: "Currency", note: "10 currencies + cross-rate table" },
          { name: "Temperature", note: "Celsius, Fahrenheit, Kelvin" },
          { name: "Calculator", note: "Keyboard shortcuts + 30-item tape" },
        ],
      },
      {
        name: "Productivity",
        tools: [
          { name: "Weather", note: "Geocoding, hourly & 5-day forecast" },
          { name: "Countdown", note: "Multi-event milestone timer" },
          { name: "Alarm", note: "Schedule + Web Audio chime" },
          { name: "Issue Tracker", note: "Local task & backlog manager" },
        ],
      },
    ],
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    degree: "MTech",
    field: "Computer Science",
    institution: "Rajiv Gandhi Institute of Technology",
    location: "Kerala",
    period: "2016–2018",
    cgpa: "8.2",
  },
  {
    degree: "BTech",
    field: "Computer Science",
    institution: "Toc H Institute of Science & Technology",
    location: "Kerala",
    period: "2012–2016",
    cgpa: "7.97",
  },
];
