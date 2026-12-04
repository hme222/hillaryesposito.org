import React, { act } from "react";
import { createRoot, Root } from "react-dom/client";
import RecruiterPanel from "./RecruiterPanel";
import RisoHome from "../pages/RisoHome";

jest.mock("react-router-dom", () => ({
  Link: ({ to, children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }) => (
    <a href={to} {...props}>{children}</a>
  ),
  useLocation: () => ({ pathname: "/", search: "", hash: "", state: null }),
  useNavigate: () => jest.fn(),
}), { virtual: true });

jest.mock("../app/LanguageContext", () => {
  const { translate } = jest.requireActual("../i18n/strings");
  return {
    useLanguage: () => ({ lang: "en", setLang: jest.fn() }),
    useT: () => (key: string) => translate("en", key),
  };
});

class ObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}

(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

describe("healthcare product designer hiring path", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeAll(() => {
    Object.defineProperty(window, "IntersectionObserver", {
      configurable: true,
      value: ObserverStub,
    });
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      value: () => ({
        matches: false,
        addEventListener() {},
        removeEventListener() {},
      }),
    });
    Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
      configurable: true,
      value: jest.fn(),
    });
    HTMLDialogElement.prototype.showModal = function showModal() {
      this.setAttribute("open", "");
    };
    HTMLDialogElement.prototype.close = function close() {
      this.removeAttribute("open");
      this.dispatchEvent(new Event("close"));
    };
  });

  beforeEach(() => {
    window.sessionStorage.setItem("portfolio-opening-film-seen", "true");
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it("keeps the tour to three selected cases and links to the full work index", async () => {
    await act(async () => root.render(<RecruiterPanel />));
    await act(async () => {
      window.dispatchEvent(new CustomEvent("open-recruiter-panel", { detail: {} }));
    });

    const dialog = container.querySelector<HTMLDialogElement>(".recruiter-panel")!;
    const labels = Array.from(dialog.querySelectorAll("h3.recruiter-panel__label"));
    const selected = labels.find((label) => label.textContent === "Selected work")?.closest("section")!;

    expect(Array.from(selected.querySelectorAll("strong"), (item) => item.textContent)).toEqual([
      "Service design project for Memorial Sloan Kettering Cancer Center",
      "A guide for one New York Medicaid letter",
      "2.5-week design sprint with an edtech startup, run by Yummy Labs",
    ]);
    expect(labels.some((label) => label.textContent === "Supporting evidence")).toBe(false);
    expect(selected.textContent).toContain("I interviewed six clinic and insurer staff.");
    expect(selected.textContent).toContain("A review of public rules led me to one sample New York Medicaid letter");
    expect(selected.textContent).toContain("the listening is faked");
    expect(selected.querySelector(".recruiter-panel__allWork")?.textContent).toContain("See all work");

    const resume = dialog.querySelector<HTMLAnchorElement>('a[href="/assets/Hillary_Esposito_Portfolio_Resume.pdf"]');
    const email = dialog.querySelector<HTMLAnchorElement>('a[href="mailto:espositohillary@gmail.com"]');
    expect(resume?.textContent).toContain("View résumé");
    expect(resume?.getAttribute("target")).toBe("_blank");
    expect(email?.textContent).toContain("Email me");
    expect(selected.getAttribute("aria-labelledby")).toBe("recruiter-panel-selected-title");
  });

  it("leads with MSK and its attributed result in Selected work", async () => {
    await act(async () => root.render(<RisoHome />));

    const workRows = Array.from(
      container.querySelectorAll<HTMLAnchorElement>(".rp-index__row"),
      (row) => row.getAttribute("href"),
    );
    expect(workRows).toEqual([
      "/case-study/msk",
      "/case-study/ux-woman",
      "/case-study/knowunity",
      "/case-study/grove",
      "/case-study/logistics",
      "https://hme222.github.io/MTA_Accessibility_Trip_Planning/",
    ]);
    const result = container.querySelector(".rp-index__result");
    expect(result?.closest("a")?.getAttribute("href")).toBe("/case-study/msk");
    expect(result?.textContent).toContain("The hospital built it");
    expect(result?.querySelector("strong")?.textContent).toBe("staff no longer had to wait for a scan.");

    // The "Building a tool..." contact section was removed from Home on
    // 2026-11-24; the email, copy button and links live in the footer, and the
    // résumé is a nav tab.
    expect(container.querySelector("#contact")).toBeNull();
  });
});
