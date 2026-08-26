export type ExperienceItem = {
  id: string;
  number: string;
  organization: string;
  role: string;
  date: string;
  project?: string;
  description: string;
  skills?: string[];
};

export const experience: ExperienceItem[] = [
  {
    id: "vcodez",
    number: "01",
    organization: "VCodez",
    role: "ML Intern",
    date: "Dec 2025 – Jan 2026",
    description:
      "Worked across a full machine learning pipeline, including data preprocessing, model building, training, and evaluation using Python and Google Colab.",
    skills: [
      "Python",
      "Machine Learning",
      "Data Preprocessing",
      "Model Training",
      "Google Colab",
    ],
  },
  {
    id: "cwisd",
    number: "02",
    organization: "Anna University C-WiSD",
    role: "ML Intern",
    date: "Dec 2024",
    project: "Machine Learning in System Design",
    description:
      "Completed a winter internship focused on machine learning in system design, with 80% attendance and recognition for punctuality and initiative.",
  },
];
