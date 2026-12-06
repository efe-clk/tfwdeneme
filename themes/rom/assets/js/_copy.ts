// A "Kopyala" button on every code block. The clipboard needs a secure
// page (https or localhost); elsewhere there are no buttons.

const LABEL = "Kopyala";

export function addCopyButtons(): void {
  if (!window.isSecureContext) {
    return;
  }
  for (const pre of document.querySelectorAll<HTMLPreElement>("pre")) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "copy";
    button.textContent = LABEL;
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(pre.innerText);
        button.dataset.state = "ok";
        button.textContent = "✓ Kopyalandı";
      } catch {
        button.dataset.state = "error";
        button.textContent = "⚠ Kopyalanamadı";
      }
      setTimeout(() => {
        delete button.dataset.state;
        button.textContent = LABEL;
      }, 2000);
    });
    const block = document.createElement("div");
    block.className = "code-block";
    pre.replaceWith(block);
    block.append(pre, button);
  }
}
