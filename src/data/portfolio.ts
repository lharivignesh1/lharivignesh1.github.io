/** Edit projects, links and copy here. Live URLs come from the public GitHub READMEs. */

export const profile = {
  name: "Hari Vignesh L.",
  short: "Hari Vignesh",
  college: "Rajalakshmi Engineering College",
  degree: "B.Tech — Artificial Intelligence and Data Science",
  period: "2025–2029",
  cgpa: "9.81",
  location: "Thandalam, Chennai – 600128, Tamil Nadu, India",
  phone: "8870380083",
  phoneDisplay: "88703 80083",
  email: "lharivignesh1@gmail.com",
  github: "https://github.com/lharivignesh1",
  linkedin: "https://www.linkedin.com/in/lharivignesh1",
  instagram: "https://www.instagram.com/lharivignesh1/",
  resumePdf: "/resume/Hari-Vignesh-L.pdf",
  portrait: "/portrait/hari.jpg",
  heroVideo: "/media/hari-hero.webm",
  heroPoster: "/media/hari-hero-poster.png",
  philosophy: ["Learn", "Build", "Create", "Innovate"] as const,
  languages: ["English", "Tamil"] as const,
  roles: [
    "AI & Data Science Student",
    "AI Developer",
    "Full-Stack Developer",
    "Graphic Designer",
    "UI/UX Enthusiast",
  ],
};

export type ProjectStatus = "Completed" | "In progress" | "Concept";
export type ProjectFilter = "AI" | "Full-Stack" | "Data" | "EdTech" | "Security";

export type Project = {
  title: string;
  category: string;
  filter: ProjectFilter;
  status: ProjectStatus;
  featured: boolean;
  summary: string;
  objective: string;
  tech: string[];
  features: string[];
  note?: string;
  github: string;
  live?: string;
  team?: string;
};

const gh = (repo: string) => `https://github.com/lharivignesh1/${repo}`;
const search = (q: string) =>
  `https://github.com/lharivignesh1?tab=repositories&q=${encodeURIComponent(q)}`;

export const projects: Project[] = [
  {
    title: "SmartTravel System",
    category: "Computer vision · Safety",
    filter: "AI",
    status: "Completed",
    featured: true,
    summary:
      "Real-time railway and road obstacle detection for vehicles, animals, pedestrians and fallen trees, with warnings before an accident.",
    objective:
      "Improve transportation safety through intelligent obstacle detection and live monitoring.",
    tech: ["Python", "OpenCV", "Ultralytics YOLO", "NumPy"],
    features: [
      "Live video processing from a front-facing camera",
      "Railway and road obstacle detection",
      "Vehicles, animals, pedestrians and fallen trees",
      "Immediate warning when the path is blocked",
    ],
    github: gh("SmartTravel-System"),
  },
  {
    title: "Smart Ambulance Management",
    category: "Healthcare · Full-stack",
    filter: "Full-Stack",
    status: "Completed",
    featured: true,
    summary:
      "Finds the nearest hospital from a live ambulance location, sorts by distance and shows the route with travel time.",
    objective: "Reduce emergency response time with location-based hospital discovery.",
    tech: ["JavaScript", "Firebase", "Firestore", "Leaflet.js", "OSRM"],
    features: [
      "Hospital registration and information management",
      "Real-time ambulance location",
      "Interactive OpenStreetMap",
      "Distance sorting, route navigation and ETA",
      "Firebase authentication and Firestore",
    ],
    github: gh("Smart-Ambulance-Management-System"),
    live: "https://ambulance-app-14fc3.web.app",
  },
  {
    title: "BusMate",
    category: "Campus transport · Full-stack",
    filter: "Full-Stack",
    status: "Completed",
    featured: true,
    summary:
      "College bus booking with seat selection, OTP boarding checks, and separate student, driver, parent and admin flows.",
    objective:
      "Digitise college bus reservations and the handoff between students, drivers, parents and admins.",
    tech: ["Java", "MySQL", "JDBC", "Maven", "HTML", "CSS", "JavaScript"],
    features: [
      "Morning and return trip selection with pickup areas",
      "Interactive seat map and one active seat per student",
      "OTP verification, booking history and cancellation",
      "Driver boarding checks and bus-specific passenger lists",
      "Admin tools for buses, students and bookings",
      "Parent notification for transportation updates",
    ],
    team: "Built with Harshini, Harshita and Jikshita.",
    github: gh("BusMate_New"),
  },
  {
    title: "Research Paper Summarizer and Translator Agent",
    category: "Agentic AI · Botathon",
    filter: "AI",
    status: "Completed",
    featured: false,
    summary:
      "Agentic workflow for structured paper summaries, document-grounded Q&A and translation.",
    objective: "Built for the REC-AIX 2026 Agentic AI Botathon.",
    tech: ["UiPath Maestro", "Agentic AI", "Document Intelligence"],
    features: [
      "Structured summaries of research papers",
      "Document-grounded question answering",
      "Translation of paper content",
    ],
    note: "Described from the resume. A public repository was not listed for this botathon build.",
    github: search("paper summarizer"),
  },
  {
    title: "Teddy AI",
    category: "AI assistant",
    filter: "AI",
    status: "Completed",
    featured: false,
    summary:
      "A friendly companion that chats, helps with study, tells stories and runs small games and quizzes.",
    objective: "Combine conversational AI with a warm, approachable interface.",
    tech: ["TypeScript", "Conversational AI"],
    features: [
      "Natural chat with a teddy-bear personality",
      "Study help and simple explanations",
      "Stories, games, quizzes and a bedtime mode",
    ],
    note: "Described from the public repository. Voice, reminders and 3D experiments are directions, not claimed as shipped features.",
    github: gh("Teddy-Ai"),
  },
  {
    title: "Smart Patrolling System",
    category: "Machine learning · Analytics",
    filter: "Data",
    status: "Completed",
    featured: false,
    summary:
      "Crime-pattern analysis and predictive modelling on the UCI Communities and Crime dataset to highlight higher-risk areas.",
    objective: "Explore how analytics can support smarter public-safety planning.",
    tech: ["Python", "Pandas", "NumPy", "Matplotlib"],
    features: [
      "Dataset preprocessing and pattern exploration",
      "Predictive analysis of community crime data",
      "Visuals for areas that may need more attention",
    ],
    github: gh("Smart-Patrol-System"),
  },
  {
    title: "AI AirCanvas",
    category: "Computer vision",
    filter: "AI",
    status: "Completed",
    featured: false,
    summary: "Draw in the air with hand gestures, using a webcam and real-time finger tracking.",
    objective: "A touch-free drawing surface built with computer vision.",
    tech: ["Python", "OpenCV", "MediaPipe"],
    features: [
      "Real-time hand tracking",
      "Finger gesture recognition",
      "Virtual drawing from the webcam",
    ],
    github: gh("AirCanvas"),
  },
  {
    title: "REC Smart Transport",
    category: "Campus assistant",
    filter: "AI",
    status: "Completed",
    featured: false,
    summary:
      "Students enter a destination and a return time and get the matching Rajalakshmi Engineering College bus number.",
    objective: "Make college bus information faster to look up than scanning route lists by hand.",
    tech: ["Python", "Flask", "HTML", "CSS", "JavaScript"],
    features: [
      "Destination-based bus lookup",
      "Return slots such as 3:15 PM and 5:05 PM",
      "Responsive interface hosted on Render",
    ],
    note: "UiPath was a planned automation direction and is not part of the live site.",
    github: gh("REC-Smart-Transport"),
    live: "https://rec-smart-transport.onrender.com",
  },
  {
    title: "ThinkRoute",
    category: "EdTech · In progress",
    filter: "EdTech",
    status: "In progress",
    featured: false,
    summary: "An AI learning platform concept for more personal, interactive study.",
    objective: "Help learners move through material with guidance instead of a static syllabus.",
    tech: ["AI", "EdTech"],
    features: [
      "Personalised learning assistance",
      "Interactive study flows",
      "Educational content workflows",
    ],
    note: "Ongoing. No public repository was found under this name, so the link searches GitHub.",
    github: search("ThinkRoute"),
  },
  {
    title: "RC Campus",
    category: "Campus commerce",
    filter: "Full-Stack",
    status: "In progress",
    featured: false,
    summary: "RC Mart for stationery and RC Cafe for food ordering, aimed at campus life.",
    objective: "A small digital shop and cafe for students on campus.",
    tech: ["React", "Firebase", "Firestore", "JavaScript", "CSS"],
    features: ["Stationery store flow for RC Mart", "Food ordering flow for RC Cafe"],
    note: "In progress. The GitHub link searches the profile for a matching repository.",
    github: search("campus"),
  },
  {
    title: "DataWar",
    category: "Analytics · Concept",
    filter: "Data",
    status: "Concept",
    featured: false,
    summary:
      "A local AI agent idea: upload an Excel file and get cleaned data, charts and a short read of what matters.",
    objective: "Make first-pass analytics less manual for spreadsheet data.",
    tech: ["Python", "Pandas", "NumPy", "Excel"],
    features: [
      "Excel upload",
      "Cleaning and basic statistics",
      "Dashboards, charts and recommendations",
    ],
    note: "Concept only. These features are planned, not a finished product.",
    github: search("DataWar"),
  },
  {
    title: "URLens",
    category: "Security · Extension",
    filter: "Security",
    status: "In progress",
    featured: false,
    summary: "An offline Chrome extension idea for flagging suspicious and phishing URLs.",
    objective: "Check a link in the browser without sending it to a remote service.",
    tech: ["HTML", "JavaScript"],
    features: [
      "URL inspection in the browser",
      "Suspicious and phishing-style link signals",
      "Offline analysis",
    ],
    note: "Repository exists. Treat detection quality as a work in progress, not a security product.",
    github: gh("URLens-lh"),
  },
  {
    title: "HariTunes",
    category: "Music UI · Exploration",
    filter: "EdTech",
    status: "In progress",
    featured: false,
    summary:
      "A music-app interface exploring an ad-free listening layout and how a third-party catalog might be wired in.",
    objective: "Study the interface of a music player without claiming a licensed catalog.",
    tech: ["Kotlin", "UI"],
    features: ["Player-style interface", "Exploration of catalog integration"],
    note: "This is a UI exploration. It does not stream licensed music.",
    github: gh("HariTunes"),
  },
  {
    title: "Gemini Java Agent",
    category: "AI agents",
    filter: "AI",
    status: "Concept",
    featured: false,
    summary:
      "An agent idea that fetches coding problems, drafts a solution with Gemini, runs tests and reviews the result.",
    objective: "Explore automated practice on programming problems, with a person still in the loop.",
    tech: ["Java", "Python", "Gemini API"],
    features: [
      "Fetch and select a coding problem",
      "Draft a solution",
      "Run tests and evaluate the result",
    ],
    note: "Concept. Automatic submission is not claimed. No public repository was found under this name.",
    github: search("gemini"),
  },
];

export const skillGroups: { title: string; items: string[] }[] = [
  {
    title: "Languages",
    items: ["Python", "C", "C++", "Java", "JavaScript", "HTML5", "CSS3", "SQL"],
  },
  {
    title: "AI & machine learning",
    items: [
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "Generative AI",
      "Agentic AI",
      "Prompt Engineering",
      "AI Agents",
      "Object Detection",
      "NLP",
      "RAG",
      "Vector Search",
    ],
  },
  {
    title: "Frameworks & libraries",
    items: [
      "Flask",
      "React",
      "Vite",
      "Tailwind CSS",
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
    title: "Data & backend",
    items: [
      "MySQL",
      "MongoDB",
      "Firebase",
      "Firestore",
      "Supabase",
      "REST APIs",
      "Power BI",
      "DAX",
      "Excel",
      "Data cleaning",
      "SQL analytics",
    ],
  },
  {
    title: "Design",
    items: [
      "Canva",
      "Figma",
      "UI/UX",
      "Poster design",
      "Social media design",
      "Visual communication",
      "Interface design",
    ],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "VS Code", "IntelliJ IDEA", "Maven", "UiPath", "Firebase Hosting", "Render", "Vercel"],
  },
];

export const experience: {
  role: string;
  org: string;
  meta: string;
  points: string[];
  href?: string;
  hrefLabel?: string;
}[] = [
  {
    role: "Data Analytics Intern",
    org: "DVein Innovations Pvt. Ltd.",
    meta: "Internship",
    points: ["Data analytics internship."],
  },
  {
    role: "Python Programming",
    org: "CodeAlpha",
    meta: "Internship tasks · codealpha_tasks",
    points: [
      "Python programming tasks completed for the internship.",
      "The work is public in the codealpha_tasks repository.",
    ],
    href: gh("codealpha_tasks"),
    hrefLabel: "View repository",
  },
];

export const designs: { src: string; title: string; kind: string; caption: string }[] = [
  {
    src: "/designs/work-1.jpg",
    title: "Weekend Quiz Contest",
    kind: "Event",
    caption: "IIC REC Instagram stories quiz. Saturday and Sunday challenge poster.",
  },
  {
    src: "/designs/work-2.jpg",
    title: "National Energy Conservation Day",
    kind: "Awareness",
    caption: "14 December poster for IIC REC. Conserve today, power tomorrow.",
  },
  {
    src: "/designs/work-8.jpg",
    title: "Battle Arena",
    kind: "Event",
    caption: "Esports tournament poster with prize pool, rules and a 26 May slot.",
  },
  {
    src: "/designs/work-4.jpg",
    title: "World Food Day",
    kind: "Social",
    caption: "Leo Club poster. Better food, better future. 16 October.",
  },
  {
    src: "/designs/work-5.jpg",
    title: "Every Grain Matters",
    kind: "Social",
    caption: "A darker World Food Day poster for Leo Club. Food is a right, not a privilege.",
  },
  {
    src: "/designs/work-3.jpg",
    title: "Game Day",
    kind: "Event",
    caption: "American football match poster for Saturday 25 October.",
  },
  {
    src: "/designs/work-6.jpg",
    title: "Porsche 911 GT3 RS",
    kind: "Branding",
    caption: "Product poster study: detail frames, specs and a single strong colour.",
  },
  {
    src: "/designs/work-7.jpg",
    title: "Ganesh Chaturthi",
    kind: "Social",
    caption: "Festival greeting poster. Happiness, wisdom and new beginnings.",
  },
];

export const communities = [
  {
    title: "IIC REC 9.0",
    role: "Core member, Graphic Design",
    points: [
      "Institution’s Innovation Council, 2026–2027",
      "Promotional posters and event creatives",
      "Social graphics for innovation programmes",
    ],
  },
  {
    title: "IEEE Computer Society REC",
    role: "Board member",
    points: [
      "IEEE Computer Society, REC Student Chapter",
      "Technical community work alongside design and projects at REC",
    ],
  },
  {
    title: "ARQ REC",
    role: "Associate graphic designer",
    points: [
      "Department of Artificial Intelligence and Data Science",
      "Event posters and promotional material with the creative team",
      "Team: Mohammed Aathil (lead), Yogeetha Anantharaman (co-lead), Hari Vignesh L and Jennathul Rila J (associates)",
    ],
  },
  {
    title: "Team DADA · CLICK",
    role: "Curation team",
    points: [
      "C programming learning content for first-year AI & DS students",
      "Reached all seven sections",
      "Presented and explained CLICK to 450+ students",
    ],
  },
  {
    title: "Innovation Ambassador",
    role: "MIC & AICTE",
    points: ["Innovation Ambassador with MIC and AICTE."],
  },
];

export const engagements: {
  src: string;
  title: string;
  role: string;
  caption: string;
  width: number;
  height: number;
}[] = [
  {
    src: "/media/iic-graphic-design.jpg",
    title: "IIC Graphic Design",
    role: "Core · 2026–27",
    caption:
      "Introduction poster for Hari as IIC Graphic Design core at Rajalakshmi Engineering College. Institution’s Innovation Council, student council 2026–27.",
    width: 1400,
    height: 1750,
  },
  {
    src: "/media/ieee-board.jpg",
    title: "IEEE Computer Society",
    role: "Board member",
    caption:
      "Board profile for the IEEE Computer Society, REC Student Chapter, at Rajalakshmi Engineering College.",
    width: 1400,
    height: 2100,
  },
];

export const presentation = {
  src: "/media/presentation-hall.jpg",
  title: "Classroom presentation",
  caption:
    "Hari at the podium in a Rajalakshmi Engineering College classroom, presenting with Visual Studio Code on the hall display while students follow on their laptops.",
  width: 800,
  height: 1066,
};

export const hackathons: { name: string; detail: string; result: "Winner" | "Participation" }[] = [
  {
    name: "DREAMOVATION 2.0",
    detail: "Winner.",
    result: "Winner",
  },
  {
    name: "Adobe University Hackathon 2026",
    detail: "Participation with Gopika S and Hemanth Kumar Venkatasamy. Problem framing, build and presentation.",
    result: "Participation",
  },
  {
    name: "REC-AIX 2026",
    detail: "Participation in the Agentic AI Botathon, including the research-paper summarizer and translator agent.",
    result: "Participation",
  },
  {
    name: "Odoo x LPU Jalandhar Hackathon 2026",
    detail: "Participation.",
    result: "Participation",
  },
  {
    name: "Smart India Hackathon 2026",
    detail: "Participation.",
    result: "Participation",
  },
  {
    name: "Phoenix Hacks",
    detail: "Participation.",
    result: "Participation",
  },
  {
    name: "Spark Tank Project Expo",
    detail: "Participation in the college project expo.",
    result: "Participation",
  },
  {
    name: "NexBuildOn Hack 2026",
    detail: "Participation with Team Nova Corps: Jeeva T, Hemanth Kumar Venkatasamy and Ganesh Shankar.",
    result: "Participation",
  },
  {
    name: "BioFuture 2026",
    detail: "Participation. Organised by InnovaTex and hosted on Unstop.",
    result: "Participation",
  },
];

export const certifications = [
  { name: "MongoDB Basics", issuer: "MongoDB University" },
  { name: "Vector Search Fundamentals", issuer: "MongoDB University" },
  { name: "RAG with MongoDB", issuer: "MongoDB University" },
  { name: "AI Agents with MongoDB", issuer: "MongoDB University" },
  { name: "AI Data Strategy with MongoDB", issuer: "MongoDB University" },
  { name: "Agentic AI Workshop (n8n)", issuer: "Workshop" },
  { name: "UI/UX Design Workshop", issuer: "Workshop" },
  { name: "Integrating Generative AI into Business Strategy", issuer: "Course" },
  { name: "Business English: TOEIC Listening, Reading and Writing preparation", issuer: "Course" },
];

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
];

export const filters = ["All", "AI", "Full-Stack", "Data", "EdTech", "Security"] as const;

export const nav = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#design", label: "Design" },
  { href: "#presentations", label: "Talks" },
  { href: "#communities", label: "Clubs" },
  { href: "#contact", label: "Contact" },
];
