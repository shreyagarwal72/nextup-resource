/**
 * Build-time SEO for the open-source/directory sections.
 *
 * The app is a client-rendered SPA, so crawlers that don't run JavaScript (most AI
 * crawlers, social previews, and Google's first pass) only ever saw the home page's
 * <head>. After the build, this writes dist/<route>/index.html for each route below
 * with that page's own title, description, canonical, Open Graph tags, JSON-LD and a
 * <noscript> summary. The React app still boots and takes over as usual; Vercel serves
 * these files before falling back to the SPA rewrite.
 */
import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import { pageSEOConfigs } from "./src/lib/og-image";

const SITE = "https://nextup-resource.vercel.app";

const ROUTES: { key: keyof typeof pageSEOConfigs; about: string }[] = [
  { key: "ai", about: "AI tools" },
  { key: "fossApps", about: "Free and open-source Android apps" },
  { key: "shizukuApps", about: "Shizuku Android apps" },
  { key: "materialYou", about: "Material You Android apps" },
  { key: "developerRoadmap", about: "Developer career roadmaps" },
  { key: "os", about: "Custom Android operating systems" },
  { key: "apiHub", about: "Free public APIs" },
  { key: "games", about: "Open-source games" },
  { key: "iot", about: "Open-source IoT projects" },
  { key: "androidRe", about: "Android reverse engineering" },
  { key: "designMd", about: "Design systems" },
];

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function setMeta(html: string, attr: "name" | "property", key: string, value: string) {
  const re = new RegExp(`(<meta ${attr}="${key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}" content=")[^"]*(")`);
  return re.test(html) ? html.replace(re, `$1${esc(value)}$2`) : html.replace("</head>", `  <meta ${attr}="${key}" content="${esc(value)}" />\n  </head>`);
}

export function seoPrerender(): Plugin {
  let outDir = "dist";
  return {
    name: "seo-prerender",
    apply: "build",
    configResolved(c) {
      outDir = path.resolve(c.root, c.build.outDir);
    },
    closeBundle() {
      const shellPath = path.join(outDir, "index.html");
      if (!fs.existsSync(shellPath)) return;
      const shell = fs.readFileSync(shellPath, "utf8");
      const nav = ROUTES.map((r) => `<li><a href="${pageSEOConfigs[r.key].url}">${esc(pageSEOConfigs[r.key].title)}</a></li>`).join("");
      for (const r of ROUTES) {
        const c = pageSEOConfigs[r.key];
        const url = SITE + c.url;
        let html = shell.replace(/<title>[^<]*<\/title>/, `<title>${esc(c.title)}</title>`);
        html = html.replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`);
        for (const [a, k, v] of [
          ["name", "title", c.title], ["name", "description", c.description],
          ["property", "og:url", url], ["property", "og:title", c.title], ["property", "og:description", c.description],
          ["name", "twitter:url", url], ["name", "twitter:title", c.title], ["name", "twitter:description", c.description],
        ] as const) html = setMeta(html, a, k, v);
        const ld = {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: c.title,
          description: c.description,
          url,
          about: r.about,
          isPartOf: { "@type": "WebSite", name: "Nextup Resources", url: `${SITE}/` },
          breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
              { "@type": "ListItem", position: 2, name: r.about, item: url },
            ],
          },
        };
        html = html.replace("</head>", `  <script type="application/ld+json">${JSON.stringify(ld)}</script>\n  </head>`);
        html = html.replace(
          '<div id="root"></div>',
          `<div id="root"></div>\n    <noscript><main><h1>${esc(c.title)}</h1><p>${esc(c.description)}</p><nav aria-label="Directories"><ul>${nav}</ul></nav></main></noscript>`,
        );
        const dir = path.join(outDir, c.url.replace(/^\//, ""));
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "index.html"), html);
      }
      console.log(`[seo-prerender] wrote ${ROUTES.length} static route pages`);
    },
  };
}
