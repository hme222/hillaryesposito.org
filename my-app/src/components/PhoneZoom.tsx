import React, { useCallback, useEffect, useRef, useState } from "react";
import Modal from "./Modal";
import { useT } from "../app/LanguageContext";

/** Containers whose screen is one picture at a time (the stack crossfades, so the visible one carries `is-on`). */
const STACK = ".fp-sequence__phone";
/** Single pictures, each its own phone or screen. */
const SINGLE = ".fp-fan img, .rp-strip__frame--app img, .fp-indexLens__phone img, .fp-guideScreens img, .fp-guideWireframes img";

/** The live iPhone (IPhoneFrame) that names its screen: enlarged as a copy of itself, so text and frame stay sharp. */
const PHONE = ".iph[aria-label]";
const CANDIDATES = `${STACK}, ${SINGLE}, ${PHONE}`;
const EXCLUDED = 'a[href], [aria-hidden="true"], [hidden], [inert], .pz-dialog';
const TRIGGER_ATTRIBUTES = ["role", "tabindex", "aria-label"] as const;

const ZOOM_STEPS = [1, 1.5, 2, 3, 4];

type Shown = { src: string; alt: string; html?: undefined } | { html: string; alt: string; src?: undefined };

/** Resolve the active image of a stack, or the screen itself. */
function pictureFor(el: HTMLElement): HTMLElement | null {
  if (el.closest(EXCLUDED)) return null;
  if (!el.matches(STACK)) return el;
  const picture = el.querySelector<HTMLImageElement>("img.is-on") ?? el.querySelector("img");
  return picture && !picture.closest(EXCLUDED) ? picture : null;
}

/**
 * @status: stable
 * @purpose: One full-screen picture viewer, mounted once in app/App.tsx, that makes every phone screen on the case-study pages (the decision-story phones, the Knowunity fan, the UX Woman iPhones, Grove's screen strip) click-to-enlarge. The screen opens centered on a solid dark layer that hides the page behind it, with zoom out, zoom in and a Close (X) button; it also zooms with + and -, Ctrl or Cmd plus the wheel, or a double click, and Escape closes it. Phones inside a link (the Home page case-study rows) are left alone so they keep opening the case study, and videos keep their own controls. Built on Modal; pick this for enlarging a screen, not for a content dialog.
 */
export default function PhoneZoom() {
  const t = useT();
  const [shown, setShown] = useState<Shown | null>(null);
  const [step, setStep] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const invokerRef = useRef<HTMLElement | null>(null);

  const open = useCallback((target: HTMLElement, alt: string, invoker: HTMLElement) => {
    invokerRef.current = invoker;
    setStep(0);
    if (target instanceof HTMLImageElement) {
      setShown({ src: target.currentSrc || target.src, alt });
      return;
    }
    // A live phone: copy it without the button wiring, so a click inside the viewer does not reopen it.
    const copy = target.cloneNode(true) as HTMLElement;
    ["data-phone-zoom", ...TRIGGER_ATTRIBUTES].forEach((a) => copy.removeAttribute(a));
    setShown({ html: copy.outerHTML, alt });
  }, []);
  const close = useCallback(() => setShown(null), []);

  const zoomIn = () => setStep((s) => Math.min(ZOOM_STEPS.length - 1, s + 1));
  const zoomOut = () => setStep((s) => Math.max(0, s - 1));

  // One listener for every phone, so pages and components need no wiring.
  useEffect(() => {
    const originalAttributes = new Map<HTMLElement, (string | null)[]>();
    const screenFor = (trigger: HTMLElement) => {
      const picture = pictureFor(trigger);
      if (!picture) return null;
      const alt = picture instanceof HTMLImageElement
        ? picture.alt
        : originalAttributes.has(picture)
          ? originalAttributes.get(picture)?.[2]
          : picture.getAttribute("aria-label");
      return alt?.trim() ? { picture, alt: alt.trim() } : null;
    };
    const restore = (trigger: HTMLElement, attributes: (string | null)[]) => {
      delete trigger.dataset.phoneZoom;
      TRIGGER_ATTRIBUTES.forEach((name, index) => {
        const value = attributes[index];
        if (value === null) trigger.removeAttribute(name);
        else trigger.setAttribute(name, value);
      });
      originalAttributes.delete(trigger);
    };
    const refresh = () => {
      originalAttributes.forEach((attributes, trigger) => {
        if (!trigger.isConnected || !screenFor(trigger)) restore(trigger, attributes);
      });
      document.querySelectorAll<HTMLElement>(CANDIDATES).forEach((trigger) => {
        const screen = screenFor(trigger);
        if (!screen) return;
        if (!originalAttributes.has(trigger)) {
          originalAttributes.set(trigger, TRIGGER_ATTRIBUTES.map((name) => trigger.getAttribute(name)));
          trigger.dataset.phoneZoom = "true";
          trigger.tabIndex = 0;
          trigger.setAttribute("role", "button");
        }
        trigger.setAttribute("aria-label", t("a11y.enlargeScreen", { screen: screen.alt }));
      });
    };
    refresh();
    const observer = new MutationObserver(refresh);
    observer.observe(document.body, {
      childList: true, subtree: true, attributes: true,
      attributeFilter: ["aria-hidden", "hidden", "inert", "href", "alt"],
    });

    const activate = (e: MouseEvent | KeyboardEvent) => {
      if (!(e.target instanceof Element)) return;
      const trigger = e.target.closest<HTMLElement>("[data-phone-zoom]");
      const screen = trigger && screenFor(trigger);
      if (!trigger || !screen) return;
      e.preventDefault();
      open(screen.picture, screen.alt, trigger);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") activate(e);
    };
    document.addEventListener("click", activate);
    document.addEventListener("keydown", onKey);
    return () => {
      observer.disconnect();
      originalAttributes.forEach((attributes, trigger) => restore(trigger, attributes));
      document.removeEventListener("click", activate);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, t]);

  // + / - / 0 while open; Escape is handled by Modal.
  useEffect(() => {
    if (!shown) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "+" || e.key === "=") { e.preventDefault(); setStep((s) => Math.min(ZOOM_STEPS.length - 1, s + 1)); }
      else if (e.key === "-" || e.key === "_") { e.preventDefault(); setStep((s) => Math.max(0, s - 1)); }
      else if (e.key === "0") { e.preventDefault(); setStep(0); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [shown]);

  // Zoom with Ctrl or Cmd plus the wheel (also a trackpad pinch); a plain wheel scrolls the zoomed picture.
  useEffect(() => {
    const stage = stageRef.current;
    if (!shown || !stage) return undefined;
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      setStep((s) => (e.deltaY < 0 ? Math.min(ZOOM_STEPS.length - 1, s + 1) : Math.max(0, s - 1)));
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, [shown]);

  const scale = ZOOM_STEPS[step];
  
  return (
    <Modal isOpen={shown !== null} onClose={close} labelledBy="pz-title" className="pz-dialog" returnFocus={invokerRef.current}>
      {shown && (
        <div className="pz">
          <h2 className="sr-only" id="pz-title">{t("a11y.enlargedScreen", { screen: shown.alt })}</h2>
          <div className="pz__bar" role="group" aria-label={t("a11y.zoom")}>
            <button type="button" onClick={zoomOut} disabled={step === 0} aria-label={t("a11y.zoomOut")}>−</button>
            <output className="pz__level" aria-live="polite">{Math.round(scale * 100)}%</output>
            <button type="button" onClick={zoomIn} disabled={step === ZOOM_STEPS.length - 1} aria-label={t("a11y.zoomIn")}>+</button>
            <button type="button" className="pz__close" onClick={close} aria-label={t("home.fold.close")}>
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <div className="pz__stage" ref={stageRef} tabIndex={0} aria-label={t("a11y.zoomStage")}>
            {shown.html ? (
              <div className="pz__phone" style={{ ["--pz-scale" as string]: scale, ["--pz-fit" as string]: Math.max(0.7, (window.innerHeight - 96) / 737) }} dangerouslySetInnerHTML={{ __html: shown.html }} onDoubleClick={() => setStep((s) => (s === 0 ? 2 : 0))} />
            ) : (
            <img
              src={shown.src}
              alt={shown.alt}
              className="pz__img"
              style={{ ["--pz-scale" as string]: scale }}
              draggable={false}
              onDoubleClick={() => setStep((s) => (s === 0 ? 2 : 0))}
            />
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}
