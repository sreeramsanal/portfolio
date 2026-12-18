export interface ProfileData {
  fullName: string;
  firstName: string;
  heroIntro: string;
  heroHeadline: string;
  heroSupport: string;
  email: string;
  siteUrl: string;
  resumePath: string;
  /**
   * Replace with your full LinkedIn URL when ready (e.g. "https://www.linkedin.com/in/your-handle").
   * While null, the UI cleanly displays an editable placeholder state instead of a broken link.
   */
  linkedinUrl: string | null;
  /**
   * Replace with your GitHub profile URL when ready (e.g. "https://github.com/your-handle").
   * While null, the UI cleanly displays an editable placeholder state instead of a broken link.
   */
  githubUrl: string | null;
  /**
   * Replace with your exact current designation at Experion Technologies.
   */
  currentExperionDesignation: string;
}

export interface ExperienceDomain {
  id: string;
  label: string;
  title: string;
  summary: string;
  technologies: string[];
}

export interface ExperienceEntry {
  id: string;
  company: string;
  period: string;
  startYear: string;
  endYear: string;
  designation: string;
  isDesignationPlaceholder?: boolean;
  summary: string;
  platforms?: string[];
  capabilities?: string[];
  responsibilities?: string[];
  highlights?: { title: string; description: string }[];
  domains?: ExperienceDomain[];
  technologies: string[];
}

export interface TalentFitStage {
  id: string;
  step: number;
  title: string;
  shortTitle: string;
  summary: string;
  tech: string[];
  illustrativePayload: string;
}

export interface PersonalProject {
  id: "cinescope" | "arcade-games" | "toolbox";
  title: string;
  category: string;
  url: string;
  ctaLabel: string;
  tagline: string;
  description: string;
  previewImage: string;
  previewAlt: string;
  technologies: string[];
  accentColor: string;
  secondaryAccent: string;
  highlights: string[];
  metaGroups?: {
    label: string;
    items: string[];
  }[];
  games?: {
    title: string;
    mode: "Canvas 2D" | "DOM / Grid";
    category: string;
    accent: string;
  }[];
  toolCategories?: {
    name: string;
    tools: { name: string; note: string }[];
  }[];
  languages?: string[];
}

export interface RAGNode {
  id: string;
  label: string;
  group: "input" | "safety" | "retrieval" | "fusion" | "synthesis" | "evaluation";
  description: string;
  details: string[];
  stack: string[];
  x: number;
  y: number;
}

export interface RAGEdge {
  from: string;
  to: string;
  label?: string;
}

export type SkillGroupId = "primary" | "backend" | "ai" | "additional";

export interface SkillGroup {
  id: SkillGroupId;
  title: string;
  subtitle: string;
  color: string;
  prominence: "core" | "standard";
  items: {
    name: string;
    context: string;
  }[];
}

export interface EducationEntry {
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  cgpa: string;
}
