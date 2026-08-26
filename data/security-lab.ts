export type SecurityLabArea = {
  id: string;
  number: string;
  title: string;
  topics: string[];
};

export const securityLabIntro =
  "Security domains I am actively learning — not a list of completed labs or rankings.";

export const securityLab: SecurityLabArea[] = [
  {
    id: "web",
    number: "01",
    title: "Web Security",
    topics: [],
  },
  {
    id: "network",
    number: "02",
    title: "Network Security",
    topics: [],
  },
  {
    id: "ethical",
    number: "03",
    title: "Ethical Hacking",
    topics: [],
  },
];
