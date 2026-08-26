export type ProjectVisualId = "deepshield" | "gym";

export type Project = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  technologies: string[];
  ctaLabel: string;
  visual: ProjectVisualId;
};

export const projects: Project[] = [
  {
    id: "deepshield",
    number: "01",
    title: "DeepShield",
    subtitle: "AI-Powered Deepfake Detection Platform",
    description:
      "An AI deepfake detection platform built for a hackathon, designed to detect manipulated media using machine learning.",
    highlights: [
      "Media analysis workflow for manipulated content",
      "Machine learning models served through FastAPI",
      "Web interface built with Next.js",
      "Deployed on AWS",
    ],
    technologies: ["FastAPI", "TensorFlow", "AWS", "Next.js"],
    ctaLabel: "View Case Study",
    visual: "deepshield",
  },
  {
    id: "gym",
    number: "02",
    title: "Gym Management Platform",
    subtitle: "Multi-Tenant SaaS Platform",
    description:
      "A multi-tenant SaaS platform for managing gym members, subscriptions, trainers, and workout/diet plans.",
    highlights: [
      "Multi-tenant architecture (each gym operates as an isolated workspace)",
      "Member management and scheduling",
      "Subscription and billing handling",
      "Trainer and workout/diet plan tracking",
    ],
    technologies: ["Next.js", "Prisma", "PostgreSQL"],
    ctaLabel: "View Case Study",
    visual: "gym",
  },
];
