import { Check, ChevronDown, Copy, Mail, Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/portfolio";

interface EmailLinkProps {
  className?: string;
  label?: string;
  showMenu?: boolean;
}

export function EmailLink({ className = "", label = profile.email, showMenu = true }: EmailLinkProps) {
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent("Hello Hari")}`;
  const outlookUrl = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(profile.email)}&subject=${encodeURIComponent("Hello Hari")}`;
  const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent("Hello Hari")}`;

  useEffect(() => {
    if (!menuOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [menuOpen]);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  const handlePrimaryClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    void copyAddress();
    const isMobile =
      typeof window !== "undefined" &&
      (window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768);
    if (isMobile) {
      // Allow native mailto: on mobile
      return;
    }
    e.preventDefault();
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div ref={wrapRef} className={`relative inline-flex items-center gap-1.5 ${className}`}>
      <a
        href={mailtoUrl}
        onClick={handlePrimaryClick}
        className="inline-flex items-center gap-2 hover:text-[#ff4d4d] transition-colors break-all"
      >
        <Mail className="w-4 h-4 text-[#ff1a1a] shrink-0" />
        <span>{label}</span>
      </a>

      {showMenu && (
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-label="Email options"
          className="w-7 h-7 rounded-full border border-white/15 bg-white/5 hover:border-[#ff1a1a] flex items-center justify-center text-white/70 hover:text-white shrink-0"
        >
          <ChevronDown className="w-3.5 h-3.5" />
        </button>
      )}

      {copied && (
        <span
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[110] inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#e10600] text-white text-xs font-bold tracking-wider uppercase shadow-[0_10px_30px_rgba(225,6,0,0.6)]"
        >
          <Check className="w-3.5 h-3.5" /> Email copied
        </span>
      )}

      {menuOpen && (
        <div className="absolute left-0 top-full mt-2 z-50 w-52 cinema-glass rounded-xl p-1.5 border border-white/15 shadow-2xl text-xs">
          <a
            href={gmailUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-white/85 hover:bg-[#e10600]/20 hover:text-white"
          >
            Open Gmail
          </a>
          <a
            href={mailtoUrl}
            onClick={() => setMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-white/85 hover:bg-[#e10600]/20 hover:text-white"
          >
            Open default mail app
          </a>
          <a
            href={outlookUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-white/85 hover:bg-[#e10600]/20 hover:text-white"
          >
            Open Outlook web
          </a>
          <button
            type="button"
            onClick={() => {
              void copyAddress();
              setMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2 rounded-lg text-white/85 hover:bg-[#e10600]/20 hover:text-white flex items-center gap-2"
          >
            <Copy className="w-3.5 h-3.5 text-[#ff1a1a]" /> Copy address
          </button>
        </div>
      )}
    </div>
  );
}

export function PhoneLink({ className = "" }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  const handleClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    const isMobile =
      typeof window !== "undefined" &&
      (window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768);
    if (isMobile) return;

    e.preventDefault();
    try {
      await navigator.clipboard.writeText(profile.phone);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore
    }
  };

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <a
        href={`tel:${profile.phone}`}
        onClick={handleClick}
        className="inline-flex items-center gap-2 hover:text-[#ff4d4d] transition-colors"
      >
        <Phone className="w-4 h-4 text-[#ff1a1a] shrink-0" />
        <span>{profile.phone}</span>
      </a>
      {copied && (
        <span
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[110] inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#e10600] text-white text-xs font-bold tracking-wider uppercase shadow-[0_10px_30px_rgba(225,6,0,0.6)]"
        >
          <Check className="w-3.5 h-3.5" /> Phone copied
        </span>
      )}
    </span>
  );
}
