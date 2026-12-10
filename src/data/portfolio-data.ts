/**
 * Portfolio Data
 * Single source of truth for all portfolio content
 */

import type {
  PersonalInfo,
  Experience,
  Writing,
  Speaking,
  Project,
  Education,
  SocialLink,
} from "@/types/portfolio";
import profileImage from "@/assets/nandha-profile.jpeg.asset.json";

// ===== Portfolio Data =====

export const personalInfo: PersonalInfo = {
  name: "Nandha Kumar N",
  title: "B.Tech in Artificial Intelligence and Data Science | Software & AI Systems Engineer",
  location: { city: "Namakkal, Tamil Nadu", country: "India" },
  website: "",
  email: "nandha97151@gmail.com",
  avatar: profileImage.url,
  bio: "I'm a B.Tech student in Artificial Intelligence and Data Science at KPR College of Engineering & Technology. I build practical systems across machine learning, computer vision, IoT, and full-stack development—from touchless computer-vision tools and bilingual voice assistants to sensor-based safety platforms. I'm seeking internship opportunities in AI/ML and software engineering.",
  skills: "Python, Java, C, SQL, TypeScript, JavaScript, Embedded C++, OpenCV, MediaPipe Hands, Gemini, NLP, Image Captioning, React, Next.js, Spring Boot, JPA/Hibernate, Node.js, Tailwind CSS, ESP32, 2D LiDAR, JSN-SR04T, MQ-4, DS18B20, AWS, Google Cloud Platform, Git, GitHub, VS Code, Linux, Leaflet GIS, Recharts",
};

export const experience: Experience[] = [];

export const writing: Writing[] = [];

export const speaking: Speaking[] = [];

export const projects: Project[] = [
  {
    id: "alpha",
    name: "ALPHA — Multimodal AI Voice Assistant",
    description: "A bilingual Tamil/English desktop and cloud assistant with speech routing, Gemini-powered responses, fallback NLP rules, and desktop automation.",
    techStack: ["Python", "Electron", "React", "TypeScript", "Gemini", "Web Speech API", "SQLite"],
    status: "active",
  },
  {
    id: "airdrawer",
    name: "AirDrawer — Touchless 3D Hand-Tracking Canvas",
    description: "A touch-free drawing canvas using 21-point MediaPipe hand tracking, motion smoothing, and gesture-based shape recognition.",
    techStack: ["Python", "OpenCV", "MediaPipe Hands", "NumPy", "HTML Canvas", "JavaScript"],
    status: "active",
  },
  {
    id: "biosense",
    name: "BioSense — IoT Biogas Safety & Automation",
    description: "An ESP32 monitoring platform for temperature, methane, pH, flow, and slurry level, with automatic emergency response to gas leaks.",
    techStack: ["ESP32", "Embedded C++", "React", "TypeScript", "Tailwind CSS", "Recharts", "REST telemetry"],
    status: "active",
  },
  {
    id: "agrosmart",
    name: "AgroSmart — Precision Agriculture Platform",
    description: "An agriculture portal for real-time soil telemetry, weather forecasts, irrigation support, and interactive GIS farm mapping.",
    techStack: ["Next.js", "TypeScript", "Prisma", "SQLite/PostgreSQL", "Leaflet GIS", "Recharts"],
    status: "active",
  },
  {
    id: "voicemart",
    name: "VoiceMart AI — Voice Commerce",
    description: "A voice-first shopping experience with hands-free product search, natural spoken filters, automated checkout, and merchant demand insights.",
    techStack: ["React", "Vite", "Tailwind CSS", "Web Speech API", "NLP"],
    status: "active",
  },
  {
    id: "lost-found",
    name: "Lost & Found — Campus Web Application",
    description: "A campus recovery platform with student and admin roles, unique item tracking, image uploads, and ownership verification workflows.",
    techStack: ["Java", "Spring Boot", "Spring Data JPA", "Spring Security", "MySQL", "Thymeleaf"],
    status: "active",
  },
  {
    id: "ideafusion",
    name: "IdeaFusion — AI Research Lab",
    description: "An AI research assistant for problem feasibility scoring, category exploration, and solution validation.",
    techStack: ["Next.js", "TypeScript", "Gemini API", "Firebase"],
    status: "active",
  },
  {
    id: "smart-campus",
    name: "Smart Campus — Student Information System",
    description: "A student platform with attendance analytics, threshold alerts, timetable scheduling, and hall-ticket generation.",
    techStack: ["Next.js", "React", "NextAuth", "Recharts"],
    status: "active",
  },
  {
    id: "shopnova",
    name: "ShopNova — Full-Stack E-Commerce",
    description: "An online store with a product catalog, cart and checkout flow, six-stage order tracking, and GST invoice generation.",
    techStack: ["Next.js", "TypeScript", "Prisma", "Tailwind CSS"],
    status: "active",
  },
  {
    id: "lets-go-machi",
    name: "Let's Go Machi — AI Travel Planner",
    description: "An interactive travel planner with world maps, AI itinerary building, multi-currency budgeting, and smart packing suggestions.",
    techStack: ["Next.js", "Leaflet GIS", "Recharts"],
    status: "active",
  },
];

export const education: Education[] = [
  {
    id: "edu-1",
    institution: "KPR College of Engineering & Technology",
    degree: "B.Tech",
    field: "Artificial Intelligence & Data Science",
    startYear: "2025",
    endYear: "2029",
    location: "Coimbatore, Tamil Nadu",
    details: "Autonomous institution affiliated with Anna University",
  },
  {
    id: "edu-2",
    institution: "Little Angel Higher Secondary School",
    degree: "HSC",
    field: "Computer Science & Mathematics",
    startYear: "",
    endYear: "2025",
    location: "Tamil Nadu",
  },
];

export const socialLinks: SocialLink[] = [
  {
    platform: "LinkedIn",
    username: "nandhakumar1234",
    url: "https://www.linkedin.com/in/nandhakumar1234/",
  },
  {
    platform: "GitHub",
    username: "nandha97151-lab",
    url: "https://github.com/nandha97151-lab",
  },
];