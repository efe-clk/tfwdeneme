// A thin bar at the top of a post that fills as it is read.

export function addReadingProgress(): void {
  const article = document.querySelector<HTMLElement>(".article");
  if (!article || !document.querySelector(".post-meta")) {
    return;
  }
  const bar = document.createElement("div");
  bar.className = "read-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.append(bar);

  let queued = false;
  const update = (): void => {
    queued = false;
    const top = article.getBoundingClientRect().top + window.scrollY;
    const span = article.offsetHeight - window.innerHeight;
    const done = span <= 0 ? 1 : (window.scrollY - top) / span;
    bar.style.transform = `scaleX(${Math.min(1, Math.max(0, done))})`;
  };
  const schedule = (): void => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  };
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  update();
}
