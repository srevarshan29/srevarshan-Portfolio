export type SiteSettings = {
  name: string;
  shortName: string;
  title: string;
  email: string;
  linkedin: string;
  github: string;
  availability: string;
  portraitSrc: string | null;
  portraitAlt: string;
  seoTitle: string;
  seoDescription: string;
};

export type HeroContent = {
  eyebrow: string;
  headlineLine1: string;
  headlineLine2: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  linkedinLabel: string;
};

export type AboutContent = {
  label: string;
  headline: string;
  paragraphs: string[];
  education: string[];
  focus: string[];
  career: string[];
};

export type ExperienceItem = {
  id: string;
  sortOrder: number;
  organization: string;
  role: string;
  date: string;
  project?: string | null;
  description: string;
  skills: string[];
};

export type ProjectVisualKey = "deepshield" | "gym" | "none";

export type Project = {
  id: string;
  sortOrder: number;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  technologies: string[];
  ctaLabel: string;
  projectUrl?: string | null;
  githubUrl?: string | null;
  visual: ProjectVisualKey;
  featured: boolean;
};

export type SkillGroup = {
  id: string;
  sortOrder: number;
  title: string;
  items: string[];
};

export type CertificationStatus = "completed" | "in-progress";

export type Certification = {
  id: string;
  sortOrder: number;
  title: string;
  provider: string;
  program?: string | null;
  date?: string | null;
  status: CertificationStatus;
  credentialUrl?: string | null;
};

export type SecurityLabArea = {
  id: string;
  sortOrder: number;
  title: string;
  topics: string[];
};

export type SecurityLabContent = {
  intro: string;
  areas: SecurityLabArea[];
};

export type ContactContent = {
  label: string;
  headline: string;
  headlineAccent: string;
  description: string;
};

export type PortfolioContent = {
  site: SiteSettings;
  hero: HeroContent;
  about: AboutContent;
  contact: ContactContent;
  experience: ExperienceItem[];
  projects: Project[];
  skillGroups: SkillGroup[];
  certifications: Certification[];
  securityLab: SecurityLabContent;
  currentFocus: string[];
  techStack: string[];
  updatedAt?: string | null;
};
