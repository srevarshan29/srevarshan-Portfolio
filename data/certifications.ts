export type CertificationStatus = "completed" | "in-progress";

export type Certification = {
  id: string;
  title: string;
  provider: string;
  program?: string;
  date?: string;
  status: CertificationStatus;
};

export const certifications: Certification[] = [
  {
    id: "ibm-fundamentals",
    title: "Cybersecurity Fundamentals",
    provider: "IBM SkillsBuild",
    date: "Feb 2025",
    status: "completed",
  },
  {
    id: "next-gen-bootcamp",
    title: "Next-Gen Cybersecurity Bootcamp",
    provider: "Shiv Nadar University × IIT Madras",
    program: "MeitY ISEA",
    date: "Mar 2026",
    status: "completed",
  },
  {
    id: "ethical-hacking-workshop",
    title: "Ethical Hacking Workshop",
    provider: "IIT Madras / Entrench Electronics",
    date: "Feb 2025",
    status: "completed",
  },
  {
    id: "cpt",
    title: "CPT",
    provider: "",
    program: "Exam scheduled",
    status: "in-progress",
  },
];
