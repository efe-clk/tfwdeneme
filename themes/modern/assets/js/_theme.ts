// Light or dark, whichever the visitor chose last; until they choose, the
// system's. The choice is kept in localStorage and set on <html> as
// `data-theme`, which the colours in _variables.css follow.

type Theme = "light" | "dark";

const KEY = "theme";
const dark = window.matchMedia("(prefers-color-scheme: dark)");

function saved(): Theme | null {
  const value = localStorage.getItem(KEY);
  return value === "light" || value === "dark" ? value : null;
}

function current(): Theme {
  return saved() ?? (dark.matches ? "dark" : "light");
}

function apply(theme: Theme | null): void {
  if (theme) {
    document.documentElement.dataset.theme = theme;
  } else {
    delete document.documentElement.dataset.theme;
  }
}

const ICONS: Record<Theme, string> = {
  // A moon, shown in light mode: "switch to dark".
  light: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z",
  // A sun, shown in dark mode: "switch to light".
  dark: "M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4",
};

const LABELS: Record<Theme, string> = {
  light: "Koyu temaya geç",
  dark: "Açık temaya geç",
};

function icon(theme: Theme): SVGSVGElement {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", ICONS[theme]);
  svg.append(path);
  return svg;
}

export function addThemeSwitch(): void {
  apply(saved());
  const header = document.querySelector(".site-header .inner");
  if (!header) {
    return;
  }
  const button = document.createElement("button");
  button.type = "button";
  button.className = "theme-switch";
  const show = (): void => {
    const theme = current();
    button.replaceChildren(icon(theme));
    button.setAttribute("aria-label", LABELS[theme]);
    button.title = LABELS[theme];
  };
  button.addEventListener("click", () => {
    const next: Theme = current() === "dark" ? "light" : "dark";
    localStorage.setItem(KEY, next);
    apply(next);
    show();
  });
  // Without a choice of their own, follow the system as it changes.
  dark.addEventListener("change", show);
  show();
  header.append(button);
}
