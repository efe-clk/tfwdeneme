// A "Kopyala" button on every code block. The clipboard needs a secure
// page (https or localhost); elsewhere there are no buttons.

export function addCopyButtons(): void {
  if (!window.isSecureContext) {
    return;
  }
  for (const pre of document.querySelectorAll<HTMLPreElement>("pre")) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "copy";
    button.textContent = "Kopyala";
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(pre.innerText);
        button.textContent = "Kopyalandı";
      } catch {
        button.textContent = "Kopyalanamadı";
      }
      setTimeout(() => (button.textContent = "Kopyala"), 2000);
    });
    const block = document.createElement("div");
    block.className = "code-block";
    pre.replaceWith(block);
    block.append(pre, button);
  }
}
