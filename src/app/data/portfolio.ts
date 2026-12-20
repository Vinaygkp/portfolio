export const NAV_LINKS = ["About", "Skills", "Projects", "Experience", "Contact"];

export const ROLES = [
  "Full-Stack Developer",
  "Backend & API Engineer",
  "React & React Native Developer",
  "Python & FastAPI Developer",
  "AI & ML Enthusiast",
  "ECE Undergraduate",
];

export const QUICK_STATS = [
  { val: "7+", label: "Hackathons" },
  { val: "10+", label: "Projects" },
  { val: "100+", label: "Users Impacted" },
  { val: "40+", label: "LeetCode" },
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
    year: "2025",
    title: "Full-Stack Web & Mobile Development",
    place: "React.js • React Native • Node.js • Express.js • FastAPI",
    icon: "💻",
  },
  {
    year: "Jun – Jul 2026",
    title: "AI Automation & Intelligent Solutions Intern",
    place: "BharatCares® • 6-Week Internship Program",
    icon: "🚀",
  },
  {
    year: "2026",
    title: "Databases, Applied ML & FPGA Design",
    place: "PostgreSQL • MongoDB • scikit-learn • Vivado (FPGA)",
    icon: "⚡",
  },
];

export interface SkillDef {
  name: string;
  cat: string;
  color: string;
  years: number;
  level: number;
  icon: string;
  abbr: string;
  bg: string;
}

export const ALL_SKILLS: SkillDef[] = [
  { name: "Java", cat: "Languages", color: "#F89820", years: 2, level: 85, icon: "https://cdn.simpleicons.org/openjdk/white", abbr: "JV", bg: "#F89820" },
  { name: "Python", cat: "Languages", color: "#3776AB", years: 2, level: 88, icon: "https://cdn.simpleicons.org/python/white", abbr: "PY", bg: "#3776AB" },
  { name: "JavaScript", cat: "Languages", color: "#F7DF1E", years: 2, level: 90, icon: "https://cdn.simpleicons.org/javascript/black", abbr: "JS", bg: "#F7DF1E" },
  { name: "TypeScript", cat: "Languages", color: "#3178C6", years: 1, level: 85, icon: "https://cdn.simpleicons.org/typescript/white", abbr: "TS", bg: "#3178C6" },
  { name: "React.js", cat: "Frontend", color: "#61DAFB", years: 2, level: 88, icon: "https://cdn.simpleicons.org/react/black", abbr: "RE", bg: "#61DAFB" },
  { name: "React Native", cat: "Frontend", color: "#61DAFB", years: 1, level: 82, icon: "https://cdn.simpleicons.org/react/black", abbr: "RN", bg: "#20232A" },
  { name: "HTML5", cat: "Frontend", color: "#E34F26", years: 2, level: 95, icon: "https://cdn.simpleicons.org/html5/white", abbr: "H5", bg: "#E34F26" },
  { name: "CSS3", cat: "Frontend", color: "#1572B6", years: 2, level: 92, icon: "https://cdn.simpleicons.org/css/white", abbr: "C3", bg: "#1572B6" },
  { name: "Tailwind CSS", cat: "Frontend", color: "#06B6D4", years: 2, level: 90, icon: "https://cdn.simpleicons.org/tailwindcss/white", abbr: "TW", bg: "#06B6D4" },
  { name: "Node.js", cat: "Backend & APIs", color: "#339933", years: 2, level: 85, icon: "https://cdn.simpleicons.org/nodedotjs/white", abbr: "NJ", bg: "#339933" },
  { name: "Express.js", cat: "Backend & APIs", color: "#000000", years: 2, level: 82, icon: "https://cdn.simpleicons.org/express/white", abbr: "EX", bg: "#000000" },
  { name: "FastAPI", cat: "Backend & APIs", color: "#009688", years: 1, level: 84, icon: "https://cdn.simpleicons.org/fastapi/white", abbr: "FA", bg: "#009688" },
  { name: "RESTful APIs", cat: "Backend & APIs", color: "#06B6D4", years: 2, level: 86, icon: "https://cdn.simpleicons.org/openapiinitiative/white", abbr: "RA", bg: "#06B6D4" },
  { name: "PostgreSQL", cat: "Databases", color: "#4169E1", years: 1, level: 82, icon: "https://cdn.simpleicons.org/postgresql/white", abbr: "PG", bg: "#4169E1" },
  { name: "MySQL", cat: "Databases", color: "#4479A1", years: 1, level: 80, icon: "https://cdn.simpleicons.org/mysql/white", abbr: "MY", bg: "#4479A1" },
  { name: "MongoDB", cat: "Databases", color: "#47A248", years: 2, level: 84, icon: "https://cdn.simpleicons.org/mongodb/white", abbr: "DB", bg: "#47A248" },
  { name: "scikit-learn", cat: "AI / ML", color: "#F7931E", years: 1, level: 80, icon: "https://cdn.simpleicons.org/scikitlearn/white", abbr: "SK", bg: "#F7931E" },
  { name: "DSA & OOP", cat: "Core CS", color: "#8B5CF6", years: 2, level: 85, icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='16 18 22 12 16 6'/><polyline points='8 6 2 12 8 18'/></svg>", abbr: "DS", bg: "#8B5CF6" },
  { name: "OS & DBMS", cat: "Core CS", color: "#6366F1", years: 2, level: 82, icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><ellipse cx='12' cy='5' rx='9' ry='3'/><path d='M3 5v14a9 3 0 0 0 18 0V5'/><path d='M3 12a9 3 0 0 0 18 0'/></svg>", abbr: "CS", bg: "#6366F1" },
  { name: "Network Security", cat: "Cybersecurity", color: "#3B82F6", years: 1, level: 76, icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z'/></svg>", abbr: "NS", bg: "#3B82F6" },
  { name: "Web App Security", cat: "Cybersecurity", color: "#F97316", years: 1, level: 78, icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><rect x='3' y='11' width='18' height='11' rx='2' ry='2'/><path d='M7 11V7a5 5 0 0 1 10 0v4'/></svg>", abbr: "WS", bg: "#F97316" },
  { name: "OWASP Top 10", cat: "Cybersecurity", color: "#EF4444", years: 1, level: 78, icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z'/><path d='m9 12 2 2 4-4'/></svg>", abbr: "OW", bg: "#EF4444" },
  { name: "Linux Fundamentals", cat: "Cybersecurity", color: "#FCC624", years: 2, level: 82, icon: "https://cdn.simpleicons.org/linux/black", abbr: "LX", bg: "#FCC624" },
  { name: "Git / GitHub", cat: "Tools & Engineering", color: "#181717", years: 2, level: 88, icon: "https://cdn.simpleicons.org/github/white", abbr: "GH", bg: "#181717" },
  { name: "Cadence Virtuoso", cat: "Tools & Engineering", color: "#EC4899", years: 1, level: 75, icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><rect x='4' y='4' width='16' height='16' rx='2'/><path d='M9 9h6v6H9z'/><path d='M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3'/></svg>", abbr: "CV", bg: "#EC4899" },
  { name: "Vivado (FPGA)", cat: "Tools & Engineering", color: "#FF6600", years: 1, level: 78, icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><rect x='4' y='4' width='16' height='16' rx='2'/><rect x='9' y='9' width='6' height='6'/><path d='M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2'/></svg>", abbr: "VV", bg: "#FF6600" },
  { name: "Arduino", cat: "Tools & Engineering", color: "#00979D", years: 2, level: 82, icon: "https://cdn.simpleicons.org/arduino/white", abbr: "AR", bg: "#00979D" },
  { name: "MATLAB", cat: "Tools & Engineering", color: "#D95319", years: 1, level: 75, icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='22 12 18 12 15 21 9 3 6 12 2 12'/></svg>", abbr: "ML", bg: "#D95319" },
  { name: "LTspice", cat: "Tools & Engineering", color: "#10B981", years: 1, level: 75, icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polygon points='13 2 3 14 12 14 11 22 21 10 12 10 13 2'/></svg>", abbr: "LT", bg: "#10B981" },
];

export const SKILL_CATEGORIES = [
  "Languages",
  "Core CS",
  "Frontend",
  "Backend & APIs",
  "Databases",
  "AI / ML",
  "Cybersecurity",
  "Tools & Engineering",
];

export interface ProjectItem {
  title: string;
  desc: string;
  tech: string[];
  img: string;
  color: string;
  video?: string;
  liveUrl?: string;
  githubUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    title: "Health ID – QR-based Emergency Medical ID",
    desc: "Developed an emergency medical platform with secure registration and QR-based access to medical records for 100+ users. Created a first-responder access interface for quick retrieval of critical patient information during emergencies.",
    tech: ["MERN Stack", "React.js", "Node.js", "Express.js", "MongoDB"],
    img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop&auto=format",
    color: "#00F5FF",
  },
  {
    title: "Padhlo – Student Notes & Learning App",
    desc: "Developed an Android student learning application using React Native and Expo with secure user authentication and branch/year-based access control. Built RESTful backend APIs using Node.js, Express.js, and MongoDB to manage study materials, student data, and learning resources.",
    tech: ["MERN Stack", "React Native", "Expo", "Node.js", "Express.js", "MongoDB"],
    img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop&auto=format",
    color: "#8B5CF6",
  },
  {
    title: "TruthLens – Fake News Detection",
    desc: "Developed a full-stack fake news detection application using React, FastAPI, and scikit-learn to classify news articles as real or fake. Integrated machine learning prediction APIs with PostgreSQL to process user-submitted news and display classification results.",
    tech: ["React", "FastAPI", "Python", "scikit-learn", "PostgreSQL"],
    img: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&h=400&fit=crop&auto=format",
    color: "#3B82F6",
  },
  {
    title: "Electronic Voting Machine",
    desc: "Developed an Arduino-based electronic voting machine with switch-controlled voting functionality and real-time vote counting. Programmed input validation and display functionality to prevent invalid votes and present accurate election results.",
    tech: ["Arduino", "C/C++"],
    img: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?w=600&h=400&fit=crop&auto=format",
    video: "./images/video.mp4",
    color: "#10B981",
  },
  {
    title: "Swad Yatra",
    desc: "A responsive food discovery web application built with React that allows users to browse Indian cuisines, search recipes, and view detailed meal information through API integration.",
    tech: ["React", "CSS3", "REST API"],
    img: "./images/Swad_yatra.png",
    color: "#FF6B6B",
    liveUrl: "https://swad-yatra.vercel.app/",
    githubUrl: "https://github.com/Vinaygkp/Swad_Yatra",
  },
  {
    title: "Shri Mata Vaishno Devi – Divine Journey Experience",
    desc: "An immersive pilgrimage web experience showcasing the spiritual journey of Shri Mata Vaishno Devi with Apple-style scroll-driven 128-frame canvas animation, cosmic-black and radiant-gradient visuals, interactive route guide and timeline, animated particles, cursor aura effects, booking modal, Aarti & audio popup, gallery lightbox, live counters, and responsive mobile navigation.",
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
  period: string;
  desc: string;
  color: string;
  tags: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Hardware Engineer",
    company: "University Lab",
    period: "2025 – Present",
    desc: "Worked with FPGA, Arduino, and embedded systems for academic projects, competitions, and digital design research.",
    color: "#3B82F6",
    tags: ["FPGA", "Vivado", "Verilog", "Arduino"],
  },
  {
    role: "DSA Problem Solver",
    company: "Self Practice (LeetCode)",
    period: "2026 – Present",
    desc: "Consistently solving Data Structures & Algorithms problems to improve problem-solving skills, covering arrays, strings, recursion, binary search, and dynamic programming.",
    color: "#F59E0B",
    tags: ["DSA", "Java", "Problem Solving", "Algorithms"],
  },
  {
    role: "Frontend Developer",
    company: "Personal Project",
    period: "2025 – Present",
    desc: "Building premium web applications for clients using React, TypeScript, and modern frontend technologies with a focus on performance and award-worthy design.",
    color: "#00F5FF",
    tags: ["React.js", "TypeScript", "Tailwind"],
  },
  {
    role: "Full Stack Developer",
    company: "Personal Projects",
    period: "2026 – Present",
    desc: "Developed multiple full-stack applications like e-commerce platforms, management systems, and API-driven products from ideation to deployment.",
    color: "#8B5CF6",
    tags: ["Node.js", "Express", "MongoDB", "REST API"],
  },
  {
    role: "VLSI Design Learner",
    company: "Cadence Virtuoso Practice",
    period: "2026 – Present",
    desc: "Exploring VLSI design and CMOS circuit implementation using Cadence Virtuoso. Gaining hands-on experience in transistor-level schematic design, CMOS inverter and NAND gate implementation, and circuit simulation while developing practical knowledge of digital and analog IC design.",
    color: "#EC4899",
    tags: ["VLSI Design", "Cadence Virtuoso", "CMOS", "Schematic Design", "Circuit Simulation"],
  },
  {
    role: "Cybersecurity Learner",
    company: "Self-Learning",
    period: "2026 – Present",
    desc: "Exploring cybersecurity fundamentals, network security, and web application security while learning Linux fundamentals and OWASP Top 10 concepts. Developing an understanding of common web vulnerabilities, security practices, and secure application development through continuous learning and practical exploration.",
    color: "#10B981",
    tags: ["Cybersecurity", "Network Security", "Web Security", "OWASP Top 10", "Linux Fundamentals"],
  },
];
