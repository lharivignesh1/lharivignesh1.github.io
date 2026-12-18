import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { profile, seo, skillCategories } from "@/data/portfolio";
import appCss from "../styles.css?url";

const knowsAbout = skillCategories.flatMap((cat) => [...cat.items]);

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://www.lharivignesh1.cv/#person",
      name: profile.name,
      url: "https://www.lharivignesh1.cv/",
      image: "https://www.lharivignesh1.cv/portrait/hari-vignesh-l-ai-developer.jpg",
      jobTitle: "AI Developer, Full-Stack Developer & Graphic Designer",
      description: seo.description,
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: profile.college,
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: profile.college,
      },
      sameAs: [profile.linkedin, profile.github],
      knowsAbout,
    },
    {
      "@type": "WebSite",
      "@id": "https://www.lharivignesh1.cv/#website",
      url: "https://www.lharivignesh1.cv/",
      name: seo.title,
      description: seo.description,
      publisher: { "@id": "https://www.lharivignesh1.cv/#person" },
    },
    {
      "@type": "ProfilePage",
      "@id": "https://www.lharivignesh1.cv/#profilepage",
      url: "https://www.lharivignesh1.cv/",
      name: seo.title,
      mainEntity: { "@id": "https://www.lharivignesh1.cv/#person" },
      isPartOf: { "@id": "https://www.lharivignesh1.cv/#website" },
    },
  ],
};

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: seo.title },
      { name: "description", content: seo.description },
      { name: "author", content: profile.name },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { name: "theme-color", content: "#050505" },
      { name: "google-site-verification", content: seo.googleSiteVerification },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Hari Vignesh L. — AI Developer, Full-Stack Developer & Graphic Designer",
      },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Anton&family=JetBrains+Mono:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: () => (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <noscript>
          <style>{`.reveal-item,[data-reveal]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important;}`}</style>
        </noscript>
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
