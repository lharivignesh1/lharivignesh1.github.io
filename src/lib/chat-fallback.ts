import {
  certifications,
  experiences,
  hackathons,
  leadership,
  presentationPhoto,
  profile,
  projects,
  skillCategories,
  softSkills,
} from "@/data/portfolio";

const CTA = `Download the resume (${profile.resumePdf}) or email ${profile.email}.`;

function norm(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9+.# ]+/g, " ").replace(/\s+/g, " ").trim();
}

export function knowledgeBrief() {
  const projectLines = projects.map((item) => {
    const bits = [
      `${item.number} ${item.title} [${item.status}, ${item.category}]`,
      item.summary,
      `Tech: ${item.tech.join(", ")}`,
      `Features: ${item.features.join("; ")}`,
      item.team ? `Team: ${item.team}` : "",
      item.note ? `Note: ${item.note}` : "",
      `GitHub: ${item.github}`,
      item.live ? `Live: ${item.live}` : "",
    ].filter(Boolean);
    return bits.join("\n");
  });

  return [
    `Name: ${profile.name}`,
    `College: ${profile.college}`,
    `Degree: ${profile.degree}, ${profile.period}, CGPA ${profile.cgpa}/10`,
    `Location: ${profile.location}`,
    `Phone: ${profile.phoneDisplay}`,
    `Email: ${profile.email}`,
    `GitHub: ${profile.github}`,
    `LinkedIn: ${profile.linkedin}`,
    `Website: ${profile.website}`,
    `Resume: ${profile.resumePdf}`,
    `Philosophy: ${profile.philosophy}`,
    `Roles: ${profile.roles.join(", ")}`,
    `Bio: ${profile.bio}`,
    "Skills:",
    ...skillCategories.map((g) => `- ${g.name}: ${g.items.join(", ")}`),
    "Soft skills: " + softSkills.join(", "),
    "Experience:",
    ...experiences.map((e) => `- ${e.role} at ${e.organization} (${e.duration}): ${e.highlights.join("; ")}`),
    "Leadership & Community:",
    ...leadership.map((c) => `- ${c.org} (${c.role}): ${c.detail}`),
    `Presentation: ${presentationPhoto.title} — ${presentationPhoto.caption}`,
    "Hackathons & Events (participation):",
    ...hackathons.map((h) => `- ${h.name} (${h.badge}): ${h.detail}`),
    "Certifications:",
    ...certifications.map((c) => `- ${c.title} (${c.issuer})`),
    "Projects (13):",
    ...projectLines,
  ].join("\n");
}

export function recruiterSummary() {
  return [
    `${profile.name} is a B.Tech AI & Data Science student at ${profile.college} (${profile.period}) with a ${profile.cgpa} CGPA.`,
    `Core stack: Python, Java, React, OpenCV, YOLO, Flask, Firebase, MySQL, Power BI, and Figma.`,
    `Featured builds: SmartTravel System (real-time YOLO obstacle detection), Smart Ambulance Management System (live routing), and BusMate (Java/MySQL campus bus booking).`,
    `He is open to internships, contracting, full-time, or remote projects. ${CTA}`,
  ].join(" ");
}

export function answerFromPortfolio(question: string): string {
  const q = norm(question);

  if (!q) return recruiterSummary();

  if (q.includes("recruiter") || q.includes("quick summary")) {
    return recruiterSummary();
  }

  if (q.includes("hire") || q.includes("why")) {
    return `Hari combines strong academic rigor (${profile.cgpa} CGPA in AI & Data Science at REC) with 13 real builds spanning computer vision (SmartTravel), full-stack healthcare/campus systems (Smart Ambulance, BusMate), and creative leadership (IIC 9.0, ARQ REC, presenting CLICK to 450+ students). ${CTA}`;
  }

  if (q.includes("intern") || q.includes("available") || q.includes("open") || q.includes("availability")) {
    return `Yes — Hari is open to internships as well as contracting, full-time, or remote projects, and typically responds within 24 business hours. ${CTA}`;
  }

  if (q.includes("resume") || q.includes("cv") || q.includes("download")) {
    return `You can view or download Hari's resume at ${profile.resumePdf} or visit /resume on this site. ${CTA}`;
  }

  if (q.includes("email") || q.includes("contact") || q.includes("phone") || q.includes("call") || q.includes("reach")) {
    return `Reach Hari directly at ${profile.email}, by phone at ${profile.phoneDisplay}, or via LinkedIn (${profile.linkedin}). He is based in ${profile.locationShort}.`;
  }

  if (q.includes("project") || q.includes("best") || q.includes("work") || q.includes("build")) {
    return `Hari has 13 projects, highlighted by SmartTravel System (YOLO railway/road obstacle detection), Smart Ambulance Management System (live at ambulance-app-14fc3.web.app), BusMate (Java/MySQL college bus booking), AI AirCanvas (OpenCV + MediaPipe), and Hackerrank Gemini Java Agent. ${CTA}`;
  }

  if (q.includes("skill") || q.includes("tech") || q.includes("stack") || q.includes("language")) {
    return `Hari works with Python, Java, C/C++, JavaScript, SQL, React, Flask, OpenCV, Ultralytics YOLO, MediaPipe, Firebase, MySQL, PostgreSQL, Power BI, Figma, and Canva. ${CTA}`;
  }

  if (q.includes("design") || q.includes("poster") || q.includes("figma") || q.includes("canva")) {
    return `Hari is a Core Member of the Graphic Design Team at IIC 9.0 REC and Associate Graphic Designer at ARQ REC, creating event posters, social creatives, and UI/UX concepts in Figma and Canva.`;
  }

  if (q.includes("experience") || q.includes("internship")) {
    return `Hari completed a Data Analytics Internship at DVein Innovations Pvt. Ltd. (15-day programme), a UI/UX Design Internship at InternEzy (mentored by Maheswari R J), and Python Programming tasks with CodeAlpha.`;
  }

  if (q.includes("cgpa") || q.includes("college") || q.includes("education") || q.includes("study")) {
    return `Hari is pursuing ${profile.degree} at ${profile.college} (${profile.period}) with a ${profile.cgpa} CGPA, and presented the CLICK C-programming platform to 450+ students.`;
  }

  return recruiterSummary();
}
