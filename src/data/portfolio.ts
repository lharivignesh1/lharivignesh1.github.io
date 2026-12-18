/**
 * Single editable source of truth for Hari Vignesh L.'s portfolio content.
 * Edit copy, projects, experience, design works, certifications, and links here.
 */

export const profile = {
  name: "Hari Vignesh L.",
  shortName: "HARI VIGNESH L.",
  monogram: "HV",
  college: "Rajalakshmi Engineering College",
  collegeShort: "REC",
  degree: "B.Tech Artificial Intelligence and Data Science",
  period: "2025-2029",
  cgpa: "9.81",
  location: "Thandalam, Chennai - 600128, Tamil Nadu, India",
  locationShort: "Chennai, India",
  phone: "9952854282",
  phoneDisplay: "+91 99528 54282",
  email: "lharivignesh1@gmail.com",
  linkedin: "https://www.linkedin.com/in/lharivignesh1",
  github: "https://github.com/lharivignesh1",
  website: "https://www.lharivignesh1.cv",
  resumePdf: "/resume/Hari-Vignesh-L.pdf",
  portrait: "/portrait/hari-vignesh-l-ai-developer.jpg",
  portraitFallback: "/portrait/hari.jpg",
  heroVideo: "/media/hari-hero.webm",
  heroPoster: "/media/hari-hero-poster.png",
  ogImage: "https://www.lharivignesh1.cv/og.jpg",
  philosophy: "Learn. Build. Create. Innovate.",
  heroSubtitle: "AI DEVELOPER • FULL-STACK DEVELOPER • GRAPHIC DESIGNER",
  heroIntro:
    "Building intelligent AI systems, full-stack web applications, and high-impact visual experiences.",
  roles: [
    "AI & Data Science Student",
    "AI Developer",
    "Full-Stack Developer",
    "Graphic Designer",
    "UI/UX Enthusiast",
    "Technology Innovator",
  ],
  bio: "I am Hari Vignesh L., an Artificial Intelligence and Data Science student at Rajalakshmi Engineering College, passionate about building intelligent applications, exploring emerging technologies, and transforming creative ideas into practical solutions. My interests span Artificial Intelligence, Machine Learning, Full-Stack Development, Data Analytics, UI/UX Design and Graphic Design. I enjoy developing projects that solve real-world problems, experimenting with AI-powered technologies and designing intuitive digital experiences. Beyond development, I contribute to college communities through graphic design, technical initiatives, collaborative projects and innovation-driven activities. I believe in learning by building, experimenting beyond conventional boundaries, and continuously improving my technical and creative abilities.",
  contactIntro:
    "Every great project starts with a conversation. Let's connect and build something exceptional. I typically respond within 24 business hours. Available for direct hire on contracting, full-time, or remote projects.",
  stats: [
    { value: "9.81", label: "CGPA", sub: "B.Tech AI & DS" },
    { value: "13", label: "Projects", sub: "AI, Web & Vision" },
    { value: "450+", label: "Students", sub: "Presented To" },
    { value: "6", label: "Hackathons", sub: "& Tech Events" },
  ],
} as const;

export const seo = {
  title: "Hari Vignesh L | AI Developer, Full-Stack Developer & Graphic Designer",
  description:
    "Explore the portfolio of Hari Vignesh L, Artificial Intelligence and Data Science student at Rajalakshmi Engineering College, Chennai. Discover AI projects, software development, technical achievements, internships and graphic design.",
  canonical: "https://www.lharivignesh1.cv/",
  resumeTitle: "Resume | Hari Vignesh L — AI Developer & Full-Stack Developer",
  resumeDescription:
    "View and download the resume of Hari Vignesh L, B.Tech AI & Data Science student at Rajalakshmi Engineering College, Chennai.",
  resumeCanonical: "https://www.lharivignesh1.cv/resume",
  googleSiteVerification: "iFtYloo9dAf-jVrKUPsfz9GN0E8mCq1Jn0TO4SQZ_Mw",
} as const;

export const navItems = [
  { href: "#home", label: "HOME" },
  { href: "#about", label: "ABOUT" },
  { href: "#projects", label: "PROJECTS" },
  { href: "#design", label: "DESIGN" },
  { href: "#experience", label: "EXPERIENCE" },
  { href: "#contact", label: "CONTACT" },
] as const;

export type ProjectStatus = "Completed" | "In progress" | "Concept" | "Exploration";
export type ProjectMicroAnim = "chat" | "yolo" | "map" | "seats" | "chart" | "hand" | "shield";

export interface ProjectItem {
  number: string;
  title: string;
  category: string;
  status: ProjectStatus;
  featured?: boolean;
  summary: string;
  tech: string[];
  features: string[];
  github: string;
  live?: string;
  team?: string;
  note?: string;
  microAnim: ProjectMicroAnim;
}

const ghSearch = (keyword: string) =>
  `https://github.com/lharivignesh1?tab=repositories&q=${encodeURIComponent(keyword)}`;

export const projects: ProjectItem[] = [
  {
    number: "01",
    title: "Teddy AI",
    category: "AI Assistant / 3D Tech",
    status: "Completed",
    summary:
      "Conversational AI assistant with a friendly Teddy Bear personality featuring natural-language chat, voice interaction, games, and 3D experiments.",
    tech: ["Python", "Conversational AI", "3D", "Frontend"],
    features: [
      "Natural-language chat with a friendly Teddy Bear personality",
      "Voice interaction support",
      "Interactive games and quizzes",
      "Reminders and glassmorphism UI",
      "3D object generation experiments",
    ],
    github: ghSearch("Teddy"),
    microAnim: "chat",
  },
  {
    number: "02",
    title: "SmartTravel System",
    category: "Computer Vision / Transportation Safety",
    status: "Completed",
    featured: true,
    summary:
      "AI railway and road safety detection that identifies obstacles in real time and alerts operators before accidents occur.",
    tech: ["Python", "OpenCV", "Ultralytics YOLO", "NumPy", "Deep Learning"],
    features: [
      "Real-time object detection on live video streams",
      "Railway and road obstacle identification",
      "Detects vehicles, animals, pedestrians, and fallen trees",
      "Live video processing with instant warning generation",
    ],
    github: ghSearch("SmartTravel"),
    microAnim: "yolo",
  },
  {
    number: "03",
    title: "Smart Ambulance Management System",
    category: "Healthcare Tech / Full-Stack",
    status: "Completed",
    featured: true,
    summary:
      "Helps ambulance drivers locate nearby hospitals fast with real-time tracking, distance sorting, and live route navigation.",
    tech: ["HTML", "CSS", "JavaScript", "Firebase", "Firestore", "Leaflet.js", "OpenStreetMap", "OSRM", "Geolocation API"],
    features: [
      "Hospital registration and management",
      "Real-time ambulance location tracking",
      "Interactive OpenStreetMap with nearest hospital lookup",
      "Distance-based sorting, route navigation, and ETA",
      "Firebase Authentication and Firestore backend",
    ],
    github: ghSearch("Ambulance"),
    live: "https://ambulance-app-14fc3.web.app",
    microAnim: "map",
  },
  {
    number: "04",
    title: "BusMate",
    category: "Smart College Bus Booking System",
    status: "Completed",
    featured: true,
    summary:
      "Full-stack college bus booking system with interactive seat selection, OTP boarding verification, and multi-role workflows.",
    tech: ["Java", "MySQL", "HTML", "CSS", "JavaScript", "Maven", "JDBC"],
    features: [
      "Student module: login, morning/return trips, pickup area, interactive seat selection, one active seat per student, cancellation, OTP verification, history",
      "Driver module: bus-specific student lists, boarding verification, OTP, clear trip data",
      "Parent notifications for trip updates",
      "Admin module: buses, students, bookings, and live monitoring",
    ],
    team: "Team project with Harshini, Harshita, and Jikshita",
    github: ghSearch("BusMate"),
    microAnim: "seats",
  },
  {
    number: "05",
    title: "Smart Patrolling System",
    category: "ML / Analytics",
    status: "Completed",
    summary:
      "Crime pattern analysis, preprocessing, predictive modelling, and high-risk area visualisation on the UCI Communities and Crime dataset.",
    tech: ["Python", "Pandas", "NumPy", "Matplotlib", "ML"],
    features: [
      "UCI Communities and Crime dataset preprocessing",
      "Crime pattern analysis and predictive modelling",
      "Data visualisation and high-risk area identification",
    ],
    github: ghSearch("Patrol"),
    microAnim: "chart",
  },
  {
    number: "06",
    title: "AI AirCanvas",
    category: "Computer Vision / HCI",
    status: "Completed",
    summary:
      "Draw in the air using hand gestures with real-time webcam hand tracking and finger gesture recognition.",
    tech: ["Python", "OpenCV", "MediaPipe"],
    features: [
      "Real-time hand tracking",
      "Finger gesture recognition",
      "Touch-free webcam drawing interaction",
    ],
    github: ghSearch("AirCanvas"),
    microAnim: "hand",
  },
  {
    number: "07",
    title: "REC Smart Transport",
    category: "AI Assistant / Automation",
    status: "Completed",
    summary:
      "Helps REC students access college bus information through a conversational interface, with UiPath RPA integration planned.",
    tech: ["Python", "Flask", "HTML", "CSS", "JavaScript"],
    features: [
      "Conversational interface for REC college bus routes",
      "Fast lookup of bus numbers and timings",
      "UiPath RPA integration planned",
    ],
    github: ghSearch("Transport"),
    live: "https://rec-smart-transport.onrender.com",
    microAnim: "chat",
  },
  {
    number: "08",
    title: "ThinkRoute",
    category: "EdTech / AI",
    status: "In progress",
    summary:
      "AI-powered learning platform concept designed for interactive, personalised study paths and guided learning.",
    tech: ["AI", "EdTech", "Personalised Learning"],
    features: [
      "Interactive personalised learning workflows",
      "AI-assisted concept exploration",
      "Adaptive study guidance",
    ],
    github: ghSearch("ThinkRoute"),
    microAnim: "chart",
  },
  {
    number: "09",
    title: "RC Campus",
    category: "E-Commerce / Full-Stack",
    status: "In progress",
    summary:
      "Campus commerce platform combining RC Mart (digital stationery store) and RC Cafe (food ordering) for students.",
    tech: ["React", "Firebase", "Firestore", "JavaScript", "CSS"],
    features: [
      "RC Mart digital stationery store",
      "RC Cafe campus food ordering",
      "Firestore-backed order management",
    ],
    github: ghSearch("Campus"),
    microAnim: "seats",
  },
  {
    number: "10",
    title: "DataWar",
    category: "Data Analytics / AI",
    status: "Concept",
    summary:
      "Local AI analytics agent concept: upload Excel spreadsheets for automated cleaning, statistics, dashboards, and insights.",
    tech: ["Python", "Pandas", "NumPy", "Local AI"],
    features: [
      "Excel file upload and automated data cleaning",
      "Statistical summaries and dashboards",
      "Visualisations and actionable insights",
    ],
    github: ghSearch("DataWar"),
    microAnim: "chart",
  },
  {
    number: "11",
    title: "URLens",
    category: "Cybersecurity / Browser Extension",
    status: "Concept",
    summary:
      "Offline Chrome extension concept that inspects URLs locally to flag suspicious or phishing links without external tracking.",
    tech: ["Chrome Extension", "JavaScript", "Cybersecurity"],
    features: [
      "Offline URL inspection in the browser",
      "Phishing and suspicious link detection",
      "Privacy-first local analysis",
    ],
    github: ghSearch("URLens"),
    microAnim: "shield",
  },
  {
    number: "12",
    title: "HariTunes",
    category: "Music Web App",
    status: "Exploration",
    summary:
      "Attractive ad-free music app UI exploration and research into integrating third-party music services.",
    tech: ["React", "UI/UX", "Audio Web UI"],
    features: [
      "Ad-free music player interface exploration",
      "Research into third-party music service integration",
    ],
    note: "UI exploration and technical research; does not claim licensed music streaming.",
    github: ghSearch("HariTunes"),
    microAnim: "chart",
  },
  {
    number: "13",
    title: "Hackerrank Gemini Java Agent",
    category: "AI Agents / Automation",
    status: "Completed",
    summary:
      "Autonomous coding agent that fetches problems, generates Java solutions with Gemini API, runs test cases, and automates validated submissions.",
    tech: ["Java", "Python", "Gemini API"],
    features: [
      "Fetches coding problems automatically",
      "Generates solutions using the Gemini API",
      "Runs test cases and evaluates results",
      "Automates submission after validation",
    ],
    github: ghSearch("Gemini"),
    microAnim: "yolo",
  },
];

export const whatIDo = [
  {
    number: "01",
    title: "AI & Machine Learning",
    subtitle: "Computer Vision • Deep Learning • AI Agents • RAG",
    description:
      "Building real-time YOLO obstacle detection, MediaPipe gesture interfaces, conversational AI assistants, and Gemini-powered autonomous agents.",
  },
  {
    number: "02",
    title: "Full-Stack Development",
    subtitle: "React • Java • Flask • Firebase • MySQL",
    description:
      "Engineering end-to-end web applications from interactive maps and multi-role booking platforms to REST APIs and real-time cloud backends.",
  },
  {
    number: "03",
    title: "Data Analytics",
    subtitle: "Python • Pandas • Power BI • SQL • DAX",
    description:
      "Transforming raw datasets into cleaned pipelines, statistical models, and executive dashboards that surface clear, actionable insights.",
  },
  {
    number: "04",
    title: "UI/UX & Graphic Design",
    subtitle: "Figma • Canva • Visual Identity • Posters",
    description:
      "Crafting cinematic interfaces, event identities, social media campaigns, and promotional visuals for college councils and tech communities.",
  },
] as const;

export const skillCategories = [
  {
    name: "Languages",
    items: ["Python", "C", "C++", "Java", "JavaScript", "HTML5", "CSS3", "SQL"],
  },
  {
    name: "AI & ML",
    items: [
      "Artificial Intelligence",
      "Machine Learning",
      "Computer Vision",
      "Deep Learning",
      "Generative AI",
      "AI Agents",
      "Object Detection",
      "NLP",
      "RAG",
      "Vector Search",
    ],
  },
  {
    name: "Frameworks & Libraries",
    items: [
      "Flask",
      "React",
      "Vite",
      "OpenCV",
      "MediaPipe",
      "Ultralytics YOLO",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Leaflet.js",
    ],
  },
  {
    name: "Database & Backend",
    items: ["MySQL", "PostgreSQL", "Firebase", "Firestore", "REST APIs"],
  },
  {
    name: "Data Analytics",
    items: [
      "Microsoft Power BI",
      "DAX",
      "Excel",
      "Data Cleaning",
      "Data Visualization",
      "Statistical Analysis",
      "SQL Analytics",
    ],
  },
  {
    name: "Design",
    items: [
      "Canva",
      "Figma",
      "UI/UX Design",
      "Graphic Design",
      "Poster Design",
      "Social Media Design",
      "Visual Communication",
      "Interface Design",
    ],
  },
  {
    name: "Dev Tools",
    items: ["Git", "GitHub", "VS Code", "IntelliJ IDEA", "Maven", "Firebase Hosting", "Render"],
  },
] as const;

export const talentChipsRow1 = [
  "Python",
  "Java",
  "React",
  "TypeScript",
  "OpenCV",
  "Ultralytics YOLO",
  "MediaPipe",
  "Flask",
  "Firebase",
  "Firestore",
  "MySQL",
  "PostgreSQL",
  "Leaflet.js",
  "RAG",
  "Vector Search",
  "AI Agents",
] as const;

export const talentChipsRow2 = [
  "Figma",
  "Canva",
  "Power BI",
  "DAX",
  "Pandas",
  "NumPy",
  "Matplotlib",
  "HTML5",
  "CSS3",
  "JavaScript",
  "SQL",
  "C / C++",
  "Git & GitHub",
  "VS Code",
  "IntelliJ IDEA",
  "Maven",
] as const;

export interface DesignWork {
  id: string;
  src: string;
  title: string;
  category: string;
  caption: string;
}

export const designWorks: DesignWork[] = [
  {
    id: "work-1",
    src: "/designs/work-1.jpg",
    title: "Weekend Quiz Contest",
    category: "Instagram Stories",
    caption: "IIC REC Instagram Stories quiz creative — Saturday and Sunday challenge poster.",
  },
  {
    id: "work-2",
    src: "/designs/work-2.jpg",
    title: "National Energy Conservation Day",
    category: "Innovation Posters",
    caption: "14 December awareness poster for IIC REC — Conserve today, power tomorrow.",
  },
  {
    id: "work-3",
    src: "/designs/work-3.jpg",
    title: "Game Day",
    category: "Event Posters",
    caption: "High-energy sports match poster designed for 25 October.",
  },
  {
    id: "work-4",
    src: "/designs/work-4.jpg",
    title: "World Food Day",
    category: "Social Media Creatives",
    caption: "Leo Club awareness poster — Better food, better future.",
  },
  {
    id: "work-5",
    src: "/designs/work-5.jpg",
    title: "Every Grain Matters",
    category: "Social Media Creatives",
    caption: "Dark-toned World Food Day campaign poster for Leo Club.",
  },
  {
    id: "work-6",
    src: "/designs/work-6.jpg",
    title: "Porsche 911 GT3 RS",
    category: "Branding & Logo Concepts",
    caption: "Editorial automotive poster study focusing on framing, specs, and red accent hierarchy.",
  },
  {
    id: "work-7",
    src: "/designs/work-7.jpg",
    title: "Ganesh Chaturthi",
    category: "Social Media Creatives",
    caption: "Festival greeting visual celebrating wisdom and new beginnings.",
  },
  {
    id: "work-8",
    src: "/designs/work-8.jpg",
    title: "Battle Arena",
    category: "Technical & Event Designs",
    caption: "Esports tournament poster featuring prize pool, rules, and schedule.",
  },
  {
    id: "work-9",
    src: "/media/iic-graphic-design.jpg",
    title: "IIC 9.0 Graphic Design Core",
    category: "College Promotional Designs",
    caption: "Official introduction poster for Core Member, Graphic Design Team, IIC 9.0 REC.",
  },
  {
    id: "work-10",
    src: "/media/ieee-board.jpg",
    title: "IEEE Computer Society REC",
    category: "College Promotional Designs",
    caption: "Board profile creative for IEEE Computer Society, REC Student Chapter.",
  },
];

export const designCategories = [
  "All",
  "Event Posters",
  "Instagram Stories",
  "Technical & Event Designs",
  "College Promotional Designs",
  "Innovation Posters",
  "Social Media Creatives",
  "Branding & Logo Concepts",
] as const;

export const designRoles = [
  {
    organization: "Institution's Innovation Council (IIC 9.0), REC",
    role: "Core Member, Graphic Design Team",
    highlights: [
      "Promotional posters and event creatives",
      "Social media graphics and visual consistency",
    ],
  },
  {
    organization: "ARQ REC (AI & DS Department)",
    role: "Associate Graphic Designer",
    highlights: [
      "Team: Mohammed Aathil (Lead), Yogeetha Anantharaman (Co-Lead), Hari Vignesh L & Jennathul Rila J (Associates)",
      "Event posters, promotional materials, visual identities, and digital content",
    ],
  },
] as const;

export const designCapabilities = [
  "Event Posters",
  "Instagram Posts",
  "Instagram Stories",
  "Technical Event Designs",
  "College Promotional Designs",
  "Innovation and Entrepreneurship Posters",
  "Social Media Creatives",
  "UI/UX Concepts",
  "Branding and Logo Concepts",
] as const;

export const experiences = [
  {
    role: "Data Analytics Intern",
    organization: "DVein Innovations Pvt. Ltd.",
    duration: "15-Day Programme",
    highlights: [
      "Data analytics fundamentals and practical data handling",
      "Industry exposure and analytical thinking on real-world data",
    ],
  },
  {
    role: "UI/UX Design Intern",
    organization: "InternEzy",
    duration: "Mentor: Maheswari R J",
    highlights: [
      "UI creation and core design principles",
      "Visual consistency and user experience workflows",
    ],
  },
  {
    role: "Python Programming Internship Tasks",
    organization: "CodeAlpha",
    duration: "GitHub: codealpha_tasks",
    link: "https://github.com/lharivignesh1?tab=repositories&q=codealpha_tasks",
    highlights: [
      "Completed practical Python programming internship tasks",
      "Published solutions in repository codealpha_tasks",
    ],
  },
] as const;

export const leadership = [
  {
    org: "IIC REC 9.0",
    role: "Core Member, Graphic Design",
    detail: "Designing promotional posters, event creatives, and social graphics for innovation initiatives.",
  },
  {
    org: "ARQ REC",
    role: "Associate Graphic Designer",
    detail: "Department of AI & DS creative team producing event posters, visual identities, and digital content.",
  },
  {
    org: "Team DADA · CLICK Platform",
    role: "Curation Team & Presenter",
    detail:
      "Curated practical C programming learning content for first-year AI & DS students across all seven sections, and presented CLICK to 450+ students.",
  },
  {
    org: "IEEE Computer Society REC",
    role: "Member / Community",
    detail: "Contributing to technical community initiatives and student chapter activities at REC.",
  },
  {
    org: "REC Innovation Activities",
    role: "Student Contributor",
    detail: "Active participation in technical initiatives, collaborative projects, and innovation-driven campus programmes.",
  },
] as const;

export const presentationPhoto = {
  src: "/media/presentation-hall.jpg",
  title: "Presenting CLICK to 450+ Students",
  caption:
    "Explaining practical C programming and the CLICK platform to first-year AI & DS students across all seven sections at Rajalakshmi Engineering College.",
};

export const hackathons = [
  {
    name: "Adobe University Hackathon 2026",
    badge: "Participation",
    detail: "Team: Hari Vignesh L., Gopika S., Hemanth Kumar Venkatasamy.",
  },
  {
    name: "NexBuildOn Hack 2026",
    badge: "Participation",
    detail: "Team Nova Corps: Hari Vignesh L., Jeeva T., Hemanth Kumar Venkatasamy, Ganesh Shankar.",
  },
  {
    name: "BioFuture 2026",
    badge: "Participation",
    detail: "Organised by InnovaTex, hosted on Unstop.",
  },
  {
    name: "REC-AIX 2026 Agentic AI Botathon",
    badge: "Participation",
    detail: "Agentic AI hackathon build and presentation at REC.",
  },
  {
    name: "Odoo Hackathon",
    badge: "Participation",
    detail: "Full-stack rapid prototyping challenge.",
  },
  {
    name: "Spark Tank Project Expo",
    badge: "Participation",
    detail: "College project expo showcase.",
  },
] as const;

export const certifications = [
  {
    title: "Microsoft Security Essentials Professional Certificate",
    issuer: "Microsoft / LinkedIn Learning",
  },
  {
    title: "Microsoft Security Essentials: Concepts, Solutions, and AI-Powered Protection",
    issuer: "LinkedIn Learning",
  },
  {
    title: "Integrating Generative AI into Business Strategy",
    issuer: "LinkedIn Learning",
  },
  {
    title: "What Is Generative AI?",
    issuer: "LinkedIn Learning",
  },
  {
    title: "Introduction to Artificial Intelligence",
    issuer: "LinkedIn Learning",
  },
  {
    title: "Learning Data Analytics: 1 Foundations",
    issuer: "LinkedIn Learning",
  },
  {
    title: "Microsoft Project Quick Tips",
    issuer: "LinkedIn Learning",
  },
  {
    title: "Business English: TOEIC Test Preparation - Listening and Reading",
    issuer: "LinkedIn Learning",
  },
  {
    title: "Business English: TOEIC Test Preparation - Writing",
    issuer: "LinkedIn Learning",
  },
  {
    title: "Active Listening: The Secret to Effective Communication",
    issuer: "LinkedIn Learning",
  },
  {
    title: "MongoDB Basics",
    issuer: "MongoDB Learning (Completed 31 July 2026)",
  },
  {
    title: "Vector Search Fundamentals",
    issuer: "MongoDB Learning (Completed 31 July 2026)",
  },
  {
    title: "RAG with MongoDB",
    issuer: "MongoDB Learning (Completed 31 July 2026)",
  },
  {
    title: "AI Agents with MongoDB",
    issuer: "MongoDB Learning (Completed 31 July 2026)",
  },
  {
    title: "AI Data Strategy",
    issuer: "MongoDB Learning (Completed 31 July 2026)",
  },
] as const;

export const softSkills = [
  "Creative problem solving",
  "Team collaboration",
  "Communication",
  "Public speaking",
  "Leadership",
  "Critical thinking",
  "Adaptability",
  "Innovation",
  "Visual storytelling",
  "Time management",
] as const;
