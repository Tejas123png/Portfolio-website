import { SHOWCASE_IMAGES } from "./showcase";

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  problem: string;
  solution: string;
  architecture: string;
  features: string[];
  challenges: string;
  lessons: string;
  github?: string;
  live?: string;
  image?: string;
  status: "Completed" | "In Progress";
}

export const projects: Project[] = [
  {
    id: "website-uptime-monitoring",
    title: "Website Uptime Monitoring System",
    description:
      "A full-stack website uptime tracker with a Go REST API, Supabase PostgreSQL storage, and a live React dashboard for status, latency, and availability charts.",
    technologies: ["Go", "PostgreSQL (Supabase)", "pgx", "React", "Vite", "Recharts"],
    problem:
      "Web services need continuous, reliable health monitoring that avoids overlapping checks, handles timeouts gracefully, and prevents SSRF vulnerabilities when probing user-submitted URLs.",
    solution:
      "Built a Go (net/http) REST API backed by Supabase PostgreSQL (pgxpool) with a bounded background scheduler and a live React + Recharts dashboard.",
    architecture:
      "React + Vite frontend → Go (net/http) REST API & bounded background scheduler (max 5 concurrent checks) → Supabase PostgreSQL (pgxpool).",
    features: [
      "Automated background health-check scheduler (max 5 concurrent, no overlapping runs, structured logs, safe shutdown)",
      "SSRF protection blocking localhost, private networks, and cloud metadata IPs, with timeouts and provider fallback detection",
      "Live React dashboard with status, latency, and availability charts, add/edit/delete monitors, and light/dark mode",
    ],
    challenges:
      "Preventing SSRF attacks on arbitrary user-configured monitor URLs while keeping concurrent background checks bounded and cleanly shut down on exit.",
    lessons:
      "Enforcing network-level IP validation before dialing and bounding worker concurrency early makes the scheduler predictable under load.",
    github: "https://github.com/Tejas123png/Website_uptime_Monitoring",
    live: "",
    image: SHOWCASE_IMAGES.uptimeMonitor,
    status: "Completed",
  },
  {
    id: "polarsync",
    title: "PolarSync: Edge-First Telemetry & AI Station Management",
    description:
      "An edge-first telemetry and Digital Twin dashboard for Antarctic stations, featuring crash-safe offline buffering and local AI fault diagnosis.",
    technologies: ["Python", "Flask", "React", "SQLite (WAL)", "Ollama", "Chart.js"],
    problem:
      "Remote Antarctic stations experience frequent network blackouts and poor connectivity, risking telemetry data loss and delaying fault diagnosis.",
    solution:
      "Built an edge-first platform with a crash-safe SQLite (WAL) buffer, priority-based syncing (P1 → P2 → P3), and offline AI fault diagnosis powered by local Ollama (DeepSeek).",
    architecture:
      "Edge telemetry collectors → SQLite (WAL) crash-safe buffer & priority sync queue → Flask API + local Ollama (DeepSeek) job queue → React & Chart.js Digital Twin dashboard.",
    features: [
      "Real-time telemetry and Digital Twin dashboard resilient to poor connectivity",
      "Crash-safe SQLite (WAL) buffer with priority syncing (P1 → P2 → P3) to prevent data loss during blackouts",
      "Offline AI fault diagnosis using local Ollama (DeepSeek) and a background job queue",
    ],
    challenges:
      "Guaranteeing zero data loss during abrupt network blackouts while prioritizing critical P1 telemetry over lower-priority data when connectivity resumes.",
    lessons:
      "Combining SQLite WAL mode with explicit priority queues and local LLM inference decouples critical station operations from cloud availability.",
    github: "https://github.com/Tejas123png/Digital-Platform-for-efficient-remote-management-of-Indian-Antarctic-Research-Stations",
    live: "",
    image: SHOWCASE_IMAGES.polarSync,
    status: "Completed",
  },
  {
    id: "novamind",
    title: "NovaMind: AI Conversational Chat Platform",
    description:
      "A full-stack AI conversational platform powered by the Google Gemini API, featuring secure authentication, persistent chat history, and Three.js visuals.",
    technologies: [
      "React 19",
      "Node.js",
      "Express 5",
      "MongoDB (Mongoose)",
      "Gemini API",
      "JWT",
      "Three.js",
    ],
    problem:
      "Users need a responsive, secure conversational AI interface with private persistent chat sessions and flexible deployment across frontend and backend hosts.",
    solution:
      "Developed a full-stack chatbot using React 19, Express 5, MongoDB Atlas, and the Google Gemini API with bcrypt password hashing and HTTP-only JWT cookies.",
    architecture:
      "React 19 + Three.js client → Express 5 REST API (JWT HTTP-only cookies) → MongoDB Atlas (Mongoose) & Google Gemini API.",
    features: [
      "Full-stack AI chatbot powered by the Google Gemini API with formatted replies and code highlighting",
      "Secure user accounts and private chats using bcrypt hashing and HTTP-only JWT cookies (create, rename, delete chats)",
      "Responsive chat UI with Three.js visuals and flexible deployment pipelines for Vercel/Render",
    ],
    challenges:
      "Designing clean authentication and session isolation with HTTP-only JWT cookies while supporting both combined and separate frontend/backend deployments.",
    lessons:
      "Keeping API contracts stateless and environment-driven simplifies deploying across Vercel and Render without code changes.",
    github: "https://github.com/Tejas123png/AI-Powered-Conversational-Chat-Platform",
    live: "",
    image: SHOWCASE_IMAGES.novaMind,
    status: "Completed",
  },
];
