import { writeFileSync } from "node:fs";
import { projects } from "../src/data.js";

const DOMAIN = "https://evergreenresilience.org";
const today = new Date().toISOString().slice(0, 10);

const routes = ["/", "/projects/", "/news/", ...projects.map((p) => `/projects/${p.slug}/`)];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${DOMAIN}${r}</loc>
    <lastmod>${today}</lastmod>
  </url>`
  )
  .join("\n")}
</urlset>
`;

writeFileSync("dist/sitemap.xml", xml);
console.log(`[sitemap] wrote dist/sitemap.xml with ${routes.length} routes`);
