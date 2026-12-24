export const NAV_LINKS = ["About", "Skills", "Projects", "Experience", "Contact"];

export const ROLES = [
  "MERN Stack Developer",
  "Software Developer",
  "Backend Developer",
  "AI/ML Enthusiast",
  "Java & DSA Programmer",
  "Cybersecurity Enthusiast",
  "ECE Undergraduate"
];

export const QUICK_STATS = [
  { val: "10+", label: "Projects Built" },
  { val: "7+", label: "Hackathons" },
  { val: "200+", label: "LeetCode Problems" },
];

export const HERO_BADGES: string[] = [
  "TypeScript",
  "Python",
  "React.js",
  "Node.js",
  "FastAPI",
  "PostgreSQL",
  "MongoDB",
];

export const TECH_STACK = [
  // Programming
  "Java",
  "C++",
  "Python",
  "JavaScript",
  "TypeScript",

  // Frontend
  "React.js",
  "React Native",
  "Tailwind CSS",

  // Backend
  "Node.js",
  "Express.js",
  "FastAPI",
  "REST APIs",

  // Databases
  "PostgreSQL",
  "MySQL",
  "MongoDB",

  // Cybersecurity
  "Network Security",
  "Web Application Security",
  "OWASP Top 10",
  "Linux",
  "Ethical Hacking",
  "Vulnerability Assessment",

  // Tools
  "Git",
  "GitHub",
  "Kali Linux",
  "Wireshark",
];


export const ABOUT_TIMELINE = [
  {
    year: "2024 – 2028",
    title: "B.Tech – Electronics & Communication Engineering",
    place: "ABES Engineering College • Ghaziabad, Uttar Pradesh",
    icon: "🎓",
  },
  {
    year: "2025 – Present",
    title: "Full-Stack Web & Mobile Development",
    place: "React.js • React Native • TypeScript • Node.js • Express.js • FastAPI",
    icon: "💻",
  },
  {
    year: "2026 - Present",
    title: "AI Automation & Intelligent Solutions Intern",
    place: "BharatCares® • IBM SkillsBuild • 6-Week Internship",
    icon: "🚀",
  },
  {
    year: "2026 – Present",
    title: "Cybersecurity & Network Security",
    place: "Linux • Kali Linux • OWASP Top 10 • Web Security • Vulnerability Assessment",
    icon: "🛡️",
  },
  {
    year: "2026 – Present",
    title: "Programming, AI/ML & Hardware Design",
    place: "Java • DSA • Python • Machine Learning • Cadence Virtuoso • Xilinx Vivado",
    icon: "⚡",
  },
];


export type SkillCategory =
  | "Programming Languages"
  | "Frontend Development"
  | "Backend Development"
  | "Databases"
  | "AI & Machine Learning"
  | "Cybersecurity"
  | "Core Computer Science"
  | "Electronics & VLSI"
  | "Tools & Technologies";

export interface SkillDef {
  name: string;
  cat: SkillCategory;
  color: string;
  icon: string;
  bg: string;
}


export const ALL_SKILLS: SkillDef[] = [
  // Programming Languages
  { name: "Java", cat: "Programming Languages", color: "#F89820", icon: "https://cdn.simpleicons.org/openjdk/white", bg: "#F89820" },
  { name: "C++", cat: "Programming Languages", color: "#00599C", icon: "https://cdn.simpleicons.org/cplusplus/white", bg: "#00599C" },
  { name: "Python", cat: "Programming Languages", color: "#3776AB", icon: "https://cdn.simpleicons.org/python/white", bg: "#3776AB" },
  { name: "JavaScript", cat: "Programming Languages", color: "#F7DF1E", icon: "https://cdn.simpleicons.org/javascript/black", bg: "#F7DF1E" },
  { name: "TypeScript", cat: "Programming Languages", color: "#3178C6", icon: "https://cdn.simpleicons.org/typescript/white", bg: "#3178C6" },

  // Frontend Development
  { name: "React.js", cat: "Frontend Development", color: "#61DAFB", icon: "https://cdn.simpleicons.org/react/61DAFB", bg: "#20232A" },
  { name: "React Native", cat: "Frontend Development", color: "#38BDF8", icon: "https://cdn.simpleicons.org/react/38BDF8", bg: "#0F172A" },
  { name: "HTML5", cat: "Frontend Development", color: "#E34F26", icon: "https://cdn.simpleicons.org/html5/white", bg: "#E34F26" },
  { name: "CSS3", cat: "Frontend Development", color: "#1572B6", icon: "https://cdn.simpleicons.org/css/white", bg: "#1572B6" },
  { name: "Tailwind CSS", cat: "Frontend Development", color: "#06B6D4", icon: "https://cdn.simpleicons.org/tailwindcss/white", bg: "#06B6D4" },

  // Backend Development
  { name: "Node.js", cat: "Backend Development", color: "#339933", icon: "https://cdn.simpleicons.org/nodedotjs/white", bg: "#339933" },
  { name: "Express.js", cat: "Backend Development", color: "#FFFFFF", icon: "https://cdn.simpleicons.org/express/white", bg: "#303030" },
  { name: "FastAPI", cat: "Backend Development", color: "#009688", icon: "https://cdn.simpleicons.org/fastapi/white", bg: "#009688" },
  { name: "REST APIs", cat: "Backend Development", color: "#06B6D4", icon: "https://cdn.simpleicons.org/openapiinitiative/white", bg: "#06B6D4" },

  // Databases
  { name: "PostgreSQL", cat: "Databases", color: "#4169E1", icon: "https://cdn.simpleicons.org/postgresql/white", bg: "#4169E1" },
  { name: "MySQL", cat: "Databases", color: "#4479A1", icon: "https://cdn.simpleicons.org/mysql/white", bg: "#4479A1" },
  { name: "MongoDB", cat: "Databases", color: "#47A248", icon: "https://cdn.simpleicons.org/mongodb/white", bg: "#47A248" },

  // AI & Machine Learning
  { name: "scikit-learn", cat: "AI & Machine Learning", color: "#F7931E", icon: "https://cdn.simpleicons.org/scikitlearn/white", bg: "#F7931E" },
  { name: "Text Classification", cat: "AI & Machine Learning", color: "#8065E8", icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z'/><polyline points='14 2 14 8 20 8'/><line x1='8' y1='13' x2='16' y2='13'/><line x1='8' y1='17' x2='13' y2='17'/></svg>", bg: "#8065E8" },
  { name: "AI Application Development", cat: "AI & Machine Learning", color: "#FF9A00", icon: "https://cdn.simpleicons.org/huggingface/white", bg: "#EC4899" },

  // Core Computer Science
  { name: "Data Structures & Algorithms", cat: "Core Computer Science", color: "#8B5CF6", icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><circle cx='12' cy='5' r='2.5'/><circle cx='6' cy='18' r='2.5'/><circle cx='18' cy='18' r='2.5'/><path d='M10.5 7L7 15.5M13.5 7L17 15.5'/></svg>", bg: "#8B5CF6" },
  { name: "Object-Oriented Programming", cat: "Core Computer Science", color: "#6366F1", icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><rect x='3' y='3' width='8' height='8' rx='2'/><rect x='13' y='3' width='8' height='8' rx='2'/><rect x='8' y='13' width='8' height='8' rx='2'/></svg>", bg: "#6366F1" },
  { name: "Operating Systems", cat: "Core Computer Science", color: "#3B82F6", icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><rect x='3' y='4' width='18' height='15' rx='2'/><path d='M3 9h18'/><path d='M8 14l2-2-2-2M12 14h4'/></svg>", bg: "#3B82F6" },
  { name: "DBMS", cat: "Core Computer Science", color: "#0EA5E9", icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><ellipse cx='12' cy='5' rx='8' ry='3'/><path d='M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5'/><path d='M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3'/></svg>", bg: "#0EA5E9" },
  { name: "Problem Solving", cat: "Core Computer Science", color: "#FFA116", icon: "https://cdn.simpleicons.org/leetcode/FFA116", bg: "#282828" },

  // Cybersecurity
  { name: "Network Security Fundamentals", cat: "Cybersecurity", color: "#1679A7", icon: "https://cdn.simpleicons.org/wireshark/white", bg: "#1679A7" },
  { name: "Web Application Security", cat: "Cybersecurity", color: "#F97316", icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z'/><rect x='9' y='10' width='6' height='5' rx='1'/><path d='M10 10V8.5a2 2 0 1 1 4 0V10'/></svg>", bg: "#F97316" },
  { name: "OWASP Top 10", cat: "Cybersecurity", color: "#EF4444", icon: "https://cdn.simpleicons.org/owasp/white", bg: "#EF4444" },
  { name: "Linux Fundamentals", cat: "Cybersecurity", color: "#FCC624", icon: "https://cdn.simpleicons.org/linux/black", bg: "#FCC624" },
  { name: "Kali Linux", cat: "Cybersecurity", color: "#557C94", icon: "https://cdn.simpleicons.org/kalilinux/white", bg: "#557C94" },
  { name: "Vulnerability Assessment", cat: "Cybersecurity", color: "#E11D48", icon: "https://cdn.simpleicons.org/metasploit/white", bg: "#E11D48" },

  // Electronics & VLSI
  { name: "Cadence Virtuoso", cat: "Electronics & VLSI", color: "#EC4899", icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><rect x='4' y='4' width='16' height='16' rx='2'/><path d='M9 9h6v6H9z'/><path d='M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3'/></svg>", bg: "#EC4899" },
  { name: "FPGA Design (Vivado)", cat: "Electronics & VLSI", color: "#FF6600", icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><rect x='4' y='4' width='16' height='16' rx='2'/><rect x='9' y='9' width='6' height='6'/><path d='M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2'/></svg>", bg: "#FF6600" },
  { name: "Arduino", cat: "Electronics & VLSI", color: "#00979D", icon: "https://cdn.simpleicons.org/arduino/white", bg: "#00979D" },
  { name: "MATLAB", cat: "Electronics & VLSI", color: "#D95319", icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='22 12 18 12 15 21 9 3 6 12 2 12'/></svg>", bg: "#D95319" },
  { name: "LTspice", cat: "Electronics & VLSI", color: "#10B981", icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polygon points='13 2 3 14 12 14 11 22 21 10 12 10 13 2'/></svg>", bg: "#10B981" },

  // Tools & Technologies
  { name: "Git", cat: "Tools & Technologies", color: "#F05032", icon: "https://cdn.simpleicons.org/git/white", bg: "#F05032" },
  { name: "GitHub", cat: "Tools & Technologies", color: "#FFFFFF", icon: "https://cdn.simpleicons.org/github/white", bg: "#181717" },
];


export const SKILL_CATEGORIES: SkillCategory[] = [
  "Programming Languages",
  "Frontend Development",
  "Backend Development",
  "Databases",
  "AI & Machine Learning",
  "Core Computer Science",
  "Cybersecurity",
  "Electronics & VLSI",
  "Tools & Technologies",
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
    title: "Health ID – QR-Based Emergency Medical ID",
    desc: "Built a QR-based emergency medical ID platform with secure user registration, quick access to critical medical information, and a first-responder interface. Designed to help retrieve emergency details for 100+ users.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "MERN Stack"],
    img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop&auto=format",
    color: "#00F5FF",
    featured: true,
    statusLabel: "Featured Project",
    liveUrl: "https://health-id-xi.vercel.app/",
    githubUrl: "https://github.com/Vinaygkp/Health-ID",
  },
  {
    title: "Padhlo – Student Notes & Learning App",
    desc: "Developed an Android learning application with student authentication, branch and year-based access, study material management, and backend APIs for organizing academic resources.",
    tech: ["React Native", "Expo", "Node.js", "Express.js", "MongoDB"],
    img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop&auto=format",
    color: "#8B5CF6",
    featured: true,
    statusLabel: "Android Application",
    githubUrl: "https://github.com/Vinaygkp/Padhlo",
  },
  {
    title: "TruthLens – Fake News Detection",
    desc: "Built a machine learning-based web application that classifies news articles as real or fake, using a React frontend, Python prediction API, and a trained text classification model.",
    tech: ["React.js", "Python", "FastAPI", "scikit-learn", "PostgreSQL"],
    img: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&h=400&fit=crop&auto=format",
    color: "#3B82F6",
    featured: true,
    statusLabel: "Machine Learning Project",
    liveUrl: "https://news-dectector.vercel.app/",
    githubUrl: "https://github.com/Vinaygkp/News_Dectector",
  },
  {
    title: "Electronic Voting Machine",
    desc: "Created an Arduino-based electronic voting machine with button-controlled voting, input validation, vote counting, and result display.",
    tech: ["Arduino", "C++", "Embedded Systems"],
    img: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?w=600&h=400&fit=crop&auto=format",
    video: "/images/video.mp4",
    color: "#10B981",
    featured: true,
    statusLabel: "Hardware Prototype",
  },
  {
    title: "Swad Yatra – Indian Cuisine Explorer",
    desc: "Developed a responsive food discovery website where users can explore Indian regional dishes, search recipes, and view meal details through API integration.",
    tech: ["React.js", "JavaScript", "CSS3", "REST API"],
    img: "/images/Swad_yatra.png",
    color: "#FF6B6B",
    featured: true,
    statusLabel: "Live Web Application",
    liveUrl: "https://swad-yatra.vercel.app/",
    githubUrl: "https://github.com/Vinaygkp/Swad_Yatra",
  },
  {
    title: "Shri Mata Vaishno Devi – Divine Journey Experience",
    desc: "Created an interactive pilgrimage website featuring scroll-based canvas animation, route timeline, booking interface, Aarti audio popup, image gallery, and responsive navigation.",
    tech: ["HTML5", "CSS3", "JavaScript", "Node.js"],
    img: "/images/Vaishno_devi.png",
    color: "#F59E0B",
    featured: true,
    statusLabel: "Interactive Web Experience",
    liveUrl: "https://shri-mata-vaishno-devi.vercel.app/",
    githubUrl: "https://github.com/Vinaygkp/Shri_Mata_Vaishno_Devi",
  },
];

export interface ExperienceItem {
  role: string;
  company: string;
  type: "Internship" | "Project Experience" | "Technical Learning" | "Academic Experience";
  period: string;
  desc: string;
  color: string;
  tags: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "MERN Stack & Full-Stack Development",
    company: "Independent Projects & Hackathons",
    type: "Project Experience",
    period: "2025 – Present",
    desc: "Developing full-stack web and mobile applications using the MERN stack and modern development tools. Working on responsive user interfaces, REST APIs, backend services, database integration, authentication, and application functionality.",
    color: "#8B5CF6",
    tags: ["MongoDB", "Express.js", "React.js", "Node.js", "React Native", "TypeScript", "REST APIs"],
  },
  {
    role: "VLSI",
    company: "Cadence Virtuoso",
    type: "Technical Learning",
    period: "2026 – Present",
    desc: "Exploring VLSI design and CMOS circuit fundamentals through transistor-level schematic development and circuit simulation. Practicing CMOS inverter and logic gate design using Cadence Virtuoso.",
    color: "#EC4899",
    tags: ["VLSI Design", "Cadence Virtuoso", "CMOS", "Schematic Design", "Circuit Simulation"],
  },
  {
    role: "FPGA & Digital Logic Design",
    company: "ABES Engineering College",
    type: "Academic Experience",
    period: "2025 – Present",
    desc: "Learning digital logic design and FPGA implementation using Xilinx Vivado. Practicing digital circuit development, HDL fundamentals, simulation, and hardware-based projects.",
    color: "#3B82F6",
    tags: ["FPGA", "Xilinx Vivado", "Digital Logic", "HDL", "Arduino", "Embedded Systems"],
  },
  {
    role: "Java, Data Structures & Algorithms",
    company: "Independent Technical Practice",
    type: "Technical Learning",
    period: "2025 – Present",
    desc: "Strengthening programming and problem-solving skills through Java and Python. Practicing data structures, algorithms, object-oriented programming, and coding problems while studying core computer science subjects.",
    color: "#F59E0B",
    tags: ["Java", "Python", "DSA", "OOP", "Problem Solving", "DBMS", "Operating Systems"],
  },
  {
    role: "Artificial Intelligence & Machine Learning",
    company: "Independent Learning & Practical Projects",
    type: "Technical Learning",
    period: "2026 – Present",
    desc: "Learning AI and machine learning through practical projects using Python. Exploring data preprocessing, machine learning models, text classification, and AI integration in software applications.",
    color: "#00F5FF",
    tags: ["Artificial Intelligence", "Machine Learning", "Python", "Scikit-learn", "Text Classification", "AI Integration"],
  },
  {
    role: "Cybersecurity & Web Application Security",
    company: "Independent Learning & Practical Projects",
    type: "Technical Learning",
    period: "2026 – Present",
    desc: "Building knowledge of network security, Linux, web application security, and vulnerability assessment. Studying OWASP Top 10 and practicing security testing to understand common vulnerabilities and application protection.",
    color: "#10B981",
    tags: ["Cybersecurity", "Network Security", "OWASP Top 10", "Linux", "Kali Linux", "Web Security"],
  },
];