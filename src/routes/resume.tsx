import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";
import { profile, seo } from "@/data/portfolio";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: seo.resumeTitle },
      { name: "description", content: seo.resumeDescription },
    ],
    links: [{ rel: "canonical", href: seo.resumeCanonical }],
  }),
  component: ResumePage,
});

function ResumePage() {
  return (
    <main className="min-h-dvh bg-[#050505] text-white flex flex-col px-4 py-6 sm:px-8">
      <header className="max-w-6xl w-full mx-auto flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/15 bg-white/5 hover:border-[#ff1a1a]/60 hover:bg-[#e10600]/15 text-xs font-semibold tracking-widest uppercase transition-colors min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Portfolio
          </Link>
          <div>
            <h1 className="font-display text-2xl sm:text-3xl tracking-tight uppercase">
              RESUME<span className="text-[#ff1a1a]">.</span>
            </h1>
            <p className="text-xs text-white/60 tracking-wider uppercase">
              {profile.name} — {profile.degree}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={profile.resumePdf}
            download="Hari-Vignesh-L-Resume.pdf"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#e10600] hover:bg-[#ff1a1a] text-white text-xs font-bold tracking-widest uppercase shadow-[0_0_24px_rgba(225,6,0,0.45)] transition-all min-h-[44px]"
          >
            <Download className="w-4 h-4" /> Download PDF
          </a>
          <a
            href={profile.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-white text-xs font-semibold tracking-widest uppercase transition-all min-h-[44px]"
          >
            <ExternalLink className="w-4 h-4" /> Open in Tab
          </a>
        </div>
      </header>

      <div className="max-w-6xl w-full mx-auto flex-1 mt-6 rounded-2xl border border-white/12 bg-[#0a0a0a] overflow-hidden shadow-[0_24px_80px_rgba(225,6,0,0.12)] min-h-[75dvh]">
        <object
          data={profile.resumePdf}
          type="application/pdf"
          className="w-full h-[78dvh]"
          aria-label="Resume PDF of Hari Vignesh L."
        >
          <div className="p-10 text-center space-y-4">
            <p className="text-white/75">
              Your browser cannot display the embedded PDF viewer directly.
            </p>
            <a
              href={profile.resumePdf}
              download="Hari-Vignesh-L-Resume.pdf"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#e10600] text-white text-xs font-bold tracking-widest uppercase"
            >
              <Download className="w-4 h-4" /> Download Hari-Vignesh-L.pdf
            </a>
          </div>
        </object>
      </div>
    </main>
  );
}
