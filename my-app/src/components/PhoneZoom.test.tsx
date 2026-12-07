import React from "react";
import { act } from "react-dom/test-utils";
import { createRoot, Root } from "react-dom/client";
import PhoneZoom from "./PhoneZoom";

function Page() {
  return (
    <>
      <div className="fp-sequence__phone fp-sequence__phone--stack" id="stack">
        <img src="/a.webp" alt="First app" className="is-on" />
        <img src="/b.webp" alt="Second app" />
      </div>
      <div className="fp-fan">
        <img src="/fan.webp" alt="Correct-answer screen" id="fan" />
        <div id="side-wrapper" aria-hidden="true">
          <img src="/side.webp" alt="Review screen" id="side" />
        </div>
        <img src="/duplicate.webp" alt="" id="duplicate" />
      </div>
      <a href="/x"><div className="fp-fan"><img src="/linked.webp" alt="Linked screen" id="linked" /></div></a>
      <div className="iph" role="img" aria-label="Start of the guide" id="live">
        <div aria-hidden="true"><span id="live-content">Open the guide</span></div>
      </div>
      <PhoneZoom />
    </>
  );
}

describe("PhoneZoom", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeAll(() => {
    (globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    HTMLDialogElement.prototype.showModal = function showModal() { this.setAttribute("open", ""); };
    HTMLDialogElement.prototype.close = function close() { this.removeAttribute("open"); this.dispatchEvent(new Event("close")); };
  });

  beforeEach(async () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    await act(async () => { root.render(<Page />); });
  });
  afterEach(async () => {
    await act(async () => { root.unmount(); });
    container.remove();
  });

  const dialog = () => document.querySelector<HTMLDialogElement>("dialog.pz-dialog")!;

  it("gives meaningful screens distinct button names and skips hidden, unnamed and linked images", () => {
    const stack = document.getElementById("stack")!;
    expect(stack.getAttribute("role")).toBe("button");
    expect(stack.tabIndex).toBe(0);
    expect(stack.getAttribute("aria-label")).toBe("Enlarge screen: First app");
    expect(document.getElementById("fan")!.getAttribute("aria-label")).toBe("Enlarge screen: Correct-answer screen");
    expect(document.getElementById("live")!.getAttribute("aria-label")).toBe("Enlarge screen: Start of the guide");
    for (const id of ["side", "duplicate", "linked"]) {
      const element = document.getElementById(id)!;
      expect(element.getAttribute("tabindex")).toBeNull();
      expect(element.getAttribute("role")).toBeNull();
    }
  });

  it("removes the zoom control when its parent becomes hidden", async () => {
    const wrapper = document.getElementById("side-wrapper")!;
    const screen = document.getElementById("side")!;
    await act(async () => { wrapper.removeAttribute("aria-hidden"); });
    expect(screen.getAttribute("aria-label")).toBe("Enlarge screen: Review screen");
    await act(async () => { wrapper.setAttribute("aria-hidden", "true"); });
    expect(screen.hasAttribute("data-phone-zoom")).toBe(false);
    expect(screen.getAttribute("tabindex")).toBeNull();
    await act(async () => { screen.click(); });
    expect(dialog()?.open ?? false).toBe(false);
  });

  it("opens the visible screen of a stack, then zooms in and out, and closes with the X", async () => {
    await act(async () => { document.getElementById("stack")!.dispatchEvent(new MouseEvent("click", { bubbles: true })); });
    expect(dialog().hasAttribute("open")).toBe(true);
    expect(dialog().querySelector("img")!.getAttribute("src")).toMatch(/\/a\.webp$/);
    expect(dialog().querySelector(".pz__level")!.textContent).toBe("100%");

    const zoomIn = dialog().querySelector<HTMLButtonElement>('button[aria-label="Zoom in"]')!;
    const zoomOut = dialog().querySelector<HTMLButtonElement>('button[aria-label="Zoom out"]')!;
    expect(zoomOut.disabled).toBe(true);
    await act(async () => { zoomIn.click(); });
    expect(dialog().querySelector(".pz__level")!.textContent).toBe("150%");
    await act(async () => { zoomOut.click(); });
    expect(dialog().querySelector(".pz__level")!.textContent).toBe("100%");

    await act(async () => { dialog().querySelector<HTMLButtonElement>('button[aria-label="Close"]')!.click(); });
    expect(dialog().hasAttribute("open")).toBe(false);
  });

  it("opens a fan phone with Enter and does nothing for a phone inside a link", async () => {
    await act(async () => { document.getElementById("linked")!.dispatchEvent(new MouseEvent("click", { bubbles: true })); });
    expect(dialog()?.hasAttribute("open") ?? false).toBe(false);
    await act(async () => { document.getElementById("fan")!.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true })); });
    expect(dialog().hasAttribute("open")).toBe(true);
    expect(dialog().querySelector("img")!.getAttribute("src")).toMatch(/\/fan\.webp$/);
  });

  it("opens a live phone from its visible contents and returns focus on Escape", async () => {
    const phone = document.getElementById("live")!;
    await act(async () => { document.getElementById("live-content")!.click(); });
    expect(dialog().open).toBe(true);
    expect(dialog().querySelector("h2")?.textContent).toBe("Enlarged screen: Start of the guide");
    expect(dialog().querySelector(".iph")?.hasAttribute("tabindex")).toBe(false);
    await act(async () => { dialog().dispatchEvent(new Event("cancel", { cancelable: true })); });
    expect(dialog().open).toBe(false);
    expect(document.activeElement).toBe(phone);
  });
});
