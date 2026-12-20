export const NAV_LINKS = ["About", "Skills", "Projects", "Experience", "Contact"];

export const ROLES = [
  "Full-Stack Developer | AI/ML Enthusiast | Java & DSA | ECE Undergraduate",
  "Full-Stack Developer Intern",
  "MERN Stack Developer Intern",
  "React Developer Intern",
  "Backend Developer Intern",
  "Software Developer Intern",
  "AI Application Development Intern",
];

export const QUICK_STATS = [
  { val: "7+", label: "Hackathons" },
  { val: "6", label: "Projects" },
  { val: "100+", label: "Health ID Users" },
  { val: "6 Wks", label: "AI Internship" },
];

export const HERO_BADGES = [
  "TypeScript",
  "Python",
  "React.js",
  "Node.js",
  "FastAPI",
  "PostgreSQL",
  "MongoDB",
];

export const ABOUT_TIMELINE = [
  {
    year: "2024 – 2028",
    title: "B.Tech in Electronics & Communication Engineering",
    place: "ABES Engineering College, Ghaziabad",
    icon: "🎓",
  },
  {
    year: "2025 – Present",
    title: "Full-Stack Web & Mobile Development",
    place: "React.js • React Native • Node.js • Express.js • FastAPI",
    icon: "💻",
  },
  {
    year: "Jun – Jul 2026",
    title: "AI Automation & Intelligent Solutions Intern",
    place: "BharatCares® • 6-Week Structured Internship",
    icon: "🚀",
  },
  {
    year: "2026 – Present",
    title: "Java DSA, Applied ML & FPGA / VLSI Design",
    place: "scikit-learn • PostgreSQL • Cadence Virtuoso • Vivado",
    icon: "⚡",
  },
];

export type SkillCategory =
  | "Frontend"
  | "Backend & APIs"
  | "Programming Languages"
  | "Databases"
  | "AI / ML"
  | "Core Computer Science"
  | "Cybersecurity"
  | "Tools & Engineering";

export interface SkillDef {
  name: string;
  cat: SkillCategory;
  color: string;
  icon: string;
  bg: string;
}

export const ALL_SKILLS: SkillDef[] = [
  // Frontend
  { name: "React.js", cat: "Frontend", color: "#61DAFB", icon: "https://cdn.simpleicons.org/react/black", bg: "#61DAFB" },
  { name: "React Native", cat: "Frontend", color: "#61DAFB", icon: "https://cdn.simpleicons.org/react/black", bg: "#20232A" },
  { name: "HTML5", cat: "Frontend", color: "#E34F26", icon: "https://cdn.simpleicons.org/html5/white", bg: "#E34F26" },
  { name: "CSS3", cat: "Frontend", color: "#1572B6", icon: "https://cdn.simpleicons.org/css/white", bg: "#1572B6" },
  { name: "Tailwind CSS", cat: "Frontend", color: "#06B6D4", icon: "https://cdn.simpleicons.org/tailwindcss/white", bg: "#06B6D4" },

  // Backend & APIs
  { name: "Node.js", cat: "Backend & APIs", color: "#339933", icon: "https://cdn.simpleicons.org/nodedotjs/white", bg: "#339933" },
  { name: "Express.js", cat: "Backend & APIs", color: "#000000", icon: "https://cdn.simpleicons.org/express/white", bg: "#000000" },
  { name: "FastAPI", cat: "Backend & APIs", color: "#009688", icon: "https://cdn.simpleicons.org/fastapi/white", bg: "#009688" },
  { name: "RESTful API Development", cat: "Backend & APIs", color: "#06B6D4", icon: "https://cdn.simpleicons.org/openapiinitiative/white", bg: "#06B6D4" },

  // Programming Languages
  { name: "Java", cat: "Programming Languages", color: "#F89820", icon: "https://cdn.simpleicons.org/openjdk/white", bg: "#F89820" },
  { name: "Python", cat: "Programming Languages", color: "#3776AB", icon: "https://cdn.simpleicons.org/python/white", bg: "#3776AB" },
  { name: "JavaScript", cat: "Programming Languages", color: "#F7DF1E", icon: "https://cdn.simpleicons.org/javascript/black", bg: "#F7DF1E" },
  { name: "TypeScript", cat: "Programming Languages", color: "#3178C6", icon: "https://cdn.simpleicons.org/typescript/white", bg: "#3178C6" },

  // Databases
  { name: "PostgreSQL", cat: "Databases", color: "#4169E1", icon: "https://cdn.simpleicons.org/postgresql/white", bg: "#4169E1" },
  { name: "MySQL", cat: "Databases", color: "#4479A1", icon: "https://cdn.simpleicons.org/mysql/white", bg: "#4479A1" },
  { name: "MongoDB", cat: "Databases", color: "#47A248", icon: "https://cdn.simpleicons.org/mongodb/white", bg: "#47A248" },

  // AI / ML
  { name: "scikit-learn", cat: "AI / ML", color: "#F7931E", icon: "https://cdn.simpleicons.org/scikitlearn/white", bg: "#F7931E" },
  { name: "Text Classification", cat: "AI / ML", color: "#8065E8", icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1'/></svg>", bg: "#8065E8" },
  { name: "AI-powered Apps", cat: "AI / ML", color: "#EC4899", icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><rect x='4' y='4' width='16' height='16' rx='4'/><path d='M9 9h6v6H9z'/></svg>", bg: "#EC4899" },

  // Core Computer Science
  { name: "Data Structures & Algorithms", cat: "Core Computer Science", color: "#8B5CF6", icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='16 18 22 12 16 6'/><polyline points='8 6 2 12 8 18'/></svg>", bg: "#8B5CF6" },
  { name: "OOP & Complexity", cat: "Core Computer Science", color: "#6366F1", icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><circle cx='12' cy='12' r='9'/><path d='M9 12h6M12 9v6'/></svg>", bg: "#6366F1" },
  { name: "OS & DBMS", cat: "Core Computer Science", color: "#3B82F6", icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><ellipse cx='12' cy='5' rx='9' ry='3'/><path d='M3 5v14a9 3 0 0 0 18 0V5'/><path d='M3 12a9 3 0 0 0 18 0'/></svg>", bg: "#3B82F6" },
  { name: "Problem Solving", cat: "Core Computer Science", color: "#F59E0B", icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polygon points='13 2 3 14 12 14 11 22 21 10 12 10 13 2'/></svg>", bg: "#F59E0B" },

  // Cybersecurity
  { name: "Network Security", cat: "Cybersecurity", color: "#3B82F6", icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z'/></svg>", bg: "#3B82F6" },
  { name: "Web App Security", cat: "Cybersecurity", color: "#F97316", icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><rect x='3' y='11' width='18' height='11' rx='2' ry='2'/><path d='M7 11V7a5 5 0 0 1 10 0v4'/></svg>", bg: "#F97316" },
  { name: "OWASP Top 10", cat: "Cybersecurity", color: "#EF4444", icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z'/><path d='m9 12 2 2 4-4'/></svg>", bg: "#EF4444" },
  { name: "Linux Fundamentals", cat: "Cybersecurity", color: "#FCC624", icon: "https://cdn.simpleicons.org/linux/black", bg: "#FCC624" },

  // Tools & Engineering
  { name: "Git", cat: "Tools & Engineering", color: "#F05032", icon: "https://cdn.simpleicons.org/git/white", bg: "#F05032" },
  { name: "GitHub", cat: "Tools & Engineering", color: "#181717", icon: "https://cdn.simpleicons.org/github/white", bg: "#181717" },
  { name: "Cadence Virtuoso", cat: "Tools & Engineering", color: "#EC4899", icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><rect x='4' y='4' width='16' height='16' rx='2'/><path d='M9 9h6v6H9z'/><path d='M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3'/></svg>", bg: "#EC4899" },
  { name: "Vivado (FPGA)", cat: "Tools & Engineering", color: "#FF6600", icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><rect x='4' y='4' width='16' height='16' rx='2'/><rect x='9' y='9' width='6' height='6'/><path d='M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2'/></svg>", bg: "#FF6600" },
  { name: "Arduino", cat: "Tools & Engineering", color: "#00979D", icon: "https://cdn.simpleicons.org/arduino/white", bg: "#00979D" },
  { name: "MATLAB", cat: "Tools & Engineering", color: "#D95319", icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='22 12 18 12 15 21 9 3 6 12 2 12'/></svg>", bg: "#D95319" },
  { name: "LTspice", cat: "Tools & Engineering", color: "#10B981", icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polygon points='13 2 3 14 12 14 11 22 21 10 12 10 13 2'/></svg>", bg: "#10B981" },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  "Frontend",
  "Backend & APIs",
  "Programming Languages",
  "Databases",
  "AI / ML",
  "Core Computer Science",
  "Cybersecurity",
  "Tools & Engineering",
];

export interface ProjectItem {
  title: string;
  desc: string;
  tech: string[];
  img: string;
  color: string;
  featured?: boolean;
  statusLabel?: string;
  video?: string;
  liveUrl?: string;
  githubUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    title: "Health ID – QR-based Emergency Medical ID",
    desc: "Developed an emergency medical platform with secure registration, QR-based medical record access for 100+ users, and a first-responder interface for quick retrieval of critical patient information.",
    tech: ["MERN Stack", "React.js", "Node.js", "Express.js", "MongoDB"],
    img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop&auto=format",
    color: "#00F5FF",
    featured: true,
    statusLabel: "Hackathon / Private Repo",
  },
  {
    title: "Padhlo – Student Notes & Learning App",
    desc: "Developed an Android student learning application with secure student authentication, branch/year-based access control, study material management, and RESTful backend APIs.",
    tech: ["MERN Stack", "React Native", "Expo", "Node.js", "Express.js", "MongoDB"],
    img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop&auto=format",
    color: "#8B5CF6",
    featured: true,
    statusLabel: "Mobile App Build",
  },
  {
    title: "TruthLens – Fake News Detection",
    desc: "Developed a full-stack fake news detection application using machine learning to classify news articles as real or fake, pairing a React frontend with FastAPI prediction APIs and PostgreSQL.",
    tech: ["React", "FastAPI", "Python", "scikit-learn", "PostgreSQL"],
    img: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&h=400&fit=crop&auto=format",
    color: "#3B82F6",
    featured: true,
    statusLabel: "Full-Stack ML App",
  },
  {
    title: "Electronic Voting Machine",
    desc: "Developed an Arduino-based electronic voting machine with switch-controlled voting functionality, input validation to prevent invalid votes, real-time vote counting, and election result display.",
    tech: ["Arduino", "C/C++"],
    img: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?w=600&h=400&fit=crop&auto=format",
    video: "./images/video.mp4",
    color: "#10B981",
    featured: true,
    statusLabel: "Hardware Prototype",
  },
  {
    title: "Swad Yatra",
    desc: "Responsive Indian cuisine discovery web application built with React and REST API integration, enabling users to browse regional dishes, search recipes, and inspect meal details.",
    tech: ["React", "CSS3", "REST API"],
    img: "./images/Swad_yatra.png",
    color: "#FF6B6B",
    liveUrl: "https://swad-yatra.vercel.app/",
    githubUrl: "https://github.com/Vinaygkp/Swad_Yatra",
  },
  {
    title: "Shri Mata Vaishno Devi – Divine Journey Experience",
    desc: "Interactive pilgrimage web experience featuring a scroll-driven 128-frame canvas animation, route timeline, booking modal, Aarti audio popup, gallery lightbox, and responsive navigation.",
    tech: ["HTML5", "CSS3", "JavaScript", "Node.js"],
    img: "./images/Vaishno_devi.png",
    color: "#F59E0B",
    liveUrl: "https://shri-mata-vaishno-devi.vercel.app/",
    githubUrl: "https://github.com/Vinaygkp/Shri_Mata_Vaishno_Devi",
  },
];

export interface ExperienceItem {
  role: string;
  company: string;
  type: "Internship" | "Project Work" | "Academic Lab" | "Self-Learning";
  period: string;
  desc: string;
  color: string;
  tags: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "AI Automation & Intelligent Solutions Intern",
    company: "BharatCares®",
    type: "Internship",
    period: "June 2026 – July 2026",
    desc: "Built and tested AI automation workflows and intelligent solution prototypes during a structured 6-week internship. Collaborated on problem scoping and workflow design to automate repetitive tasks using AI-driven logic.",
    color: "#00F5FF",
    tags: ["AI Automation", "Intelligent Solutions", "Workflow Design", "Python"],
  },
  {
    role: "Full-Stack & Mobile Project Builder",
    company: "Personal & Hackathon Projects",
    type: "Project Work",
    period: "2025 – Present",
    desc: "Developed full-stack web and mobile applications including Health ID (MERN), Padhlo (React Native & Expo), TruthLens (FastAPI + scikit-learn + PostgreSQL), and Swad Yatra.",
    color: "#8B5CF6",
    tags: ["React.js", "React Native", "Node.js", "FastAPI", "PostgreSQL", "MongoDB"],
  },
  {
    role: "FPGA & Digital Logic Design",
    company: "ABES Engineering College Lab",
    type: "Academic Lab",
    period: "2025 – Present",
    desc: "Applied FPGA design concepts using Vivado to develop and simulate digital logic circuits through schematic and HDL-based workflows, alongside Arduino embedded hardware prototypes.",
    color: "#3B82F6",
    tags: ["Vivado (FPGA)", "HDL", "Schematic Design", "Arduino"],
  },
  {
    role: "DSA & Core CS Problem Solving",
    company: "Java & Python Practice",
    type: "Self-Learning",
    period: "2025 – Present",
    desc: "Practicing Data Structures & Algorithms, OOP, Operating Systems, DBMS, and Time & Space Complexity analysis, demonstrated across 7+ hackathons.",
    color: "#F59E0B",
    tags: ["Java", "Python", "DSA", "OOP", "DBMS"],
  },
  {
    role: "VLSI Design Learner",
    company: "Cadence Virtuoso Practice",
    type: "Self-Learning",
    period: "2026 – Present",
    desc: "Exploring VLSI design and CMOS circuit implementation using Cadence Virtuoso, gaining hands-on experience in transistor-level schematic design, CMOS inverter/NAND gates, and circuit simulation.",
    color: "#EC4899",
    tags: ["VLSI Design", "Cadence Virtuoso", "CMOS", "Schematic Design", "Circuit Simulation"],
  },
  {
    role: "Cybersecurity Learner",
    company: "Self-Learning",
    type: "Self-Learning",
    period: "2026 – Present",
    desc: "Exploring network security fundamentals, web application security, Linux fundamentals, and OWASP Top 10 concepts to build secure full-stack applications.",
    color: "#10B981",
    tags: ["Cybersecurity", "Network Security", "Web Security", "OWASP Top 10", "Linux"],
  },
];
