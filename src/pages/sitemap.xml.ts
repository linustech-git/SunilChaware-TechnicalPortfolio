import type { APIRoute } from "astro";
import { site } from "../data/site";
import { caseStudies } from "../data/caseStudies";

export const GET: APIRoute = () => {
  const paths = [
    "/",
    "/experience",
    "/architecture",
    "/case-studies",
    ...caseStudies.map((s) => `/case-studies/${s.slug}`),
    "/workspace",
    "/lab",
    "/archive",
  ];

  const urls = paths.map((p) => `  <url><loc>${new URL(p, site.url).toString()}</loc></url>`).join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
