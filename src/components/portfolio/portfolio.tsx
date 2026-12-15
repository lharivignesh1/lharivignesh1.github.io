import { ArrowUpRight, Download, Github, Linkedin, Mail, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { Assistant } from "@/components/portfolio/assistant";
import { CinematicHero } from "@/components/portfolio/cinematic-hero";
import { DotNav, Marquee, useSmoothCinema } from "@/components/portfolio/cinema";
import { setScrollLocked } from "@/components/portfolio/scroll-lock";
import {
  certifications,
  communities,
  designs,
  engagements,
  experience,
  filters,
  hackathons,
  nav,
  presentation,
  profile,
  projects,
  skillGroups,
  softSkills,
  type Project,
  type ProjectStatus,
} from "@/data/portfolio";

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

type Shot = { src: string; title: string; caption: string };

const designKinds = ["All", "Event", "Social", "Awareness", "Branding"] as const;

function badgeClass(status: ProjectStatus) {
  if (status === "Completed") return "badge done";
  if (status === "In progress") return "badge progress";
  return "badge concept";
}

function useFinePointer() {
  const fine = useRef(false);
  useEffect(() => {
    fine.current =
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);
  return fine;
}

export function Portfolio() {
  const [theme, setTheme] = useState<"dark" | "light">("light");
  const [menu, setMenu] = useState(false);
  const [section, setSection] = useState("home");
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [kind, setKind] = useState<(typeof designKinds)[number]>("All");
  const [open, setOpen] = useState<Project | null>(null);
  const [shot, setShot] = useState<Shot | null>(null);
  const [cgpa, setCgpa] = useState("0.00");
  const [countProjects, setCountProjects] = useState("0");
  const [students, setStudents] = useState("0");
  const [formNote, setFormNote] = useState({ kind: "", text: "" });
  const [sending, setSending] = useState(false);
  const projectRef = useRef<HTMLDialogElement>(null);
  const shotRef = useRef<HTMLDialogElement>(null);
  const fine = useFinePointer();
  useSmoothCinema();

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    if (current === "light" || current === "dark") setTheme(current);
  }, []);

  useEffect(() => {
    setScrollLocked(menu);
    return () => setScrollLocked(false);
  }, [menu]);

  useEffect(() => {
    const nodes = nav
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((node): node is HTMLElement => Boolean(node));
    const obs = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit?.target.id) setSection(hit.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0.05, 0.2] },
    );
    nodes.forEach((node) => obs.observe(node));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = reduce ? 1 : Math.min(1, (now - start) / 1100);
      const e = 1 - (1 - p) ** 3;
      setCgpa((9.81 * e).toFixed(2));
      setCountProjects(String(Math.round(projects.length * e)));
      setStudents(String(Math.round(450 * e)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const dialog = projectRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    const dialog = shotRef.current;
    if (!dialog) return;
    if (shot && !dialog.open) dialog.showModal();
    if (!shot && dialog.open) dialog.close();
  }, [shot]);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("hvl-theme", next);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", next === "dark" ? "#0b0b1a" : "#fbfaf7");
    setTheme(next);
  }

  function tilt(event: MouseEvent<HTMLElement>) {
    if (!fine.current) return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    el.style.transform = `perspective(800px) rotateY(${(x - 0.5) * 11}deg) rotateX(${(0.5 - y) * 11}deg) translateY(-6px)`;
  }

  function magnet(event: MouseEvent<HTMLElement>) {
    if (!fine.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - (rect.left + rect.width / 2);
    const y = event.clientY - (rect.top + rect.height / 2);
    event.currentTarget.style.transform = `translate(${x * 0.18}px, ${y * 0.25}px)`;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    if (String(data.get("company") || "").trim()) return;

    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const mobile = String(data.get("mobile") || "").trim();
    const message = String(data.get("message") || "").trim();

    // Validation
    if (name.length < 2)
      return setFormNote({ kind: "bad", text: "Please add your name." });

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return setFormNote({ kind: "bad", text: "That email does not look valid." });

    if (subject.length < 3)
      return setFormNote({ kind: "bad", text: "Add a short subject." });

    if (mobile && !/^[0-9+\-\s()]{8,18}$/.test(mobile))
      return setFormNote({ kind: "bad", text: "Check the mobile number." });

    if (message.length < 10)
      return setFormNote({ kind: "bad", text: "Write a little more in the message." });

    setSending(true);
    setFormNote({ kind: "", text: "" });

    try {
      const response = await fetch("https://formspree.io/f/mbgyyvol", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          subject,
          mobile,
          message,
          _replyto: email,
          _subject: `Portfolio Contact: ${subject}`,
        }),
      });

      const result = await response.json();

      if (!response.ok || result.errors) {
        throw new Error("Message delivery failed");
      }

      // Successful submission
      form.reset();

      setFormNote({
        kind: "ok",
        text: "Message sent successfully! Thank you for contacting Hari. He will get back to you soon.",
      });

    } catch (error) {

      // Fallback email option
      const body = `Name: ${name}
  Email: ${email}
  Mobile: ${mobile}

  ${message}`;

      window.location.href =
        `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      setFormNote({
        kind: "",
        text: "Unable to send automatically. Your email application is opening. Press Send to deliver your message.",
      });

    } finally {
      setSending(false);
    }
  }

  const shown = filter === "All" ? projects : projects.filter((item) => item.filter === filter);
  const posters = kind === "All" ? designs : designs.filter((item) => item.kind === kind);

  return (
    <>
      <a className="skip" href="#about">
        Skip to content
      </a>
      <div className="progress" />
      <DotNav section={section} />

      <nav className="nav" aria-label="Primary">
        <a className="brand" href="#home">
          Hari Vignesh L<span></span>
        </a>
        <div className="nav-links">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className={section === item.href.slice(1) ? "on" : ""} aria-current={section === item.href.slice(1) ? "true" : undefined}>
              {item.label}
            </a>
          ))}
        </div>
        <div className="nav-tools">
          <a className="btn hire nav-hire" href="#contact">
            Hire me
          </a>
          <button className="icon-btn" type="button" onClick={toggleTheme} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="icon-btn burger" type="button" aria-expanded={menu} aria-label="Open menu" onClick={() => setMenu(true)}>
            <Menu size={18} />
          </button>
        </div>
      </nav>

      {menu ? (
        <div className="menu" data-lenis-prevent>
          <button className="icon-btn" type="button" aria-label="Close menu" onClick={() => setMenu(false)}>
            <X size={18} />
          </button>
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenu(false)} className={section === item.href.slice(1) ? "on" : ""}>
              {item.label}
            </a>
          ))}
        </div>
      ) : null}

      <CinematicHero cgpa={cgpa} projectCount={countProjects} students={students} />
      <Marquee />

      <div className="sheet">
        <section className="section reveal" id="about" data-tone="about">
          <p className="kicker">01 — About</p>
          <h2>Learn. Build. Create. <em>Innovate.</em></h2>
          <p className="lede">
            AI and Data Science student at Rajalakshmi Engineering College. I learn by shipping: intelligent apps, clear interfaces and posters people remember.
          </p>
          <div className="about-grid">
            <figure className="glass about-photo">
              <img src={profile.portrait} alt="Portrait of Hari Vignesh L" loading="lazy" decoding="async" />
              <figcaption>B.Tech AI & DS · 2025–2029</figcaption>
            </figure>
            <div>
              <div className="glass prose" style={{ padding: 24 }}>
                <p>
                  I am Hari Vignesh L., passionate about building intelligent applications, exploring emerging technologies and turning creative ideas into practical solutions.
                </p>
                <p>
                  My interests span artificial intelligence, machine learning, full-stack development, data analytics, UI/UX and graphic design. I like projects that solve a real problem, and I contribute to college communities through design, technical work and collaborative builds.
                </p>
                <p>I believe in learning by building, trying things past the assignment brief, and getting a little sharper each time.</p>
              </div>
              <div className="glass edu">
                <b>{profile.degree}</b>
                <span>
                  {profile.college} · {profile.period} · CGPA {profile.cgpa}
                </span>
                <span style={{ display: "block", marginTop: 6 }}>{profile.location}</span>
                <span style={{ display: "block", marginTop: 6 }}>Languages: {profile.languages.join(", ")}</span>
              </div>
              <div className="philosophy">
                {profile.philosophy.map((word) => (
                  <div className="glass" key={word}>
                    {word}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section reveal" id="skills" data-tone="skills">
          <p className="kicker">02 — Skills</p>
          <h2>What I can build and <em>explain.</em></h2>
          <p className="lede">Grouped by how I actually use them, not as a wall of logos.</p>
          <div className="card-grid">
            {skillGroups.map((group) => (
              <article className="glass skill" key={group.title}>
                <h3>{group.title}</h3>
                <div className="chips">
                  {group.items.map((item) => (
                    <span className="chip" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section reveal" id="projects" data-tone="projects">
          <p className="kicker">03 — Projects</p>
          <h2>{projects.length} builds, honestly <em>labelled.</em></h2>
          <p className="lede">
            Featured work is SmartTravel, Smart Ambulance and BusMate. Status badges say what is finished, still moving, or only a concept. Open a card for the full write-up.
          </p>
          <div className="filters" role="tablist" aria-label="Project categories">
            {filters.map((item) => (
              <button key={item} type="button" className={filter === item ? "on" : ""} aria-pressed={filter === item} onClick={() => setFilter(item)}>
                {item}
              </button>
            ))}
          </div>
          <div className="card-grid">
            {shown.map((project) => (
              <button
                key={project.title}
                type="button"
                className={`glass project${project.featured ? " featured" : ""}`}
                onMouseMove={tilt}
                onMouseLeave={(event) => {
                  event.currentTarget.style.transform = "";
                }}
                onClick={() => setOpen(project)}
              >
                <span className={badgeClass(project.status)}>{project.status}</span>
                <span className="cat">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <div className="chips">
                  {project.tech.slice(0, 4).map((tech) => (
                    <span className="chip" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="section reveal" id="experience" data-tone="experience">
          <p className="kicker">04 — Experience</p>
          <h2>Internships and hands-on <em>programmes.</em></h2>
          <p className="lede">Short, real programmes. Nothing here is padded into a full-time role.</p>
          <div className="timeline">
            {experience.map((item) => (
              <article className="glass" key={item.role}>
                <h3>{item.role}</h3>
                <small>
                  {item.org} · {item.meta}
                </small>
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                {item.href ? (
                  <p style={{ marginTop: 10 }}>
                    <a href={item.href} target="_blank" rel="noreferrer">
                      {item.hrefLabel}
                    </a>
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </section>

        <section className="section reveal" id="design" data-tone="design">
          <p className="kicker">05 — Design studio</p>
          <h2>Creative design and visual <em>communication.</em></h2>
          <p className="lede">
            Event posters, social creatives and branding studies made for IIC REC, Leo Club and personal practice. Tools: Canva and Figma. Click any poster for a full preview.
          </p>
          <div className="card-grid" style={{ marginBottom: 18 }}>
            <article className="glass plain">
              <h3>IIC REC 9.0</h3>
              <p>Core member of the graphic design team. Posters, event creatives and a consistent look across innovation programmes.</p>
            </article>
            <article className="glass plain">
              <h3>ARQ REC</h3>
              <p>Associate graphic designer for the AI & DS department, working with Mohammed Aathil, Yogeetha Anantharaman and Jennathul Rila J.</p>
            </article>
            <article className="glass plain">
              <h3>What I design</h3>
              <p>Event posters, Instagram posts and stories, technical events, innovation creatives, UI concepts and logo studies.</p>
            </article>
          </div>
          <div className="filters" aria-label="Design categories">
            {designKinds.map((item) => (
              <button key={item} type="button" className={kind === item ? "on" : ""} aria-pressed={kind === item} onClick={() => setKind(item)}>
                {item}
              </button>
            ))}
          </div>
          <div className="masonry">
            {posters.map((item) => (
              <button key={item.src} type="button" className="glass shot" onClick={() => setShot(item)}>
                <img src={item.src} alt={item.title} loading="lazy" decoding="async" />
                <span className="cap">
                  <strong>{item.title}</strong>
                  <span>{item.kind}</span>
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="section reveal" id="presentations" data-tone="presentations">
          <p className="kicker">06 — Presentations</p>
          <h2>Presentations & Creative <em>Contributions</em></h2>
          <p className="lede">
            A session Hari presented at Rajalakshmi Engineering College. The photograph keeps its original frame.
          </p>
          <button
            type="button"
            className="glass talk-card float-card"
            onMouseMove={tilt}
            onMouseLeave={(event) => {
              event.currentTarget.style.transform = "";
            }}
            onClick={() => setShot(presentation)}
          >
            <img
              src={presentation.src}
              alt={presentation.caption}
              width={presentation.width}
              height={presentation.height}
              loading="lazy"
              decoding="async"
            />
            <span className="cap">
              <strong>{presentation.title}</strong>
              <span>{presentation.caption}</span>
            </span>
          </button>
        </section>

        <section className="section reveal" id="communities" data-tone="communities">
          <p className="kicker">07 — Communities</p>
          <h2>Communities & Professional <em>Engagement</em></h2>
          <p className="lede">
            IIC, IEEE Computer Society, ARQ REC, Team DADA and MIC & AICTE. Wins are labelled as wins. Everything else is participation.
          </p>
          <div className="engagement-grid">
            {engagements.map((item) => (
              <button
                key={item.src}
                type="button"
                className="glass engagement float-card"
                onMouseMove={tilt}
                onMouseLeave={(event) => {
                  event.currentTarget.style.transform = "";
                }}
                onClick={() => setShot(item)}
              >
                <img src={item.src} alt={item.caption} width={item.width} height={item.height} loading="lazy" decoding="async" />
                <span className="cap">
                  <strong>{item.title}</strong>
                  <span>{item.role}</span>
                </span>
              </button>
            ))}
          </div>
          <div className="card-grid" style={{ marginTop: 18 }}>
            {communities.map((item) => (
              <article
                className="glass plain"
                key={item.title}
                onMouseMove={tilt}
                onMouseLeave={(event) => {
                  event.currentTarget.style.transform = "";
                }}
              >
                <h3>{item.title}</h3>
                <p className="role">{item.role}</p>
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <h3 className="subhead">Hackathons and expos</h3>
          <div className="card-grid">
            {hackathons.map((item) => (
              <article className="glass plain" key={item.name}>
                <span className={item.result === "Winner" ? "badge done" : "badge"}>{item.result}</span>
                <h3 style={{ marginTop: 10 }}>{item.name}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
          <h3 className="subhead">Soft skills</h3>
          <div className="chips">
            {softSkills.map((item) => (
              <span className="chip" key={item}>
                {item}
              </span>
            ))}
          </div>
        </section>

        <section className="section reveal" id="certs" data-tone="certs">
          <p className="kicker">08 — Certifications</p>
          <h2>Courses and workshops from the <em>resume.</em></h2>
          <p className="lede">MongoDB University, an n8n agentic AI workshop, UI/UX, generative AI and TOEIC preparation.</p>
          <div className="card-grid">
            {certifications.map((item) => (
              <article className="glass plain" key={item.name}>
                <h3>{item.name}</h3>
                <p>{item.issuer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section reveal" id="contact" data-tone="contact">
          <p className="kicker">09 — Contact</p>
          <h2>Let’s create the future <em>together.</em></h2>
          <p className="lede">Open to software, AI/ML, generative AI, full-stack, backend and data science internships. I usually reply within 24 business hours.</p>
          <div className="contact-grid">
            <aside className="glass contact-card">
              <h3>Contact details</h3>
              <p>
                <b>Location</b>
                {profile.location}
              </p>
              <p>
                <b>Phone</b>
                <a href={`tel:+91${profile.phone}`}>+91 {profile.phoneDisplay}</a>
              </p>
              <p>
                <b>Email</b>
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {profile.email}
                </a>
              </p>
              <div className="resume-actions">
                <a className="btn primary" href={profile.resumePdf} download>
                  <Download size={16} /> Download resume
                </a>
                <a className="btn" href={profile.resumePdf} target="_blank" rel="noreferrer">
                  View resume
                </a>
              </div>
              <div className="social-row">
                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <Linkedin size={18} />
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <Github size={18} />
                </a>
                <a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
                  <InstagramIcon />
                </a>
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Email"
                >
                  <Mail size={18} />
                </a>
              </div>
            </aside>
            <form className="glass" onSubmit={onSubmit} noValidate>
              <h3 className="wide">Send a message</h3>
              <div className="fields">
                <input name="name" placeholder="Your name" aria-label="Your name" required autoComplete="name" />
                <input name="email" type="email" placeholder="Your email" aria-label="Your email" required autoComplete="email" />
                <input name="subject" placeholder="Subject" aria-label="Subject" required />
                <input name="mobile" placeholder="Mobile number" aria-label="Mobile number" inputMode="tel" autoComplete="tel" />
                <textarea className="wide" name="message" rows={5} placeholder="Message" aria-label="Message" required />
                <label className="hp">
                  Company
                  <input name="company" tabIndex={-1} autoComplete="off" />
                </label>
                <div className="wide" style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                  <button className="btn send" type="submit" disabled={sending}>
                    {sending ? "Sending…" : "Send message"}
                  </button>
                  <p className={`form-note ${formNote.kind}`} role="status">
                    {formNote.text}
                  </p>
                </div>
              </div>
            </form>
          </div>
        </section>

        <footer className="site">
          <div className="glass foot-links">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={profile.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Email
            </a>  
            <a href={`tel:+91${profile.phone}`}>+91 {profile.phoneDisplay}</a>
            <a href={profile.resumePdf} download>
              Resume
            </a>
            <a href="#home">Back to top</a>
          </div>
          <p>© 2026 Hari Vignesh L. Learn. Build. Create. Innovate.</p>
        </footer>
      </div>

      <dialog
        ref={projectRef}
        className="modal-dialog"
        data-lenis-prevent
        onClose={() => setOpen(null)}
        onClick={(event) => {
          if (event.target === projectRef.current) setOpen(null);
        }}
      >
        {open ? (
          <div className="modal">
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
              <span className={badgeClass(open.status)}>{open.status}</span>
              <button className="icon-btn" type="button" aria-label="Close project" onClick={() => setOpen(null)}>
                <X size={18} />
              </button>
            </div>
            <p className="cat">{open.category}</p>
            <h3>{open.title}</h3>
            <p>{open.summary}</p>
            <p style={{ marginTop: 8 }}>{open.objective}</p>
            {open.team ? <p style={{ marginTop: 8 }}>{open.team}</p> : null}
            {open.note ? <p style={{ marginTop: 8 }}>{open.note}</p> : null}
            <div className="chips" style={{ margin: "14px 0" }}>
              {open.tech.map((tech) => (
                <span className="chip" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
            <ul>
              {open.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <div className="modal-actions">
              <a className="btn primary" href={open.github} target="_blank" rel="noreferrer">
                <Github size={16} /> GitHub <ArrowUpRight size={14} />
              </a>
              {open.live ? (
                <a className="btn" href={open.live} target="_blank" rel="noreferrer">
                  Live demo <ArrowUpRight size={14} />
                </a>
              ) : null}
            </div>
          </div>
        ) : null}
      </dialog>

      <dialog
        ref={shotRef}
        className="lightbox"
        data-lenis-prevent
        onClose={() => setShot(null)}
        onClick={(event) => {
          if (event.target === shotRef.current) setShot(null);
        }}
      >
        {shot ? (
          <figure style={{ margin: 0 }}>
            <img src={shot.src} alt={shot.title} />
            <figcaption>
              <strong>{shot.title}</strong>
              <p>{shot.caption}</p>
              <button className="btn" type="button" onClick={() => setShot(null)} style={{ marginTop: 8 }}>
                Close
              </button>
            </figcaption>
          </figure>
        ) : null}
      </dialog>
      <Assistant />
    </>
  );
}
