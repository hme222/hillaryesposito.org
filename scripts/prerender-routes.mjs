#!/usr/bin/env node
/**
 * Static shells for the public routes.
 *
 * Runs after `npm run build` (see my-app/vercel.json). Without it, every route
 * is served the root index.html, so crawlers and link scrapers — which do not
 * run JavaScript — see the homepage's title, description, and canonical on
 * every case study, and a shared case-study link previews as the homepage.
 *
 * Writing <route>/index.html gives each its own metadata, and the SPA takes
 * over from there.
 *
 * ROUTE_META below must stay in step with my-app/src/hooks/usePageTitle.ts.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DOCS = process.env.PORTFOLIO_BUILD_DIR
  ? resolve(process.env.PORTFOLIO_BUILD_DIR)
  : join(ROOT, "my-app", "build");
// Per-route metadata lives in my-app/src/seo/routeMeta.json, which the SPA's
// usePageTitle hook also reads, so the static shell and the hydrated page can't disagree.
const META = JSON.parse(readFileSync(join(ROOT, "my-app", "src", "seo", "routeMeta.json"), "utf8"));
const ORIGIN = META.origin;
const PUBLIC_ROUTES = META.routes.map((route) => ({
  ...route,
  title: `${route.title} | ${META.siteName}`,
}));

/** ProfilePage markup belongs on a page whose main focus is one person (Google's "About me" example). */
function profilePageJsonLd(url) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url,
    mainEntity: {
      "@type": "Person",
      name: META.siteName,
      jobTitle: "UX Designer and Researcher",
      url: `${ORIGIN}/`,
      image: `${ORIGIN}/assets/about/headshot.jpg`,
      sameAs: ["https://www.linkedin.com/in/hillaryesposito/", "https://github.com/hme222"],
    },
  });
}

const ROUTES = PUBLIC_ROUTES;

const shell = readFileSync(join(DOCS, "index.html"), "utf8");

/** Replace a tag's content attribute, or append the tag if the shell lacks it. */
function setMeta(html, matcher, replacement) {
  return matcher.test(html) ? html.replace(matcher, replacement) : html.replace("</head>", `  ${replacement}\n</head>`);
}

/** A plain-text summary for crawlers that do not run JavaScript. It lives in <noscript>, so people with JavaScript never see it. */
const escapeHtml = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const SUMMARY_NAV = [
  ["Home", "/"],
  ["About", "/about/"],
  ...PUBLIC_ROUTES.filter((route) => route.path.startsWith("case-study/")).map((route) => [route.title.replace(/ \| .*$/, ""), `/${route.path}/`]),
];
function summaryFor(heading, description, summary) {
  return (
    `<noscript id="prerender-summary"><main><h1>${escapeHtml(heading)}</h1><p>${description}</p>${summary ? `<p>${escapeHtml(summary)}</p>` : ""}` +
    `<nav aria-label="Pages"><ul>${SUMMARY_NAV.map(([label, href]) => `<li><a href="${ORIGIN}${href}">${escapeHtml(label)}</a></li>`).join("")}</ul></nav></main></noscript>`
  );
}
function setSummary(html, summary) {
  return /<noscript id="prerender-summary">[\s\S]*?<\/noscript>/.test(html)
    ? html.replace(/<noscript id="prerender-summary">[\s\S]*?<\/noscript>/, summary)
    : html.replace('<div id="root"></div>', `<div id="root"></div>\n    ${summary}`);
}

let written = 0;
for (const route of ROUTES) {
  // Trailing slash matches what's actually served: each shell is written to
  // <route>/index.html, and vercel.json's trailingSlash redirects <route> to
  // <route>/. A canonical/og:url without the slash disagrees with the URL
  // Google's own crawler resolves to, which surfaces as a canonical
  // mismatch in Search Console (confirmed via URL Inspection on
  // case-study/logistics — Google picked the slash version over our
  // declared canonical). Keep this in sync with sitemap.xml.
  const url = `${ORIGIN}/${route.path}/`;
  let html = shell;

  html = html.replace(/<title>[^<]*<\/title>/, `<title>${route.title}</title>`);
  html = setMeta(html, /<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${route.description}"/>`);
  html = setMeta(html, /<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${route.title}"/>`);
  html = setMeta(html, /<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${route.description}"/>`);
  html = setMeta(html, /<meta property="og:image" content="[^"]*"\s*\/?>/, `<meta property="og:image" content="${ORIGIN}${route.image}"/>`);
  html = setMeta(html, /<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}"/>`);
  html = setMeta(html, /<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${route.title}"/>`);
  html = setMeta(html, /<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${route.description}"/>`);
  html = setMeta(html, /<meta name="twitter:image" content="[^"]*"\s*\/?>/, `<meta name="twitter:image" content="${ORIGIN}${route.image}"/>`);
  html = setMeta(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}"/>`);
  if (route.profilePage) {
    html = html.replace("</head>", `  <script type="application/ld+json">${profilePageJsonLd(url)}</script>\n</head>`);
  }
  if (route.robots) {
    html = setMeta(html, /<meta name="robots" content="[^"]*"\s*\/?>/, `<meta name="robots" content="${route.robots}"/>`);
  }

  html = setSummary(html, summaryFor(route.title.replace(/ \| .*$/, ""), route.description, route.summary));

  const dir = join(DOCS, route.path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), html);
  written += 1;
  console.log(`  prerendered /${route.path}`);
}
console.log(`✅ ${written} route shells written`);

// sitemap.xml previously hand-maintained separately from ROUTES, which is
// exactly how it drifted out of trailing-slash sync with the prerendered
// shells above. Generate it from the same source instead — one place to
// add a route, not two to keep in sync.
const sitemapEntries = [
  { loc: `${ORIGIN}/`, lastmod: META.homeLastmod },
  ...PUBLIC_ROUTES.map((route) => ({ loc: `${ORIGIN}/${route.path}/`, lastmod: route.lastmod })),
];
const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  sitemapEntries.map(({ loc, lastmod }) => `  <url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`).join("\n") +
  `\n</urlset>\n`;
writeFileSync(join(DOCS, "sitemap.xml"), sitemap);
console.log(`✅ sitemap.xml regenerated (${sitemapEntries.length} URLs)`);

// The home shell gets the same crawler summary. The description is read from the shell itself.
const homeDescription = (shell.match(/<meta\s+name="description"\s+content="([^"]*)"/) || [])[1] || "";
writeFileSync(join(DOCS, "index.html"), setSummary(shell, summaryFor(META.siteName, homeDescription, META.homeSummary)));
console.log("✅ home shell summary written");

// Real 404 page. vercel.json no longer rewrites every unknown URL to the home page, so Vercel serves this file with a 404 status.
// The app still loads from it and shows its own "not found" page.
let notFound = setSummary(shell, summaryFor("Page not found", "This page is not on the site. Use the links below."));
notFound = notFound.replace(/<title>[^<]*<\/title>/, `<title>Page not found | ${META.siteName}</title>`);
notFound = setMeta(notFound, /<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="This page is not on the site."/>`);
notFound = setMeta(notFound, /<meta name="robots" content="[^"]*"\s*\/?>/, `<meta name="robots" content="noindex,nofollow"/>`);
notFound = notFound.replace(/\s*<link rel="canonical" href="[^"]*"\s*\/?>/, "").replace(/\s*<meta property="og:url" content="[^"]*"\s*\/?>/, "");
writeFileSync(join(DOCS, "404.html"), notFound);
console.log("✅ 404.html written");
