import vercel from "../../vercel.json";

type Route = { src?: string; status?: number; continue?: boolean; has?: unknown; headers?: Record<string, string> };

/** The redirect Vercel applies to a path on the main host before it looks for a file. */
function redirectFor(path: string): string | null {
  for (const route of vercel.routes as Route[]) {
    if (!route.src) break; // the first "handle" entry: files are served from here on
    if (route.has || route.continue) continue;
    const match = new RegExp(route.src).exec(path);
    if (match && route.status === 308) {
      return route.headers!.Location.replace("$1", match[1] ?? "");
    }
  }
  return null;
}

// The app has no route for /index.html, so serving it with a 200 shows the
// "not found" page, which Search Console reports as a soft 404.
test.each([
  ["/index.html", "/"],
  ["/index.html/", "/"],
  ["/about/index.html", "/about/"],
  ["/case-study/msk/index.html", "/case-study/msk/"],
])("redirects %s to %s", (from, to) => {
  expect(redirectFor(from)).toBe(to);
});

test.each(["/", "/about/", "/case-study/msk/", "/assets/myindex.html", "//other.example/index.html", "/\\other.example/index.html"])("leaves %s alone", (path) => {
  expect(redirectFor(path)).toBeNull();
});
