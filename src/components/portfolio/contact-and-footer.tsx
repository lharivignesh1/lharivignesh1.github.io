import { ArrowUp, CheckCircle2, Github, Linkedin, MapPin, RefreshCw, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { profile } from "@/data/portfolio";
import { EmailLink, PhoneLink } from "./email-link";
import { SectionHeading } from "./section-heading";

interface FormState {
  name: string;
  email: string;
  subject: string;
  mobile: string;
  message: string;
  company: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  subject: "",
  mobile: "",
  message: "",
  company: "",
};

function RedWhiteConfetti() {
  const pieces = Array.from({ length: 18 }, (_, i) => i);
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[110] overflow-hidden">
      {pieces.map((i) => (
        <span
          key={i}
          className={`absolute top-1/2 left-1/2 w-2.5 h-2.5 rounded-sm animate-ping ${
            i % 2 === 0 ? "bg-[#ff1a1a]" : "bg-white"
          }`}
          style={{
            transform: `translate(${Math.cos(i * 0.35) * (90 + (i % 4) * 45)}px, ${
              Math.sin(i * 0.35) * (90 + (i % 3) * 45)
            }px)`,
            animationDuration: `${650 + (i % 5) * 140}ms`,
            animationIterationCount: 1,
          }}
        />
      ))}
    </div>
  );
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error" | "handoff">("idle");
  const [feedback, setFeedback] = useState("");
  const [showConfetti, setShowConfetti] = useState(false);

  const buildComposedUrls = () => {
    const subjectLine = `[Portfolio] ${form.subject.trim() || "Inquiry"} - ${form.name.trim() || "Visitor"}`;
    const bodyText = [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      form.mobile.trim() ? `Mobile: ${form.mobile.trim()}` : null,
      "",
      form.message.trim(),
    ]
      .filter(Boolean)
      .join("\n");

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(bodyText)}`;
    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(bodyText)}`;
    return { gmailUrl, mailtoUrl, bodyText };
  };

  const validate = (): string | null => {
    if (form.name.trim().length < 2 || form.name.trim().length > 80) {
      return "Please enter your name (2–80 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      return "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3 || form.subject.trim().length > 120) {
      return "Please enter a subject (3–120 characters).";
    }
    if (form.mobile.trim() && (form.mobile.trim().length < 8 || form.mobile.trim().length > 18)) {
      return "Mobile number should be 8–18 characters if provided.";
    }
    if (form.message.trim().length < 10 || form.message.trim().length > 3000) {
      return "Please enter a message (10–3000 characters).";
    }
    return null;
  };

  const submitForm = async (e?: FormEvent) => {
    e?.preventDefault();
    const err = validate();
    if (err) {
      setStatus("error");
      setFeedback(err);
      return;
    }

    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        code?: string;
        error?: string;
        message?: string;
      };

      if (!res.ok || !data.ok) {
        if (
          data.code === "not_configured" ||
          res.status === 503 ||
          res.status === 404 ||
          res.status === 405
        ) {
          const { gmailUrl, mailtoUrl } = buildComposedUrls();
          const isMobile =
            window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768;
          if (isMobile) {
            window.location.href = mailtoUrl;
          } else {
            window.open(gmailUrl, "_blank", "noopener,noreferrer");
          }
          setStatus("handoff");
          setFeedback(
            "Opened your pre-filled email composer so you can send directly to Hari. (Set RESEND_API_KEY or GMAIL_USER + GMAIL_APP_PASSWORD on the server for silent 1-click delivery.)",
          );
          return;
        }
        setStatus("error");
        setFeedback(
          data.error ||
            "Could not deliver your message automatically right now. You can retry or email me directly.",
        );
        return;
      }

      setStatus("sent");
      setFeedback(data.message || "Message sent! Hari will reply within 24 business hours.");
      setForm(INITIAL_FORM);
      setShowConfetti(true);
      window.setTimeout(() => setShowConfetti(false), 1600);
    } catch {
      setStatus("error");
      setFeedback("Network error while sending. Please retry or email me directly.");
    }
  };

  return (
    <section id="contact" className="cinema-section py-20 sm:py-28 px-4 sm:px-8 border-t border-white/5">
      {showConfetti && <RedWhiteConfetti />}

      <div className="max-w-7xl mx-auto">
        <SectionHeading
          kicker="09 // Let's Build Together"
          title="CONTACT"
          subtitle={profile.contactIntro}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Row-style links */}
          <div className="lg:col-span-5 divide-y divide-white/10 border-y border-white/10">
            <div className="py-5 flex flex-col gap-1">
              <span className="font-mono-hud text-[10px] tracking-[0.22em] uppercase text-white/45">
                Email
              </span>
              <EmailLink className="text-base font-semibold text-white" />
            </div>

            <div className="py-5 flex flex-col gap-1">
              <span className="font-mono-hud text-[10px] tracking-[0.22em] uppercase text-white/45">
                Phone
              </span>
              <PhoneLink className="text-base font-semibold text-white" />
            </div>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="py-5 flex items-center justify-between group hover:text-[#ff4d4d] transition-colors"
            >
              <div>
                <span className="block font-mono-hud text-[10px] tracking-[0.22em] uppercase text-white/45">
                  LinkedIn
                </span>
                <span className="text-base font-semibold text-white group-hover:text-[#ff4d4d]">
                  linkedin.com/in/lharivignesh1
                </span>
              </div>
              <Linkedin className="w-5 h-5 text-[#ff1a1a]" />
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="py-5 flex items-center justify-between group hover:text-[#ff4d4d] transition-colors"
            >
              <div>
                <span className="block font-mono-hud text-[10px] tracking-[0.22em] uppercase text-white/45">
                  GitHub
                </span>
                <span className="text-base font-semibold text-white group-hover:text-[#ff4d4d]">
                  github.com/lharivignesh1
                </span>
              </div>
              <Github className="w-5 h-5 text-[#ff1a1a]" />
            </a>

            <div className="py-5 flex items-start justify-between gap-3">
              <div>
                <span className="block font-mono-hud text-[10px] tracking-[0.22em] uppercase text-white/45">
                  Location
                </span>
                <span className="text-sm font-medium text-white/85">{profile.location}</span>
              </div>
              <MapPin className="w-5 h-5 text-[#ff1a1a] shrink-0 mt-1" />
            </div>
          </div>

          {/* Right: Glass contact form */}
          <form
            onSubmit={submitForm}
            noValidate
            className="lg:col-span-7 cinema-glass-red rounded-3xl p-6 sm:p-8 space-y-4"
          >
            {/* Honeypot field */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-company">Company</label>
              <input
                id="contact-company"
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono-hud text-[10px] tracking-[0.2em] uppercase text-white/65 mb-1.5"
                >
                  Name *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full rounded-xl bg-black/55 border border-white/15 focus:border-[#ff1a1a] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition-colors"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono-hud text-[10px] tracking-[0.2em] uppercase text-white/65 mb-1.5"
                >
                  Email *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full rounded-xl bg-black/55 border border-white/15 focus:border-[#ff1a1a] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono-hud text-[10px] tracking-[0.2em] uppercase text-white/65 mb-1.5"
                >
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Internship, project, or collaboration"
                  className="w-full rounded-xl bg-black/55 border border-white/15 focus:border-[#ff1a1a] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition-colors"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-mobile"
                  className="block font-mono-hud text-[10px] tracking-[0.2em] uppercase text-white/65 mb-1.5"
                >
                  Mobile Number (Optional)
                </label>
                <input
                  id="contact-mobile"
                  name="mobile"
                  type="tel"
                  value={form.mobile}
                  onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                  placeholder="+91 ..."
                  className="w-full rounded-xl bg-black/55 border border-white/15 focus:border-[#ff1a1a] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono-hud text-[10px] tracking-[0.2em] uppercase text-white/65 mb-1.5"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project, role, or idea..."
                className="w-full rounded-xl bg-black/55 border border-white/15 focus:border-[#ff1a1a] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition-colors resize-y"
              />
            </div>

            {/* Inline status / aria-live */}
            <div aria-live="polite" className="min-h-[24px]">
              {status === "handoff" && (
                <div className="rounded-xl border border-[#ff1a1a]/45 bg-[#e10600]/12 p-3.5 text-xs text-white space-y-2.5">
                  <p>{feedback}</p>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={buildComposedUrls().gmailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 rounded-full bg-[#e10600] hover:bg-[#ff1a1a] text-white font-bold uppercase tracking-wider"
                    >
                      Open Gmail to Send
                    </a>
                    <a
                      href={buildComposedUrls().mailtoUrl}
                      className="px-3.5 py-1.5 rounded-full border border-white/20 bg-white/5 hover:border-[#ff1a1a] text-white font-semibold uppercase tracking-wider"
                    >
                      Open Mail App
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        void navigator.clipboard?.writeText(buildComposedUrls().bodyText);
                      }}
                      className="px-3.5 py-1.5 rounded-full border border-white/20 bg-white/5 hover:border-[#ff1a1a] text-white font-semibold uppercase tracking-wider"
                    >
                      Copy Message
                    </button>
                  </div>
                </div>
              )}
              {status === "error" && (
                <div className="rounded-xl border border-[#ff1a1a]/50 bg-[#e10600]/15 p-3 text-xs text-white flex flex-wrap items-center justify-between gap-3">
                  <span>{feedback}</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void submitForm()}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#e10600] text-white font-bold uppercase tracking-wider"
                    >
                      <RefreshCw className="w-3 h-3" /> Retry
                    </button>
                    <a
                      href={buildComposedUrls().gmailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline text-white/90 hover:text-white"
                    >
                      Email me directly
                    </a>
                  </div>
                </div>
              )}
              {status === "sent" && (
                <div className="rounded-xl border border-emerald-400/40 bg-emerald-500/10 p-3 text-xs text-emerald-200 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{feedback}</span>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#e10600] hover:bg-[#ff1a1a] disabled:opacity-60 text-white text-xs font-extrabold tracking-[0.2em] uppercase shadow-[0_0_28px_rgba(225,6,0,0.45)] transition-all min-h-[48px]"
            >
              <span>{status === "sending" ? "Sending..." : "Send Message"}</span>
              <Send
                className={`w-4 h-4 transition-transform duration-300 ${
                  status === "sending"
                    ? "translate-x-2 -translate-y-2 opacity-60"
                    : "group-hover:translate-x-1 group-hover:-translate-y-1"
                }`}
              />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/10 pt-14 pb-[calc(32px+env(safe-area-inset-bottom,0px))] px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 pb-10 border-b border-white/10">
          <div>
            <p className="font-mono-hud text-[11px] tracking-[0.26em] uppercase text-[#ff4d4d] mb-2">
              {profile.philosophy}
            </p>
            <p className="font-display text-5xl sm:text-7xl lg:text-8xl tracking-tight uppercase text-white leading-none">
              HARI VIGNESH L<span className="text-[#ff1a1a]">.</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:border-[#ff1a1a] text-xs font-bold tracking-widest uppercase text-white min-h-[40px] inline-flex items-center"
            >
              LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:border-[#ff1a1a] text-xs font-bold tracking-widest uppercase text-white min-h-[40px] inline-flex items-center"
            >
              GitHub
            </a>
            <a
              href="/resume"
              className="px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:border-[#ff1a1a] text-xs font-bold tracking-widest uppercase text-white min-h-[40px] inline-flex items-center"
            >
              Resume
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="w-11 h-11 rounded-full bg-[#e10600] hover:bg-[#ff1a1a] text-white flex items-center justify-center shadow-[0_0_20px_rgba(225,6,0,0.45)]"
            >
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <p>© {new Date().getFullYear()} {profile.name} All rights reserved.</p>
          <p>
            {profile.degree} · {profile.college}
          </p>
        </div>
      </div>
    </footer>
  );
}
