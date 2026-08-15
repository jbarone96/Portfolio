export interface SkillGroup {
  title: string;
  description: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    description:
      "Building responsive, accessible product interfaces with maintainable component architecture.",
    skills: [
      "React",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Responsive Design",
      "Accessibility",
    ],
  },
  {
    title: "Backend",
    description:
      "Designing application logic, APIs, data models, authentication flows, and reliable backend systems.",
    skills: [
      "Node.js",
      "Express",
      "REST APIs",
      "PostgreSQL",
      "Prisma",
      "MongoDB",
      "Authentication",
      "Socket.io",
    ],
  },
  {
    title: "Product & Platform",
    description:
      "Connecting engineering decisions to product quality, analytics, deployment, and real-world business outcomes.",
    skills: [
      "UI/UX",
      "Git",
      "GitHub",
      "AWS",
      "CI/CD",
      "GA4",
      "GTM",
      "Braze",
    ],
  },
];