export type SkillGroup = {
  id: string;
  title: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    items: ["Ethical Hacking", "Network Security"],
  },
  {
    id: "development",
    title: "Programming & Development",
    items: ["Python", "JavaScript", "HTML", "CSS", "Next.js", "FastAPI", "Prisma"],
  },
  {
    id: "ml",
    title: "AI / Machine Learning",
    items: [
      "Machine Learning",
      "TensorFlow",
      "Data Preprocessing",
      "Model Training",
      "Google Colab",
    ],
  },
  {
    id: "cloud",
    title: "Cloud / Infrastructure",
    items: ["AWS", "PostgreSQL"],
  },
];
