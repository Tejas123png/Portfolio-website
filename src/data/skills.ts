export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    label: "Languages",
    items: ["Go", "Java", "JavaScript", "TypeScript", "Python", "C", "SQL"],
  },
  {
    id: "web-frameworks",
    label: "Web & Frameworks",
    items: ["HTML5", "CSS3", "React.js", "Node.js", "Express.js", "FastAPI"],
  },
  {
    id: "databases",
    label: "Databases",
    items: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "Supabase"],
  },
  {
    id: "devops-cloud",
    label: "DevOps & Cloud",
    items: ["Docker", "CI/CD", "GitHub Actions", "AWS EC2", "Cloud Deployment"],
  },
  {
    id: "development-tools",
    label: "Development & Tools",
    items: [
      "Database Design",
      "API Integration",
      "PostgreSQL Optimization",
      "Git",
      "GitHub",
      "Hoppscotch",
      "Ollama",
    ],
  },
  {
    id: "core-cs",
    label: "Core CS",
    items: [
      "Object-Oriented Programming (OOP)",
      "DBMS",
      "Computer Networks",
    ],
  },
];
