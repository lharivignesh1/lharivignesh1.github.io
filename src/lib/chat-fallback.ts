import {
  certifications,
  communities,
  experience,
  hackathons,
  presentation,
  profile,
  projects,
  skillGroups,
  softSkills,
} from "@/data/portfolio";

const CTA = `Download the resume (${profile.resumePdf}) or email ${profile.email}.`;

function norm(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9+.# ]+/g, " ").replace(/\s+/g, " ").trim();
}

export function knowledgeBrief() {
  const projectLines = projects.map((item) => {
    const bits = [
      `${item.title} [${item.status}, ${item.category}]`,
      item.summary,
      `Objective: ${item.objective}`,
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
    "Higher secondary: 566/600. Secondary: 467/500.",
    `Location: ${profile.location}`,
    `Phone: +91 ${profile.phoneDisplay}`,
    `Email: ${profile.email}`,
    `GitHub: ${profile.github}`,
    `LinkedIn: ${profile.linkedin}`,
    `Instagram: ${profile.instagram}`,
    "Seeking: Software Developer, AI/ML, Generative AI, Full-Stack, Backend or Data Science internships.",
    "Summary: B.Tech AI & Data Science student with hands-on work on AI-powered, database-backed and full-stack applications. Skills include Generative AI, Agentic AI, RAG, Java and Flask backends, REST APIs, SQL and computer vision.",
    "",
    "Skills:",
    ...skillGroups.map((group) => `${group.title}: ${group.items.join(", ")}`),
    "",
    "Experience:",
    ...experience.map((item) => `${item.role} — ${item.org} (${item.meta}). ${item.points.join(" ")}`),
    "",
    "Projects:",
    ...projectLines,
    "",
    "Communities:",
    ...communities.map((item) => `${item.title} — ${item.role}. ${item.points.join(" ")}`),
    "",
    `Presentation: ${presentation.title}. ${presentation.caption}`,
    "",
    "Hackathons:",
    ...hackathons.map((item) => `${item.name}: ${item.result}. ${item.detail}`),
    "",
    "Certifications and workshops:",
    ...certifications.map((item) => `${item.name} — ${item.issuer}`),
    "",
    `Personal skills: ${softSkills.join(", ")}`,
    "Philosophy: Learn. Build. Create. Innovate.",
    "CLICK: curation team for a C programming learning platform, presented to 450+ first-year AI & DS students.",
  ].join("\n");
}

export function recruiterSummary() {
  const featured = projects.filter((item) => item.featured).map((item) => item.title);
  const languages = skillGroups.find((group) => group.title === "Languages");
  return [
    `Skills: ${(languages?.items ?? []).slice(0, 5).join(", ")}; React, Flask, OpenCV, Generative AI, RAG, Figma.`,
    `Best projects: ${featured.join(", ")}.`,
    `CGPA: ${profile.cgpa}/10, ${profile.degree}, ${profile.college} (${profile.period}).`,
    "Availability: open to software, AI/ML, generative AI, full-stack, backend and data science internships.",
    `Contact: ${profile.email} · +91 ${profile.phoneDisplay} · ${profile.linkedin}`,
  ].join("\n");
}

function whyHire() {
  const winner = hackathons.find((item) => item.result === "Winner");
  return [
    `Hari is a ${profile.degree} student at ${profile.college} with a ${profile.cgpa}/10 CGPA.`,
    "He already ships full-stack and AI projects: BusMate (college bus booking), Smart Ambulance Management (nearest hospital, live route and ETA) and SmartTravel System (real-time obstacle detection with YOLO and OpenCV).",
    "He presented the CLICK C-programming platform to 450+ first-year AI & DS students, and he designs for IIC REC, IEEE Computer Society REC and ARQ REC.",
    winner ? `${winner.name}: ${winner.result}.` : "",
    `He is open to internships. ${CTA}`,
  ]
    .filter(Boolean)
    .join(" ");
}

function projectAnswer(query: string) {
  const featured = projects.filter((item) => item.featured);
  const hit = projects.find((item) => {
    const title = norm(item.title);
    return query.includes(title) || title.split(" ").some((word) => word.length > 4 && query.includes(word));
  });
  if (hit && !/best project|his project|show his/.test(query)) {
    const live = hit.live ? ` Live: ${hit.live}.` : "";
    return `${hit.title} (${hit.status}): ${hit.summary} Tech: ${hit.tech.join(", ")}.${live} GitHub: ${hit.github}`;
  }
  const lines = featured.map((item) => `${item.title} — ${item.summary}`);
  return `Hari’s strongest shipped work: ${lines.join(" ")} More projects are on the portfolio and at ${profile.github}.`;
}

function availability() {
  return `Yes. Hari is open to software developer, AI/ML, generative AI, full-stack, backend and data science internships while studying ${profile.degree} at ${profile.college} (CGPA ${profile.cgpa}). ${CTA}`;
}

function resumeAnswer() {
  return `Hari’s resume is on the site at ${profile.resumePdf} (there is also a Resume page). ${CTA}`;
}

function contactAnswer() {
  return `Email ${profile.email}, call or WhatsApp +91 ${profile.phoneDisplay}, or use LinkedIn ${profile.linkedin} and GitHub ${profile.github}. ${CTA}`;
}

function introAnswer() {
  return `Hari’s intro is the portrait on the home hero (${profile.heroVideo}). He is ${profile.roles.slice(0, 3).join(", ")} at ${profile.college}. ${CTA}`;
}

function skillsAnswer(query: string) {
  const group = skillGroups.find((item) => query.includes(norm(item.title)) || item.items.some((skill) => query.includes(norm(skill))));
  if (group) {
    return `${group.title}: ${group.items.join(", ")}.`;
  }
  return skillGroups.map((item) => `${item.title}: ${item.items.join(", ")}`).join(" ");
}

function education() {
  return `${profile.name} studies ${profile.degree} at ${profile.college} (${profile.period}), CGPA ${profile.cgpa}/10. Higher secondary 566/600, secondary 467/500. Based in ${profile.location}. Languages: ${profile.languages.join(", ")}.`;
}

function experienceAnswer() {
  if (!experience.length) return "No employer history is listed beyond the projects and communities on the portfolio.";
  return experience
    .map((item) => `${item.role} at ${item.org} (${item.meta}). ${item.points.join(" ")}`)
    .join(" ");
}

function hackathonAnswer() {
  return hackathons.map((item) => `${item.name}: ${item.result}. ${item.detail}`).join(" ");
}

function communityAnswer() {
  return communities.map((item) => `${item.title} — ${item.role}. ${item.points.join(" ")}`).join(" ");
}

function certAnswer() {
  return certifications.map((item) => `${item.name} (${item.issuer})`).join(", ") + ".";
}

/** Always returns a useful answer from portfolio.ts. Never throws. */
export function answerFromPortfolio(question: string) {
  const query = norm(question);
  if (!query) {
    return "Ask about Hari’s projects, skills, CGPA, internships or how to reach him.";
  }
  if (/recruiter quick|five lines|5 lines|quick answer/.test(query)) return recruiterSummary();
  if (/why (should|would)|why hire|hire hari|hire him/.test(query)) return whyHire();
  if (/internship|available|open to/.test(query)) return availability();
  if (/resume|curriculum|\bcv\b/.test(query)) return resumeAnswer();
  if (/book a call|email|contact|phone|whatsapp|linkedin|github/.test(query)) return contactAnswer();
  if (/intro|watch hari|hero video|portrait/.test(query)) return introAnswer();
  if (/busmate|ambulance|smarttravel|smart travel|teddy|aircanvas|air canvas|patrolling|hari tunes|haritunes|gemini java|transport/.test(query) || /project/.test(query)) {
    return projectAnswer(query);
  }
  if (/skill|language|python|java\b|react|flask|opencv|figma|stack/.test(query)) return skillsAnswer(query);
  if (/cgpa|gpa|college|education|degree|school/.test(query)) return education();
  if (/hackathon|dreamovation|botathon/.test(query)) return hackathonAnswer();
  if (/club|community|iic|ieee|arq|click|design/.test(query)) return communityAnswer();
  if (/certif|workshop|mongodb/.test(query)) return certAnswer();
  if (/experience|intern\b|dvein|codealpha/.test(query)) return experienceAnswer();
  if (/who is|about hari|introduce/.test(query)) return `${education()} ${whyHire()}`;
  return `${profile.short} is an AI & Data Science student (CGPA ${profile.cgpa}) who builds full-stack and computer-vision projects and designs for campus clubs. Ask about a project, his skills, or how to hire him. ${CTA}`;
}
