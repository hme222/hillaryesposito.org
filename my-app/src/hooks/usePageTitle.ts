import { useEffect } from "react";
import type { Lang } from "../i18n/strings";

import routeMeta from "../seo/routeMeta.json";

const BASE = routeMeta.siteName;
const DEFAULT_TITLE = `${BASE} | UX Designer & Researcher`;
const DEFAULT_TITLE_ES = `${BASE} | Diseñadora UX e investigadora`;
const NOT_FOUND_PAGES = new Set(["Page not found", "Página no encontrada"]);
const DEFAULT_DESCRIPTION = routeMeta.defaultDescription;
const ORIGIN = routeMeta.origin;

type RouteKey = "about" | "grove" | "msk" | "logistics" | "uxWoman" | "knowunity";

/** English page titles, shared with the static shells so the two never drift. */
export const PAGE_TITLES = Object.fromEntries(
  routeMeta.routes.map((route) => [route.key, route.title]),
) as Record<RouteKey, string>;

function setMeta(selector: string, attribute: "name" | "property", value: string, content: string) {
  let node = document.head.querySelector<HTMLMetaElement>(selector);
  if (!node) {
    node = document.createElement("meta");
    node.setAttribute(attribute, value);
    document.head.appendChild(node);
  }
  node.content = content;
}

/**
 * `enabled: false` lets a page that hands off to another view (the English
 * case studies rendering their Spanish version) leave the title to that view.
 * Child effects run first, so an always-on parent would overwrite it.
 *
 * `lang` only picks the default (no-`page`) title; a caller with a `page`
 * passes it already in the visitor's language.
 */
export default function usePageTitle(page?: string, enabled = true, lang: Lang = "en") {
  useEffect(() => {
    if (!enabled) return;
    const title = page ? `${page} | ${BASE}` : lang === "es" ? DEFAULT_TITLE_ES : DEFAULT_TITLE;
    const path = window.location.pathname.replace(/\/+$/, "") || "/";
    const route = routeMeta.routes.find((item) => `/${item.path}` === path);
    const description = route?.description ?? DEFAULT_DESCRIPTION;
    const image = `${ORIGIN}${route?.image ?? routeMeta.defaultImage}`;
    const isNotFound = page !== undefined && NOT_FOUND_PAGES.has(page);
    // /r/<company> is a tagged copy of the home page (one link per application, so
    // analytics can tell applications apart). Search engines should treat it as the home page.
    const isTaggedHome = /^\/r\/[^/]+$/.test(path);
    // Trailing slash matches the static shells and vercel.json's trailingSlash
    // redirect. Google: a JS-set canonical must equal the one in the original HTML.
    const canonical = isNotFound || isTaggedHome
      ? ORIGIN
      : `${ORIGIN}${path === "/" ? "" : `${path}/`}`;
    // /r/msk has its own content (MskLearning), so it stays out of search.
    const isPrivateRoute = path.startsWith("/lab/") || path === "/r/msk";

    document.title = title;
    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[property="og:url"]', "property", "og:url", canonical);
    setMeta('meta[property="og:image"]', "property", "og:image", image);
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", description);
    setMeta('meta[name="twitter:image"]', "name", "twitter:image", image);
    setMeta(
      'meta[name="robots"]',
      "name",
      "robots",
      isPrivateRoute || isNotFound
        ? "noindex, nofollow, noarchive"
        : isTaggedHome
          ? "noindex, follow"
          : "index, follow",
    );

    let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.rel = "canonical";
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonical;
  }, [page, enabled, lang]);
}
