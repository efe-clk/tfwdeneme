// A "#" button next to each heading of a post: it copies the heading's
// address, so a section can be linked to.

export function addHeadingLinks(): void {
  const headings = document.querySelectorAll<HTMLHeadingElement>(
    ".prose h2[id], .prose h3[id]",
  );
  for (const heading of headings) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "anchor";
    button.textContent = "#";
    button.setAttribute("aria-label", `“${heading.textContent ?? ""}” bölümünün bağlantısını kopyala`);
    button.addEventListener("click", async () => {
      const url = new URL(window.location.href);
      url.hash = heading.id;
      history.replaceState(null, "", url);
      if (window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(url.href);
          button.dataset.state = "ok";
          button.textContent = "✓";
          setTimeout(() => {
            delete button.dataset.state;
            button.textContent = "#";
          }, 1500);
        } catch {
          // The address bar has it anyway.
        }
      }
    });
    heading.append(button);
  }
}
