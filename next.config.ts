import type { NextConfig } from "next";
import { ARTICLE_REDIRECTS } from "./lib/posts/article-redirects";
import { withPostHogConfig } from "@posthog/nextjs-config";

const publicCdnCacheControl =
  "public, s-maxage=300, stale-while-revalidate=3600";
// Match the homepage's revalidation interval in app/page.tsx so the CDN does
// not expire HTML that the Next.js cache will keep returning with the same age.
const homepageCdnCacheControl =
  "public, s-maxage=3600, stale-while-revalidate=3600";

const nextConfig: NextConfig = {
  // Canonical and hreflang links must be in the initial <head>, not streamed
  // into <body>. Use the same metadata delivery for every user agent because
  // Netlify's shared HTML cache does not vary by User-Agent.
  htmlLimitedBots: /.*/,
  // Production builds must not replace assets used by a running local preview.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev-turbo" : ".next",
  // Match the browser-only exclusions below when using the faster dev compiler.
  turbopack: {
    resolveAlias: {
      "core-js": { browser: "./lib/browser-empty.js" },
      "core-js-pure": { browser: "./lib/browser-empty.js" },
      jsdom: { browser: "./lib/browser-empty.js" },
      "isomorphic-dompurify": { browser: "./lib/browser-empty.js" },
    },
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  // The sitemap inventories page and layout files even on traced deployments.
  outputFileTracingIncludes: {
    "/sitemap.xml": ["./app/**/page.tsx", "./app/**/layout.tsx"],
  },
  trailingSlash: false, // Explicitly set to false to avoid redirect chains
  images: {
    domains: ["cdn.sanity.io", "rosterlab.com"],
    // AVIF first: the optimizer falls back to WebP, then JPEG, on
    // whatever the browser's Accept header allows.
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 7, // 7 days in seconds
    dangerouslyAllowSVG: true,
    contentDispositionType: "inline",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  compress: true,
  poweredByHeader: false,
  generateEtags: true,
  httpAgentOptions: {
    keepAlive: true,
  },
  experimental: {
    optimizeCss: true,
    optimizePackageImports: [
      "react-icons",
      "react-confetti",
      "@heroicons/react",
    ],
  },
  compiler: {
    // Remove unused JavaScript
    removeConsole: process.env.NODE_ENV === "production",
  },
  // Exclude polyfills for modern browsers
  webpack: (config, { isServer }) => {
    // Skip polyfills for modern JavaScript features
    if (!isServer) {
      config.resolve.alias = {
        ...config.resolve.alias,
        "core-js": false,
        "core-js-pure": false,
        // Exclude server-only packages from client bundle
        jsdom: false,
        "isomorphic-dompurify": false,
      };
    }
    return config;
  },
  async headers() {
    return [
      // Keep local and non-production deployments out of search indexes.
      // Production keeps each page's intended metadata indexing directives.
      ...(process.env.NODE_ENV === "development" ||
      ["deploy-preview", "branch-deploy"].includes(process.env.CONTEXT ?? "")
        ? [
            {
              source: "/:path*",
              headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
            },
          ]
        : []),
      // Security headers for all pages
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=()",
          },
        ],
      },
      // HTML documents: let the CDN serve them.
      //
      // Public pages can be shared across visitors. The per-visitor Statsig
      // bootstrap runs in the browser.
      //
      // Split browser vs CDN deliberately:
      //   Cache-Control            -> the browser revalidates every navigation,
      //                               so nobody sees stale HTML, and the absence
      //                               of `no-store` lets the page into the
      //                               back/forward cache (Next.js's default for
      //                               dynamic routes includes `no-store`, which
      //                               is what was disqualifying bfcache).
      //   Netlify-CDN-Cache-Control -> the edge + durable cache absorb the
      //                               traffic, which is what removes the ~740ms
      //                               of function TTFB from every navigation.
      //                               `stale-while-revalidate` means the refresh
      //                               after each 5-minute window happens in the
      //                               background rather than in a visitor's
      //                               request.
      //
      // Signup eligibility varies by visitor and must never be cached.
      {
        source: "/start-free",
        headers: [
          { key: "Cache-Control", value: "private, no-store" },
          { key: "Netlify-CDN-Cache-Control", value: "no-store" },
        ],
      },
      // Scoped away from /_next/* (immutable assets), /api/*, and the
      // authenticated/preview surfaces, which must never be shared-cached.
      {
        source:
          "/:path((?!_next/|api/|studio|draft|azure-ad|start-free(?:/|$)).*)",
        // Let Next and the Netlify adapter handle private Draft Mode responses.
        missing: [{ type: "cookie", key: "__prerender_bypass" }],
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, must-revalidate",
          },
          {
            key: "Netlify-CDN-Cache-Control",
            value: `${publicCdnCacheControl}, durable`,
          },
        ],
      },
      {
        source: "/",
        missing: [{ type: "cookie", key: "__prerender_bypass" }],
        headers: [
          {
            // For prerendered responses the Netlify adapter rebuilds its CDN
            // policy from this header, falling back to browser Cache-Control.
            key: "CDN-Cache-Control",
            value: homepageCdnCacheControl,
          },
          {
            key: "Netlify-CDN-Cache-Control",
            value: `${homepageCdnCacheControl}, durable`,
          },
        ],
      },
      {
        source: "/_next/image(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=86400", // 7 days cache, 1 day stale
          },
        ],
      },
      {
        source: "/images/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, stale-while-revalidate=86400", // 30 days cache, 1 day stale
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/industries/healthcare/general-medicine-rostering",
        destination:
          "/industries/healthcare/general-and-internal-medicine-rostering",
        permanent: true,
      },
      {
        source: "/us/industries/healthcare/general-medicine-scheduling",
        destination:
          "/us/industries/healthcare/general-and-internal-medicine-scheduling",
        permanent: true,
      },
      {
        source: "/good-shift-energy/index.html",
        destination: "/good-shift-energy",
        permanent: true,
      },
      {
        source: "/us/industries/healthcare/allied-health-rostering",
        destination: "/us/industries/healthcare/allied-health-scheduling",
        permanent: true,
      },
      // Only normalize numbered variants of logos that actually exist.
      {
        source:
          "/images/logos/new-logos/:logo(central_island|ver_services_hawkes_bay|peticare|hospice_west_auckland|legalaid|singhealth|st_george|syd_kids).svg-:suffix(\\d+)",
        destination: "/images/logos/new-logos/:logo.svg",
        permanent: true,
      },
      // Whitepaper redirect
      {
        source: "/whitepaper",
        destination: "/whitepapers/rostering-as-a-strategic-workforce-lever",
        permanent: true,
      },
      // Author and test redirects to blog
      {
        source: "/author/:path*",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/test/:path*",
        destination: "/blog",
        permanent: true,
      },
      // Product redirects
      {
        source: "/product/rosterlab-ai",
        destination: "/solutions/ai-roster-generator",
        permanent: true,
      },
      {
        source: "/solutions/ai-schedules",
        destination: "/solutions/ai-roster-generator",
        permanent: true,
      },
      {
        source: "/solution/ai-schedule",
        destination: "/solutions/ai-roster-generator",
        permanent: true,
      },
      {
        source: "/solutions/ai-staff-scheduling",
        destination: "/solutions/ai-roster-generator",
        permanent: true,
      },
      {
        source: "/product/rosterlab-free",
        destination: "/solutions/free-staff-rostering-software",
        permanent: true,
      },
      {
        source: "/solutions/free-staff-scheduling",
        destination: "/solutions/free-staff-rostering-software",
        permanent: true,
      },
      // Blog redirects
      ...ARTICLE_REDIRECTS,
      {
        source: "/blog/wdhbradiographyimplementation",
        destination:
          "/newsroom/whanganui-radiography-department-embraces-ai-rostering",
        permanent: true,
      },
      {
        source: "/blog/cost-efficiency",
        destination: "/blog/improving-cost-efficiency-staff-rostering",
        permanent: true,
      },
      {
        source: "/blog/staff-scheduling-to-payroll-the-right-way-to-do-it",
        destination: "/blog/staff-rostering-to-payroll-the-right-way-to-do-it",
        permanent: true,
      },
      {
        source: "/blog/night-shifts",
        destination: "/blog/manage-night-shift-planning-wellbeing-effectively",
        permanent: true,
      },
      {
        source: "/blog/self-scheduling",
        destination: "/blog/how-to-implement-self-scheduling",
        permanent: true,
      },
      {
        source: "/blog/open-shifts",
        destination: "/blog/open-shifts-understanding-the-basics",
        permanent: true,
      },
      {
        source: "/blog/trade-offs",
        destination: "/blog/how-to-navigate-staff-scheduling-trade-offs",
        permanent: true,
      },
      // Redirect case studies from /blog to /case-studies
      {
        source:
          "/blog/sydney-tertiary-hospital-saves-300-hours-with-ai-rostering",
        destination:
          "/case-studies/sydney-tertiary-hospital-saves-300-hours-with-ai-rostering",
        permanent: true,
      },
      {
        source: "/blog/icu-unit-western-australia",
        destination: "/case-studies/icu-unit-western-australia",
        permanent: true,
      },
      {
        source: "/blog/dargaville-medical-centre-new-zealand",
        destination: "/case-studies/dargaville-medical-centre-new-zealand",
        permanent: true,
      },
      // Redirect newsroom from /blog to /newsroom
      {
        source:
          "/blog/government-agency-chooses-rosterlab-to-help-streamline-staff-schedules",
        destination:
          "/newsroom/government-agency-chooses-rosterlab-to-help-streamline-staff-schedules",
        permanent: true,
      },
      {
        source:
          "/blog/connecting-with-healthcare-leaders-at-digital-health-festival-2025",
        destination:
          "/newsroom/connecting-with-healthcare-leaders-at-digital-health-festival-2025",
        permanent: true,
      },
      {
        source:
          "/blog/royal-perth-hospital-partners-with-rosterlab-for-smarter-rosters",
        destination:
          "/newsroom/hospital-in-perth-partners-with-rosterlab-for-smarter-rosters",
        permanent: true,
      },
      {
        source: "/blog/whanganui-radiography-department-embraces-ai-rostering",
        destination:
          "/newsroom/whanganui-radiography-department-embraces-ai-rostering",
        permanent: true,
      },
      // Case studies redirects
      {
        source: "/case-studies/blog/casestudy_dargavillemedicalcentre",
        destination: "/case-studies/dargaville-medical-centre-new-zealand",
        permanent: true,
      },
      {
        source: "/case-studies/blog/case-study-aus-icu-unit",
        destination: "/case-studies/icu-unit-western-australia",
        permanent: true,
      },
      {
        source: "/case-studies/press-news",
        destination: "/newsroom",
        permanent: true,
      },
      {
        source: "/studies",
        destination: "/case-studies",
        permanent: true,
      },
      {
        source: "/studies/",
        destination: "/case-studies",
        permanent: true,
      },
      // Feature redirects
      {
        source: "/feature/auto-roster-generation",
        destination: "/feature/automated-rostering",
        permanent: true,
      },
      // Solutions redirects
      {
        source: "/solutions/ai-staff-rostering",
        destination: "/solutions/ai-roster-generator",
        permanent: true,
      },
      {
        source: "/product/self-scheduling",
        destination: "/feature/self-scheduling",
        permanent: true,
      },
      {
        source: "/self-scheduling",
        destination: "/feature/self-scheduling",
        permanent: true,
      },
      // Other redirects
      {
        source: "/example-media",
        destination: "/staff-rostering-interactive-demo",
        permanent: true,
      },
      {
        source: "/hs-web-interactive-20646833-189912447154",
        destination: "/",
        permanent: true,
      },
      {
        source: "/example-medi",
        destination: "/",
        permanent: true,
      },
      {
        source: "/aa",
        destination: "/",
        permanent: true,
      },
      {
        source: "/test",
        destination: "/",
        permanent: true,
      },
      {
        source: "/-ab-variant-82914e52-ef88-4c6a-94f5-67524e4608db",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/meeting-confirmed-0",
        destination: "/book-a-demo",
        permanent: true,
      },
      {
        source: "/-ab-variant-478b989c-855c-4383-9e60-19529616c556",
        destination: "/",
        permanent: true,
      },
      {
        source:
          "/newsroom/sydney-tertiary-hospital-saves-300-hours-with-ai-rostering",
        destination:
          "/case-studies/sydney-tertiary-hospital-saves-300-hours-with-ai-rostering",
        permanent: true,
      },
      {
        source: "/industries/others",
        destination: "/industries",
        permanent: true,
      },
      {
        source: "/industries/security",
        destination: "/industries/security-roster",
        permanent: true,
      },
      // Healthcare industry redirects
      {
        source: "/industries/healthcare/ed-icu",
        destination: "/industries/healthcare/emergency-department-rostering",
        permanent: true,
      },
      {
        source: "/us/industries/healthcare/ed-icu-scheduling",
        destination:
          "/us/industries/healthcare/emergency-department-scheduling",
        permanent: true,
      },
      {
        source: "/industries/healthcare/edicu",
        destination: "/industries/healthcare/emergency-department-rostering",
        permanent: true,
      },
      {
        source: "/industries/healthcare/agedcare",
        destination: "/industries/healthcare/aged-care",
        permanent: true,
      },
      // 404 redirects from main domain
      {
        source: "/blog/blog/excel-series",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/index.html",
        destination: "/",
        permanent: true,
      },
      {
        source: "/case-studies/author/daniel-ge",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/blog/blog/open-shifts",
        destination: "/blog/open-shifts-understanding-the-basics",
        permanent: true,
      },
      {
        source: "/blog/blog/shift-types",
        destination: "/blog/shift-types",
        permanent: true,
      },
      {
        source: "/blog/self-scheduling%20study/",
        destination: "/blog/self-scheduling-study",
        permanent: true,
      },
      {
        source: "/home-b",
        destination: "/",
        permanent: true,
      },
      {
        source: "/blog/Why%20RosterLab%20Free/",
        destination: "/solutions/free-staff-rostering-software",
        permanent: true,
      },
      {
        source: "/blog/Why%20RosterLab%20Free",
        destination: "/solutions/free-staff-rostering-software",
        permanent: true,
      },
      {
        source: "/blog/te-whatu-ora-workforce-plan-2023-2024",
        destination: "/blog",
        permanent: true,
      },
      // Test post redirects
      {
        source: "/blog//test-test",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/blog/test-test-test",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/blog/test-test-test-test",
        destination: "/blog",
        permanent: true,
      },
    ];
  },
};

const postHogSourceMapsConfigured = Boolean(
  process.env.POSTHOG_API_KEY && process.env.POSTHOG_PROJECT_ID,
);

export default postHogSourceMapsConfigured
  ? withPostHogConfig(nextConfig, {
      personalApiKey: process.env.POSTHOG_API_KEY!,
      projectId: process.env.POSTHOG_PROJECT_ID,
      host: process.env.NEXT_PUBLIC_POSTHOG_UI_HOST || "https://us.posthog.com",
      sourcemaps: {
        enabled: true,
        releaseName: "rosterlab-marketing",
        releaseVersion: process.env.COMMIT_REF,
        deleteAfterUpload: true,
      },
    })
  : nextConfig;
