import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer";
import { projects } from "../src/data.js";

const PORT = Number(process.env.PRERENDER_PORT) || 4173; // vite preview's default; override if busy
const BASE_URL = `http://localhost:${PORT}`;

function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    (function poll() {
      fetch(url)
        .then(() => resolve())
        .catch(() => {
          if (Date.now() - start > timeoutMs) reject(new Error("preview server did not start in time"));
          else setTimeout(poll, 300);
        });
    })();
  });
}

async function main() {
  const preview = spawn("npx", ["vite", "preview", "--port", String(PORT), "--strictPort"], {
    stdio: "inherit",
    shell: true,
  });

  try {
    await waitForServer(BASE_URL);

    const browser = await puppeteer.launch({ headless: true });
    const routes = [
      { urlPath: "/", outFile: "dist/index.html" },
      { urlPath: "/projects", outFile: "dist/projects/index.html" },
      { urlPath: "/news", outFile: "dist/news/index.html" },
      ...projects.map((p) => ({
        urlPath: `/projects/${p.slug}`,
        outFile: `dist/projects/${p.slug}/index.html`,
      })),
    ];

    // Capture every route's HTML before writing anything to disk. If we wrote
    // dist/index.html mid-loop, vite preview's SPA fallback (which serves
    // dist/index.html for any unmatched path) would start serving the
    // already-captured, home-page-specific shell to every subsequent route,
    // contaminating their captures with leftover home-page <title>/<meta> tags.
    const captured = [];
    for (const { urlPath, outFile } of routes) {
      const page = await browser.newPage();
      await page.goto(`${BASE_URL}${urlPath}`, { waitUntil: "networkidle0" });

      // Readiness signal: wait for the footer's copyright line, which is the
      // last thing MainSite/ProjectPage render — reliable proxy for "React has
      // finished mounting and rendering this route's full content."
      await page.waitForFunction(
        () => document.querySelector("footer p")?.textContent?.includes("©"),
        { timeout: 10000 }
      );

      const html = await page.content();
      captured.push({ outFile, html });
      await page.close();
    }

    await browser.close();

    for (const { outFile, html } of captured) {
      mkdirSync(path.dirname(outFile), { recursive: true });
      writeFileSync(outFile, html);
      console.log(`[prerender] wrote ${outFile}`);
    }
  } finally {
    preview.kill();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
