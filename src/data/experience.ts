export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  summary: string;
  responsibilities: string[];
  platformOverview?: { label: string; detail?: string }[];
}

export const experience: ExperienceItem[] = [
  {
    id: "aether-shield",
    role: "Full Stack Development Intern",
    company: "Aether Shield Technologies, Amsterdam, Netherlands",
    duration: "November 2025 – August 2026",
    summary:
      "Built a production-oriented social media automation platform from scratch—handling distributed scheduling, concurrent media uploads, and backend reliability—and contributed to front-end design and development of a company website.",
    responsibilities: [
      "Stopped duplicate social media posts across multiple servers by building distributed scheduling with database locks.",
      "Prevented server memory crashes during simultaneous uploads by sending media directly to cloud storage.",
      "Built fast, scalable dashboards using indexed PostgreSQL queries and aggregate API endpoints.",
      "Blocked users from bypassing plan limits with atomic database transactions.",
      "Kept the platform stable during third-party outages using API timeouts and fallbacks.",
      "Protected each customer’s media files with user-specific storage access rules.",
      "Designed and developed front-end website pages, improving layout, user interface, responsiveness, and overall user experience.",
    ],
    platformOverview: [
      {
        label: "Social-Media-Marketing-Automation-Tool",
        detail: "Social media scheduling and management platform",
      },
      {
        label: "Experience",
        detail: "Responsive web interface with EJS templates",
      },
      {
        label: "Application Layer",
        detail: "Node.js + Express",
      },
      {
        label: "Data & Storage",
        detail: "Supabase + PostgreSQL",
      },
      {
        label: "Integrations",
        detail: "Social media publishing APIs",
      },
      {
        label: "Core Capabilities",
        detail: "Scheduled publishing, media uploads, dashboard analytics, and account management",
      },
    ],
  },
];
