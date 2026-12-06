// A button back to the top, once the page has been scrolled a while.
import { scrollBehavior } from "./_motion";

const AFTER = 800;

export function addBackToTop(): void {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "to-top btn btn-secondary btn-sm";
  button.textContent = "↑ Yukarı";
  button.setAttribute("aria-label", "Sayfanın başına dön");
  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
    document.querySelector<HTMLElement>("#main")?.focus({ preventScroll: true });
  });
  document.body.append(button);
  const update = (): void => {
    button.dataset.shown = String(window.scrollY > AFTER);
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
}
