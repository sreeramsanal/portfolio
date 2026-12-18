import type { ProfileData } from "@/types/portfolio";

export const PROFILE: ProfileData = {
  fullName: "Sreeram S",
  firstName: "Sreeram",
  heroIntro: "Hi, I'm Sreeram.",
  heroHeadline: "Building digital experiences. Engineering intelligent products.",
  heroSupport: "React Native & React Developer | TypeScript | AI Engineering",
  email: "sreeramsanal@gmail.com",
  siteUrl: "https://sreeramsanal-portfolio.vercel.app",
  resumePath: "/Sreeram_S_Resume.pdf",
  linkedinUrl: "https://www.linkedin.com/in/sreeramsanal",
  githubUrl: "https://github.com/sreeramsanal",
  currentExperionDesignation: "Technical Specialist",
};

export const EVOLUTION_ERAS = [
  {
    id: "ai-layer",
    period: "Ongoing",
    title: "AI Engineering & RAG",
    company: "Independent Lab",
    summary:
      "Building LLM-powered applications like TalentFit AI and exploring hybrid retrieval, structured extraction, RAG evaluation, guardrails, and observability.",
    anchor: "#ai-lab",
  },
  {
    id: "products",
    period: "2022 – Present",
    title: "Product Engineering",
    company: "Experion Technologies",
    summary:
      "Engineering React Native, React, and TypeScript applications across workforce technology and digital health domains, alongside independent frontend products.",
    anchor: "#experience",
  },
  {
    id: "ott",
    period: "2018 – 2022",
    title: "Cross-Platform OTT Systems",
    company: "Infosys",
    summary:
      "Developed TV and mobile streaming interfaces with ReNative, React, Swift, and Node.js across Apple TV, Android TV, mobile devices, and Roku.",
    anchor: "#experience",
  },
  {
    id: "ar-vr",
    period: "2017 – 2018",
    title: "Spatial & AR Prototyping",
    company: "EY",
    summary:
      "Built early marker-based and markerless augmented reality proof of concepts using Unity3D, Vuforia, and Kudan, including a drone-assisted virtual design review workflow.",
    anchor: "#experience",
  },
];
