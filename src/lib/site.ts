export function getSiteUrl() {
  const envUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.SITE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined) ||
    "https://admapro.vercel.app";

  const normalized = envUrl.startsWith("http") ? envUrl : `https://${envUrl}`;
  return normalized.replace(/\/+$/, "");
}

export const siteUrl = getSiteUrl();

export const site = {
  name: "ADMA PRO",
  fullName: "Abizera Dieu Merci Amen",
  shortName: "Abizera Dieu Merci",
  title: "Creative Technologist",
  tagline: "Technology Meets Creativity.",
  description:
    "ADMA PRO is the professional portfolio of Abizera Dieu Merci Amen, a creative technologist from Rwanda exploring software development, web technologies, graphic design, video editing, and digital content creation.",
  location: "Rwanda",
  github: "https://github.com/ADMAPRO1",
  githubHandle: "ADMAPRO1",
  url: siteUrl,
  email: "abizeradieu1106@gmail.com",
  socials: {
    github: "https://github.com/ADMAPRO1",
    linkedin: "https://www.linkedin.com/in/admapro",
    instagram: "https://www.instagram.com/m3rci.01/",
    youtube: "", // TODO: add verified YouTube URL
    facebook: "", // TODO: add verified Facebook URL
  },
  ogImage: "/og-image.svg",
  portrait: "/images/adma-pro-portrait-hero.jpeg",
  portraitAbout: "/images/adma-pro-portrait-about.jpeg",
  keywords: [
    "ADMA PRO",
    "Abizera Dieu Merci Amen",
    "Abizera Dieu Merci",
    "ADMA PRO Rwanda",
    "ADMA PRO Developer",
    "Abizera Programmer",
    "ADMA PRO Graphic Designer",
    "Abizera Video Editor",
    "ADMA PRO Portfolio",
    "Abizera Dieu Merci Portfolio",
    "Creative Technologist Rwanda",
    "Software Developer Rwanda",
  ],
} as const;

export const sameAsLinks: string[] = Object.values(site.socials).filter((value) => value.length > 0);

export type Project = {
  slug: string;
  name: string;
  category: "software" | "concept";
  summary: string;
  problem: string;
  objectives: string[];
  contribution: string;
  technologies: string[];
  status: "Live" | "In Development" | "Concept";
  liveUrl?: string;
  apiUrl?: string;
  githubUrl?: string;
  highlights: string[];
  image?: string;
};

export const projects: Project[] = [
  {
    slug: "smart-attendance-system",
    name: "Smart Attendance System",
    category: "software",
    summary:
      "A school attendance management project using RFID technology to record attendance and keep parents informed.",
    problem:
      "Manual attendance tracking is slow, error-prone, and leaves parents unaware of their children's arrival at school.",
    objectives: [
      "Digitize student attendance recording with RFID.",
      "Provide role-based access for students, parents, teachers, and administrators.",
      "Notify parents when a student arrives.",
      "Centralize attendance data through a backend API and database.",
    ],
    contribution:
      "Designed and developed the project across frontend and backend integration, including attendance workflows, role-based interfaces, and API-connected data management.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "RFID", "REST API"],
    status: "Live",
    liveUrl: "https://smart-attendance-frontend.netlify.app/",
    apiUrl: "https://smart-attendance-backend-vn8a.onrender.com/api",
    githubUrl: "https://github.com/ADMAPRO1",
    highlights: [
      "RFID-based attendance recording",
      "Student, parent, teacher, and admin roles",
      "Parent arrival notifications",
      "Backend API and database integration",
    ],
  },
  {
    slug: "nexus-business-os",
    name: "Nexus Business OS",
    category: "concept",
    summary:
      "A multi-tenant business management software concept designed to unify operations, roles, and data in one platform.",
    problem:
      "Small and growing businesses often rely on disconnected tools, making operations fragmented and hard to scale.",
    objectives: [
      "Provide a unified dashboard for business operations.",
      "Support multi-tenant architecture for multiple businesses.",
      "Implement role-based access control.",
      "Enable database-driven workflows with room for AI-assisted operations.",
    ],
    contribution:
      "Concept, product direction, and system design for a modular, multi-tenant business operating platform.",
    technologies: ["Next.js", "TypeScript", "Node.js", "Database Design", "RBAC", "AI Integration"],
    status: "In Development",
    githubUrl: "https://github.com/ADMAPRO1",
    highlights: [
      "Multi-tenant architecture",
      "Role-based access control",
      "Dashboard interfaces",
      "AI-assisted business operations (planned)",
    ],
  },
  {
    slug: "ai-resume-builder",
    name: "AI Resume Builder",
    category: "concept",
    summary:
      "An AI-powered resume-building application concept focused on professional templates and ATS-friendly output.",
    problem:
      "Many job seekers struggle to create clear, professional, ATS-compatible resumes quickly.",
    objectives: [
      "Offer professional, structured resume templates.",
      "Guide users with AI-assisted content suggestions.",
      "Produce ATS-oriented, clean document formatting.",
      "Support easy editing and PDF export.",
    ],
    contribution:
      "Product concept and application design for an accessible, AI-assisted resume creation experience.",
    technologies: ["Next.js", "TypeScript", "AI APIs", "PDF Generation", "Tailwind CSS"],
    status: "Concept",
    githubUrl: "https://github.com/ADMAPRO1",
    highlights: [
      "Professional templates",
      "ATS-oriented formatting",
      "User-friendly editing",
      "PDF export (planned)",
    ],
  },
  {
    slug: "smartguard-workplace-os",
    name: "SmartGuard Attendance & Workplace OS",
    category: "concept",
    summary:
      "A workplace management and attendance software concept for managing employees, visitors, and access.",
    problem:
      "Workplaces need a reliable way to track attendance, manage visitors, and control access from a single system.",
    objectives: [
      "Manage employee attendance and records.",
      "Handle visitor registration and tracking.",
      "Provide an administrator dashboard.",
      "Support secure authentication and access management.",
    ],
    contribution:
      "System concept and product planning for a secure, integrated workplace operations platform.",
    technologies: ["Web App", "Authentication", "RBAC", "Database", "Dashboard UI"],
    status: "Concept",
    githubUrl: "https://github.com/ADMAPRO1",
    highlights: [
      "Employee & visitor management",
      "Administrator dashboard",
      "Authentication and access management",
      "Workplace operations workflows",
    ],
  },
];

export const disciplines = [
  {
    title: "Programming & Web Development",
    description:
      "Building web applications and digital products with clean, functional code.",
    points: ["HTML, CSS, JavaScript", "PHP & MySQL", "Web apps & APIs", "Git & GitHub"],
  },
  {
    title: "Graphic Design",
    description:
      "Crafting visual identities and graphics that communicate clearly and memorably.",
    points: ["Branding & identity", "Marketing materials", "Social media graphics", "Layout & composition"],
  },
  {
    title: "Video Editing & Content",
    description:
      "Telling stories through edited video and purposeful digital content.",
    points: ["Video editing", "Digital storytelling", "Social media content", "Promotional videos"],
  },
  {
    title: "Creative Media & Audio",
    description:
      "Exploring sound, rhythm, and performance as part of a creative practice.",
    points: ["DJ performance", "Music mixing", "Sound engineering interests", "Drumming"],
  },
];

export const services = [
  {
    title: "Website Design & Development",
    description:
      "Modern, responsive websites built with attention to structure, performance, and clarity.",
    status: "Available",
  },
  {
    title: "Frontend Implementation",
    description:
      "Clean, accessible interfaces that bring designs to life across devices.",
    status: "Available",
  },
  {
    title: "Backend & Database Applications",
    description:
      "Basic database-driven applications and API-connected features for real-world needs.",
    status: "Available",
  },
  {
    title: "Graphic Design",
    description:
      "Branding, promotional graphics, and visual materials for digital and print use.",
    status: "Available",
  },
  {
    title: "Video Editing",
    description:
      "Edited videos for promotions, social media, and creative storytelling.",
    status: "Available",
  },
  {
    title: "Social Media Content Creation",
    description:
      "Purposeful digital content designed to engage and communicate your message.",
    status: "Available",
  },
  {
    title: "Digital Branding",
    description:
      "Cohesive visual direction to help a person or business show up consistently.",
    status: "Available",
  },
  {
    title: "AI-Powered Applications",
    description:
      "Exploring and building practical AI-assisted tools and experiences.",
    status: "In Development",
  },
];

