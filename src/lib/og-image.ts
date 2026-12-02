/**
 * OG Image Generator Utility
 * 
 * This utility helps generate dynamic Open Graph images for social sharing.
 * Can be used with Lovable AI image generation or canvas-based generation.
 */

export interface OGImageConfig {
  title: string;
  subtitle?: string;
  category?: string;
  backgroundColor?: string;
  accentColor?: string;
}

/**
 * Generate OG image prompt for AI generation
 */
export const generateOGImagePrompt = (config: OGImageConfig): string => {
  const {
    title,
    subtitle = "Nextup Resources",
    category,
    backgroundColor = "#0080FF",
    accentColor = "#FFFFFF",
  } = config;

  return `A professional social media OG image (1200x630) for "${title}". ${
    category ? `Category: ${category}.` : ""
  } Tagline: "${subtitle}". Modern gradient design with primary color ${backgroundColor}, accent ${accentColor}. Clean typography, geometric shapes, premium SaaS style. Include subtle education/learning iconography. Ultra high resolution, 16:9 aspect ratio.`;
};

/**
 * Generate page-specific OG meta tags
 */
export const generateOGMetaTags = (config: {
  title: string;
  description: string;
  image?: string;
  url: string;
}): Record<string, string> => {
  const baseUrl = "https://nextup-resource.vercel.app";
  const defaultImage = `${baseUrl}/og-image.png`;

  return {
    "og:title": config.title,
    "og:description": config.description,
    "og:image": config.image || defaultImage,
    "og:url": `${baseUrl}${config.url}`,
    "og:type": "website",
    "og:site_name": "Nextup Resources",
    "twitter:card": "summary_large_image",
    "twitter:title": config.title,
    "twitter:description": config.description,
    "twitter:image": config.image || defaultImage,
  };
};

/**
 * Update page meta tags dynamically
 */
export const updatePageMeta = (config: {
  title: string;
  description: string;
  image?: string;
  url: string;
  noindex?: boolean;
}): void => {
  // Update title
  document.title = config.title;

  // Update robots directive — pages like /admin should never be indexed
  let robots = document.querySelector('meta[name="robots"]') as HTMLMetaElement;
  if (!robots) {
    robots = document.createElement("meta");
    robots.setAttribute("name", "robots");
    document.head.appendChild(robots);
  }
  robots.setAttribute("content", config.noindex ? "noindex, nofollow" : "index, follow");

  // Update meta tags
  const metaTags = generateOGMetaTags(config);

  Object.entries(metaTags).forEach(([name, content]) => {
    let meta = document.querySelector(`meta[property="${name}"]`) ||
               document.querySelector(`meta[name="${name}"]`);

    if (!meta) {
      meta = document.createElement("meta");
      if (name.startsWith("og:")) {
        meta.setAttribute("property", name);
      } else {
        meta.setAttribute("name", name);
      }
      document.head.appendChild(meta);
    }

    meta.setAttribute("content", content);
  });

  // Update description
  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) {
    descMeta.setAttribute("content", config.description);
  }

  // Update canonical URL
  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.appendChild(canonical);
  }
  canonical.href = `https://nextup-resource.vercel.app${config.url}`;
};

/**
 * Page-specific SEO configurations
 */
export const pageSEOConfigs = {
  home: {
    title: "Nextup Resources — Premium Courses & Free Learning",
    description: "50+ premium courses, free ebooks, apps, AI tools and resources. Learn AI, web dev, trading, design and more — all in one place.",
    url: "/",
  },
  courses: {
    title: "Courses — Nextup Resources",
    description: "Browse premium courses on AI, web dev, trading, cybersecurity, design and more — curated for learners at every level.",
    url: "/courses",
  },
  resources: {
    title: "Free Resources — Nextup Resources",
    description: "Download free LUTs, fonts, sound effects, templates and premium assets for creators, designers and learners.",
    url: "/resources",
  },
  ebooks: {
    title: "Ebooks — Nextup Resources",
    description: "Educational ebooks on video editing, AI, business and professional development — curated and free to read.",
    url: "/ebooks",
  },
  apps: {
    title: "Apps — Nextup Resources",
    description: "Curated Android apps, dev tools, media players and utilities — safe picks for power users.",
    url: "/apps",
  },
  ai: {
    title: "Best AI Tools Directory: Writing, Coding, Design & Video",
    description: "Discover the best AI tools for writing, coding, design, video and productivity, organized by category and searchable in one free directory.",
    url: "/ai",
  },
  fossApps: {
    title: "Best FOSS Android Apps: Free & Open-Source Picks",
    description: "Hand-picked free and open-source Android apps with live GitHub release info, versions and download links straight from the developers.",
    url: "/foss-apps",
  },
  shizukuApps: {
    title: "Best Shizuku Apps for Android (No Root Needed)",
    description: "Powerful Android apps that use Shizuku for advanced system permissions without root: app freezers, tweakers, installers and more.",
    url: "/shizuku-apps",
  },
  morphe: {
    title: "Morphe — Patched Android Builds",
    description: "Latest Morphe and ReVanced patched Android builds, cached and served fresh every 12 hours.",
    url: "/morphe",
  },
  materialYou: {
    title: "1000+ Material You Android Apps, by Category",
    description: "Browse 1000+ Android apps that use Material You and dynamic colour, searchable and organized by category.",
    url: "/material-you",
  },
  telegramTweaks: {
    title: "Telegram Tweaks — Secret Bots & Tools",
    description: "Curated Telegram bots for downloads, AI, music, files and more — categorized and searchable.",
    url: "/telegram-tweaks",
  },
  developerRoadmap: {
    title: "Developer Roadmaps: Web, Mobile, AI & DevOps",
    description: "Community-curated developer roadmaps for web, mobile, AI and DevOps career paths, with the skills to learn at each step.",
    url: "/developer-roadmap",
  },
  specialCourses: {
    title: "Placement Material — Nextup Resources",
    description: "Placement prep material, interview guides and specialized courses for job seekers.",
    url: "/special-courses",
  },
  gurMannFitnessBooks: {
    title: "Guru Mann Fitness Books — Nextup Resources",
    description: "Free Guru Mann fitness ebooks on nutrition, muscle building, fat loss and health.",
    url: "/guru-mann-fitness",
  },
  favorites: {
    title: "My Favorites — Nextup Resources",
    description: "Your saved courses, resources and apps — quick access to your favorite learning materials.",
    url: "/favorites",
  },
  contact: {
    title: "Contact — Nextup Resources",
    description: "Get in touch about courses, resources or collaboration opportunities.",
    url: "/contact",
  },
  faq: {
    title: "FAQ — Nextup Resources",
    description: "Frequently asked questions about accessing courses, downloads and using Nextup Resources.",
    url: "/faq",
  },
  install: {
    title: "Install App — Nextup Resources",
    description: "Install Nextup Resources as a PWA or download the APK for quick offline access.",
    url: "/install",
  },
  tvApps: {
    title: "TV Apps — Nextup Resources",
    description: "Curated Android TV apps for streaming, media playback and big-screen utilities.",
    url: "/tv-apps",
  },
  os: {
    title: "Custom Android ROMs & OS Builds List",
    description: "Custom Android OS builds and ROMs such as privacy-focused and AOSP-based systems, organized with links to official sources.",
    url: "/os",
  },
  apiHub: {
    title: "Free Public APIs Directory, by Category",
    description: "Browse hundreds of free public APIs by category, with auth, HTTPS and CORS details, sourced live from the public-apis list.",
    url: "/api-hub",
  },
  games: {
    title: "Best Open-Source Games to Play & Contribute To",
    description: "Hand-picked open-source games you can play, study or contribute to, with links to their source code and official sites.",
    url: "/games",
  },
  iot: {
    title: "Awesome IoT: Open-Source IoT Projects & Tools",
    description: "Curated open-source IoT projects, platforms, tools and hardware resources for makers and developers.",
    url: "/iot",
  },
  androidRe: {
    title: "Android Reverse Engineering Tools & Guides",
    description: "Tools, guides and resources for Android reverse engineering and security research: decompilers, debuggers, hooking and analysis.",
    url: "/android-re",
  },
  designMd: {
    title: "Design Systems & Design Resources (DESIGN.md)",
    description: "Curated design systems, guidelines and references from real products, collected in one place for designers and developers.",
    url: "/design-md",
  },
  admin: {
    title: "Admin — Nextup Resources",
    description: "Content management panel.",
    url: "/admin",
    noindex: true,
  },
  settings: {
    title: "Settings — Nextup Resources",
    description: "Manage your Nextup Resources preferences.",
    url: "/settings",
    noindex: true,
  },
  notFound: {
    title: "Page Not Found — Nextup Resources",
    description: "The page you're looking for doesn't exist.",
    url: "/404",
    noindex: true,
  },
};

/**
 * Maps every static route to its SEO config key.
 * Read by the centralized SEOManager so no page can forget to set its
 * own canonical/meta tags — this runs once, at the router level, on
 * every navigation.
 */
export const routeSEOMap: Record<string, keyof typeof pageSEOConfigs> = {
  "/": "home",
  "/courses": "courses",
  "/resources": "resources",
  "/ebooks": "ebooks",
  "/apps": "apps",
  "/ai": "ai",
  "/foss-apps": "fossApps",
  "/shizuku-apps": "shizukuApps",
  "/morphe": "morphe",
  "/material-you": "materialYou",
  "/telegram-tweaks": "telegramTweaks",
  "/developer-roadmap": "developerRoadmap",
  "/special-courses": "specialCourses",
  "/guru-mann-fitness": "gurMannFitnessBooks",
  "/favorites": "favorites",
  "/contact": "contact",
  "/faq": "faq",
  "/install": "install",
  "/tv-apps": "tvApps",
  "/os": "os",
  "/api-hub": "apiHub",
  "/games": "games",
  "/iot": "iot",
  "/android-re": "androidRe",
  "/design-md": "designMd",
  "/settings": "settings",
  "/admin": "admin",
};
