export const NAV_LINKS = [
  {
    label: "Home",
    id: "home",
  },
  {
    label: "Experience",
    id: "experience",
  },
  {
    label: "Skills",
    id: "skills",
  },
  {
    label: "Projects",
    id: "projects",
  },
  {
    label: "Contact",
    id: "contact",
  },
] as const;

export type NavSectionId = (typeof NAV_LINKS)[number]["id"];

export const SOCIAL_LINKS = {
  github: "https://github.com/manan222",

  linkedin:
    "https://www.linkedin.com/in/abdul-manan-ali-26774415a/",

  email: "abdulmanan222111@gmail.com",

  phone: "+923234314270",
};

export const PERSONAL_INFO = {
  name: "Abdul Manan Ali",

  role: "Senior Frontend Engineer",

  experience: "6+ Years",

  location: "Lahore, Pakistan",
};

export const TECH_STACK = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Tailwind CSS",
  "Material UI",
  "Redux",
];