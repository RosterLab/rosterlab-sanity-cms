import { groq } from "next-sanity";
import { client } from "@/sanity/lib/client";
import { readdirSync, readFileSync } from "fs";
import { join } from "path";
import nextConfig from "@/next.config";
import {
  publishesToGlobal,
  publishesToUS,
} from "@/lib/localization/site-scope";
import { effectiveUSSlug } from "@/lib/localization/us-slug";

// Base URL for the site
const baseUrl = "https://rosterlab.com";

// A date is optional. Never invent a fresh modification date or let missing
// legacy CMS dates make the entire sitemap fail.
function lastmodElement(value: unknown): string {
  if (typeof value !== "string" || !value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ""
    : `<lastmod>${date.toISOString()}</lastmod>`;
}

// Pages to exclude from sitemap
const excludedPaths = [
  "/studio", // Sanity Studio - has noindex
  "/api", // API routes
  "/draft", // Draft pages - have noindex
  "/azure-ad", // Azure AD - has noindex
  "/whitepaper", // Redirect page - not the actual content
];

// Import from the centralized location
import {
  US_URL_MAPPINGS,
  LOCALIZED_PAGES,
} from "@/components/seo/HreflangTags";

// A missing layout is normal. Other filesystem errors should fail the
// request so we never cache an incomplete sitemap as a successful response.
function hasNoIndex(filePath: string): boolean {
  try {
    const content = readFileSync(filePath, "utf8");
    return (
      /\brobots\s*:/.test(content) && /\bindex\s*:\s*false\b/.test(content)
    );
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return false;
    throw error;
  }
}

function findPages(dir: string, basePath = ""): string[] {
  if (hasNoIndex(join(dir, "layout.tsx"))) return [];

  return readdirSync(dir, { withFileTypes: true }).flatMap((file) => {
    if (file.name === "page.tsx") {
      return hasNoIndex(join(dir, file.name)) ? [] : [basePath];
    }
    if (!file.isDirectory() || file.name.startsWith("[")) return [];

    const isRouteGroup = file.name.startsWith("(");
    const route = isRouteGroup ? basePath : `${basePath}/${file.name}`;
    if (route === "/us" || excludedPaths.includes(route)) return [];

    return findPages(join(dir, file.name), route);
  });
}

// Query for dynamic content
// No site filter here: the sitemap emits both the global and the US section,
// so it needs every article and decides per section which URLs to include.
const postQuery = groq`*[_type == "post" && !(_id in path("drafts.**")) && defined(slug.current)] | order(publishedAt desc) {
  "slug": slug.current,
  "usSlug": usSlug.current,
  sites,
  publishedAt,
  _updatedAt,
  categories[]->{
    slug
  }
}`;

async function generateSitemap() {
  // Get redirects from next.config
  const redirects = await nextConfig.redirects?.();
  const redirectSourcePaths = new Set(
    redirects?.map((r: { source: string }) =>
      r.source.replace("/:path*", "").replace("/:slug*", ""),
    ) || [],
  );

  // Dynamically find all pages
  const appDir = join(process.cwd(), "app");
  // Good Shift Energy serves HTML through a route handler.
  const staticRoutes = [...findPages(appDir), "/good-shift-energy"];
  const publicUSRoutes = new Set(findPages(join(appDir, "us"), "/us"));

  // Sort routes for consistency
  staticRoutes.sort();

  // Fetch dynamic content from Sanity
  const posts = await client.fetch(postQuery);

  // Generate XML entries
  const entries: string[] = [];

  // Add static routes (default version)
  for (const route of staticRoutes) {
    if (redirectSourcePaths.has(route || "/")) continue;

    // Determine priority based on route
    let priority = 0.8; // default
    if (route === "") {
      priority = 1;
    } else if (route === "/industries/healthcare") {
      priority = 0.96;
    } else if (route === "/solutions/ai-roster-generator") {
      priority = 0.95;
    } else if (route === "/feature/ai-staff-rostering-assistant") {
      priority = 0.94;
    } else if (
      route === "/pricing" ||
      route === "/solutions/free-staff-rostering-software" ||
      route === "/about"
    ) {
      priority = 0.93;
    } else if (route.includes("/feature/")) {
      priority = 0.9;
    }

    entries.push(`  <url>
    <loc>${baseUrl}${route}</loc>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>`);
  }

  // Add US versions of localized pages
  for (const originalPath of LOCALIZED_PAGES) {
    const usPath = US_URL_MAPPINGS[originalPath] || `/us${originalPath}`;
    if (redirectSourcePaths.has(usPath)) continue;
    if (!publicUSRoutes.has(usPath)) continue;

    // Determine priority based on original route
    let priority = 0.8; // default
    if (originalPath === "/") {
      priority = 1;
    } else if (originalPath === "/industries/healthcare") {
      priority = 0.96;
    } else if (originalPath === "/solutions/ai-roster-generator") {
      priority = 0.95;
    } else if (originalPath === "/feature/ai-staff-rostering-assistant") {
      priority = 0.94;
    } else if (
      originalPath === "/pricing" ||
      originalPath === "/solutions/free-staff-rostering-software" ||
      originalPath === "/about"
    ) {
      priority = 0.93;
    } else if (originalPath.includes("/feature/")) {
      priority = 0.9;
    }

    entries.push(`  <url>
    <loc>${baseUrl}${usPath}</loc>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>`);
  }

  // Add blog posts
  const blogPosts =
    posts?.filter((post: any) => {
      const categorySlugStrings =
        post.categories?.map((cat: any) => cat.slug?.current) || [];
      return (
        !categorySlugStrings.includes("case-studies") &&
        !categorySlugStrings.includes("newsroom")
      );
    }) || [];

  for (const post of blogPosts) {
    const blogUrl = `/blog/${post.slug}`;
    if (publishesToGlobal(post) && !redirectSourcePaths.has(blogUrl)) {
      const lastmod = lastmodElement(post._updatedAt || post.publishedAt);
      entries.push(`  <url>
    <loc>${baseUrl}${blogUrl}</loc>
    ${lastmod}
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`);
      if (publishesToUS(post))
        entries.push(`  <url>
    <loc>${baseUrl}/us/blog/${effectiveUSSlug(post)}</loc>
    ${lastmod}
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`);
    }
  }

  // Add case studies
  const caseStudies =
    posts?.filter((post: any) =>
      post.categories?.some((cat: any) => cat.slug?.current === "case-studies"),
    ) || [];

  for (const post of caseStudies) {
    const caseStudyUrl = `/case-studies/${post.slug}`;
    if (publishesToGlobal(post) && !redirectSourcePaths.has(caseStudyUrl)) {
      const lastmod = lastmodElement(post._updatedAt || post.publishedAt);
      entries.push(`  <url>
    <loc>${baseUrl}${caseStudyUrl}</loc>
    ${lastmod}
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`);
      if (publishesToUS(post))
        entries.push(`  <url>
    <loc>${baseUrl}/us/case-studies/${effectiveUSSlug(post)}</loc>
    ${lastmod}
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`);
    }
  }

  // Add newsroom posts
  const newsroomPosts =
    posts?.filter((post: any) =>
      post.categories?.some((cat: any) => cat.slug?.current === "newsroom"),
    ) || [];

  for (const post of newsroomPosts) {
    const newsroomUrl = `/newsroom/${post.slug}`;
    if (publishesToGlobal(post) && !redirectSourcePaths.has(newsroomUrl)) {
      const lastmod = lastmodElement(post._updatedAt || post.publishedAt);
      entries.push(`  <url>
    <loc>${baseUrl}${newsroomUrl}</loc>
    ${lastmod}
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`);
      if (publishesToUS(post))
        entries.push(`  <url>
    <loc>${baseUrl}/us/newsroom/${effectiveUSSlug(post)}</loc>
    ${lastmod}
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`);
    }
  }

  // Note: Pagination pages have noindex meta tag and should not be in sitemap
  // They are excluded from the sitemap as per SEO best practices

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join("\n")}
</urlset>`;
}

export async function GET() {
  const sitemap = await generateSitemap();

  return new Response(sitemap, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
