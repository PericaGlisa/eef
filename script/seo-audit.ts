import { readdir, readFile } from "fs/promises";
import path from "path";

const SITE_URL = "https://eef.rs";

type HtmlPage = {
  route: string;
  filePath: string;
  html: string;
};

function normalizeRoute(value: string) {
  const withoutHash = value.split("#")[0];
  const withoutQuery = withoutHash.split("?")[0];
  const compact = withoutQuery.replace(/\/{2,}/g, "/");
  if (!compact) return "/";
  if (compact === "/") return "/";
  return compact.endsWith("/") ? compact.slice(0, -1).toLowerCase() : compact.toLowerCase();
}

async function collectHtmlFiles(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectHtmlFiles(fullPath)));
      continue;
    }
    if (entry.isFile() && entry.name.endsWith(".html")) files.push(fullPath);
  }
  return files;
}

function filePathToRoute(publicDir: string, filePath: string) {
  const rel = path.relative(publicDir, filePath).replace(/\\/g, "/");
  if (rel === "index.html") return "/";
  if (rel.endsWith("/index.html")) return `/${rel.replace(/\/index\.html$/, "")}`;
  return `/${rel.replace(/\.html$/, "")}`;
}

function getTagContent(html: string, pattern: RegExp) {
  const match = html.match(pattern);
  return match?.[1]?.trim() || "";
}

function collectInternalLinks(html: string) {
  const links: string[] = [];
  const regex = /<a\s[^>]*href="([^"]+)"/gi;
  let match = regex.exec(html);
  while (match) {
    links.push(match[1]);
    match = regex.exec(html);
  }
  return links;
}

function collectHreflangLinks(html: string): Map<string, string> {
  const map = new Map<string, string>();
  const regex = /<link\s+rel="alternate"\s+hreflang="([^"]+)"\s+href="([^"]+)"[^>]*>/gi;
  let match = regex.exec(html);
  while (match) {
    map.set(match[1], match[2]);
    match = regex.exec(html);
  }
  return map;
}

async function run() {
  const publicDir = path.resolve(process.cwd(), "dist/public");
  const htmlFilePaths = await collectHtmlFiles(publicDir);
  const pages: HtmlPage[] = [];
  const robotsPath = path.resolve(publicDir, "robots.txt");
  const sitemapPath = path.resolve(publicDir, "sitemap.xml");
  const imageSitemapPath = path.resolve(publicDir, "image-sitemap.xml");

  for (const filePath of htmlFilePaths) {
    const html = await readFile(filePath, "utf8");
    pages.push({
      route: normalizeRoute(filePathToRoute(publicDir, filePath)),
      filePath,
      html,
    });
  }

  const routeSet = new Set(pages.map((page) => page.route));
  const titleIndex = new Map<string, string[]>();
  const descriptionIndex = new Map<string, string[]>();
  const issues: string[] = [];

  const robotsContent = await readFile(robotsPath, "utf8");
  const sitemapContent = await readFile(sitemapPath, "utf8");
  const imageSitemapContent = await readFile(imageSitemapPath, "utf8");
  if (!robotsContent.includes("Sitemap: https://eef.rs/sitemap.xml")) {
    issues.push("robots.txt missing sitemap.xml reference");
  }
  if (!robotsContent.includes("Sitemap: https://eef.rs/image-sitemap.xml")) {
    issues.push("robots.txt missing image-sitemap.xml reference");
  }
  if (!sitemapContent.includes("<urlset")) {
    issues.push("sitemap.xml is not a valid urlset");
  }
  if (!sitemapContent.includes('xmlns:xhtml="http://www.w3.org/1999/xhtml"')) {
    issues.push("sitemap.xml missing xhtml namespace for hreflang alternates");
  }
  if (!imageSitemapContent.includes('xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"')) {
    issues.push("image-sitemap.xml missing image namespace");
  }

  const srCount = pages.filter((p) => !(p.route === "/en" || p.route.startsWith("/en/"))).length;
  const enCount = pages.filter((p) => p.route === "/en" || p.route.startsWith("/en/")).length;
  if (enCount === 0) {
    issues.push("No English (/en*) prerendered HTML files found");
  }
  if (srCount !== enCount) {
    issues.push(`SR/EN prerender parity mismatch: ${srCount} SR vs ${enCount} EN pages`);
  }

  for (const page of pages) {
    const isEnglish = page.route === "/en" || page.route.startsWith("/en/");
    const expectedLang = isEnglish ? "en" : "sr";
    const expectedLocale = isEnglish ? "en_US" : "sr_RS";
    const expectedAltLocale = isEnglish ? "sr_RS" : "en_US";
    const expectedCanonical = `${SITE_URL}${page.route === "/" ? "" : page.route}`;

    const headMatch = page.html.match(/<head>([\s\S]*?)<\/head>/i);
    const headHtml = headMatch?.[1] ?? "";
    if (!headHtml) {
      issues.push(`Missing <head> section on: ${page.route}`);
    }

    const htmlLang = getTagContent(page.html, /<html\s+lang="([^"]+)"/i);
    const title = getTagContent(headHtml, /<title>([\s\S]*?)<\/title>/i);
    const description = getTagContent(headHtml, /<meta[^>]+name="description"[^>]+content="([^"]*)"/i);
    const canonical = getTagContent(headHtml, /<link[^>]+rel="canonical"[^>]+href="([^"]*)"/i);
    const ogLocale = getTagContent(headHtml, /<meta[^>]+property="og:locale"[^>]+content="([^"]*)"/i);
    const ogLocaleAlt = getTagContent(headHtml, /<meta[^>]+property="og:locale:alternate"[^>]+content="([^"]*)"/i);
    const ogImage = getTagContent(headHtml, /<meta[^>]+property="og:image"[^>]+content="([^"]*)"/i);
    const ogImageSecure = getTagContent(headHtml, /<meta[^>]+property="og:image:secure_url"[^>]+content="([^"]*)"/i);
    const ogImageType = getTagContent(headHtml, /<meta[^>]+property="og:image:type"[^>]+content="([^"]*)"/i);
    const ogImageWidth = getTagContent(headHtml, /<meta[^>]+property="og:image:width"[^>]+content="([^"]*)"/i);
    const ogImageHeight = getTagContent(headHtml, /<meta[^>]+property="og:image:height"[^>]+content="([^"]*)"/i);
    const ogImageAlt = getTagContent(headHtml, /<meta[^>]+property="og:image:alt"[^>]+content="([^"]*)"/i);
    const twitterImageAlt = getTagContent(headHtml, /<meta[^>]+name="twitter:image:alt"[^>]+content="([^"]*)"/i);

    if (htmlLang !== expectedLang) {
      issues.push(`Wrong <html lang> on ${page.route}: got "${htmlLang}", expected "${expectedLang}"`);
    }
    if (ogLocale !== expectedLocale) {
      issues.push(`Wrong og:locale on ${page.route}: got "${ogLocale}", expected "${expectedLocale}"`);
    }
    if (ogLocaleAlt !== expectedAltLocale) {
      issues.push(`Wrong og:locale:alternate on ${page.route}: got "${ogLocaleAlt}", expected "${expectedAltLocale}"`);
    }
    if (!title) issues.push(`Missing <title>: ${page.route}`);
    if (title.includes("Stranica nije pronađena") || title.includes("Page Not Found")) {
      issues.push(`Rendered 404 title on canonical route: ${page.route}`);
    }
    if (!description) issues.push(`Missing meta description: ${page.route}`);
    if (canonical !== expectedCanonical) {
      issues.push(`Canonical mismatch on ${page.route}: got "${canonical}", expected "${expectedCanonical}"`);
    }
    if (!ogImage) issues.push(`Missing og:image: ${page.route}`);
    if (!ogImageSecure) issues.push(`Missing og:image:secure_url: ${page.route}`);
    if (!ogImageType) issues.push(`Missing og:image:type: ${page.route}`);
    if (!ogImageWidth) issues.push(`Missing og:image:width: ${page.route}`);
    if (!ogImageHeight) issues.push(`Missing og:image:height: ${page.route}`);
    if (!ogImageAlt) issues.push(`Missing og:image:alt: ${page.route}`);
    if (!twitterImageAlt) issues.push(`Missing twitter:image:alt: ${page.route}`);

    if (page.html.includes('<div id="root"></div>')) {
      issues.push(`Empty prerendered root on: ${page.route}`);
    }

    // Verify reciprocal hreflang tags inside <head>
    const hreflangs = collectHreflangLinks(headHtml);
    for (const code of ["sr-Latn-RS", "en", "x-default"]) {
      const targetUrl = hreflangs.get(code);
      if (!targetUrl) {
        issues.push(`Missing hreflang="${code}" on: ${page.route}`);
        continue;
      }
      if (!targetUrl.startsWith(SITE_URL)) {
        issues.push(`Invalid hreflang="${code}" URL on ${page.route}: ${targetUrl}`);
        continue;
      }
      const targetRoute = normalizeRoute(targetUrl.slice(SITE_URL.length) || "/");
      if (!routeSet.has(targetRoute)) {
        issues.push(`Broken hreflang="${code}" target on ${page.route} -> ${targetUrl}`);
      }
    }

    // Verify sitemap includes this page
    if (!sitemapContent.includes(`<loc>${expectedCanonical}</loc>`)) {
      issues.push(`Route missing from sitemap.xml: ${expectedCanonical}`);
    }

    if (title) {
      const list = titleIndex.get(title) ?? [];
      list.push(page.route);
      titleIndex.set(title, list);
    }
    if (description) {
      const list = descriptionIndex.get(description) ?? [];
      list.push(page.route);
      descriptionIndex.set(description, list);
    }

    for (const href of collectInternalLinks(page.html)) {
      if (!href || href.startsWith("http://") || href.startsWith("https://") || href.startsWith("#")) continue;
      if (href.startsWith("mailto:") || href.startsWith("tel:")) continue;
      if (!href.startsWith("/")) continue;
      const route = normalizeRoute(href);
      if (route.includes(".")) continue;
      if (!routeSet.has(route)) {
        issues.push(`Broken internal link: ${page.route} -> ${href}`);
      }
    }
  }

  for (const [title, routes] of titleIndex.entries()) {
    if (title && routes.length > 1) issues.push(`Duplicate title "${title}" on: ${routes.join(", ")}`);
  }
  for (const [description, routes] of descriptionIndex.entries()) {
    if (description && routes.length > 1) {
      issues.push(`Duplicate description "${description}" on: ${routes.join(", ")}`);
    }
  }

  if (issues.length > 0) {
    console.error("SEO audit failed:");
    issues.forEach((issue) => console.error(`- ${issue}`));
    process.exit(1);
  }

  console.log(`SEO audit passed for ${pages.length} prerendered HTML files (${srCount} SR + ${enCount} EN).`);
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
