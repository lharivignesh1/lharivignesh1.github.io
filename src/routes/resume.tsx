import { createFileRoute, Link } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { profile } from "@/data/portfolio";

export const Route = createFileRoute("/resume")({
  component: Resume,
});

function Resume() {
  return (
    <main className="sheet resume-view">
      <div className="resume-bar">
        <Link to="/" className="btn">
          Back to portfolio
        </Link>
        <a className="btn primary" href={profile.resumePdf} download>
          <Download size={16} /> Download resume
        </a>
        <a className="btn" href={profile.resumePdf} target="_blank" rel="noreferrer">
          Open PDF
        </a>
      </div>
      <object className="resume-frame" data={profile.resumePdf} type="application/pdf" aria-label="Resume of Hari Vignesh L">
        <p>
          The PDF viewer could not open here.{" "}
          <a href={profile.resumePdf} target="_blank" rel="noreferrer">
            View the resume
          </a>{" "}
          or{" "}
          <a href={profile.resumePdf} download>
            download it
          </a>
          .
        </p>
      </object>
    </main>
  );
}
