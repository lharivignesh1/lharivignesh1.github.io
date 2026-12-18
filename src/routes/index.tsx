import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/data/portfolio";
import { Portfolio } from "@/components/portfolio/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: seo.canonical }],
  }),
  component: Home,
});

function Home() {
  return <Portfolio />;
}
