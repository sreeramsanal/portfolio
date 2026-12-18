import type { ExperienceEntry } from "@/types/portfolio";
import { PROFILE } from "@/data/profile";

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: "experion",
    company: "Experion Technologies",
    period: "February 2022 – Present",
    startYear: "2022",
    endYear: "Now",
    designation: PROFILE.currentExperionDesignation,
    isDesignationPlaceholder: false,
    summary:
      "Working across two distinct product domains in cross-platform mobile and web development, focusing on maintainable React Native, React, and TypeScript applications.",
    domains: [
      {
        id: "workforce",
        label: "Workforce Technology",
        title: "Workforce Development & Talent Management Platform",
        summary:
          "A platform in the workforce technology domain connecting individuals, organizations, employers, and educational institutions through skills development, career opportunities, and talent management.",
        technologies: ["React", "React Native", "TypeScript", "Node.js"],
      },
      {
        id: "digital-health",
        label: "Digital Health",
        title: "Digital Health & Cognitive Support Platform",
        summary:
          "A digital health application focused on supporting individuals and caregivers through personalized routines, visual activity guides, and daily living assistance.",
        technologies: ["React Native", "React", "TypeScript"],
      },
    ],
    technologies: ["React Native", "React", "TypeScript", "Node.js"],
  },
  {
    id: "infosys",
    company: "Infosys",
    period: "October 2018 – February 2022",
    startYear: "2018",
    endYear: "2022",
    designation: "Senior Systems Engineer",
    summary:
      "Contributed to a multi-platform OTT streaming application spanning connected TVs and mobile platforms, working across ReNative/React UI, native Swift for tvOS/iOS, and Node.js backend integration.",
    platforms: ["Apple TV", "Android TV", "Mobile platforms", "Roku"],
    capabilities: [
      "Authentication",
      "Live TV streaming",
      "Electronic Program Guide (EPG)",
      "On-demand content",
      "Video player",
      "Trick mode",
      "Catch-up",
      "Content search",
    ],
    responsibilities: [
      "UI design and development using ReNative with React props, state, lifecycle methods, and Redux.",
      "UI development and REST API integration using Swift for tvOS and iOS.",
      "Backend development using Node.js and MongoDB.",
    ],
    technologies: [
      "ReNative",
      "React",
      "tvOS",
      "iOS",
      "Swift",
      "Node.js",
      "MongoDB",
      "Xcode",
      "Redux",
    ],
  },
  {
    id: "ey",
    company: "EY",
    period: "December 2017 – October 2018",
    startYear: "2017",
    endYear: "2018",
    designation: "Contractor / Intern",
    summary:
      "Early-career engineering focused exclusively on augmented reality prototyping across marker-based and markerless tracking workflows using Unity3D, Vuforia, and Kudan.",
    highlights: [
      {
        title: "Augmented Reality Proof of Concepts",
        description:
          "Built AR proof of concepts including an AR video player, AR games, and virtual buttons using Vuforia and Kudan with both marker-based and markerless AR.",
      },
      {
        title: "Virtual Design Review & Planning Using AR & Drones",
        description:
          "Developed a markerless AR application paired with drone imagery to help constructors visualize planned building structures directly on site before construction.",
      },
    ],
    technologies: ["Unity3D", "Vuforia", "Kudan", "Marker-based AR", "Markerless AR"],
  },
];
