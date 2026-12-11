// Typst counts the primes on the page (content/lab.typ) and hands them
// over with `data("asallar", …)`; this draws them as bars that grow in,
// with the exact number on hover or focus. Without scripts, Typst's own
// table stays.
import { data } from "typeset";
import { reducedMotion } from "../_motion";

interface Primes {
  /** The width of each range: 0–99, 100–199, ... */
  width: number;
  counts: number[];
  total: number;
  largest: number;
  twins: number;
}

const SVG = "http://www.w3.org/2000/svg";

function svg<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Record<string, string | number>,
): SVGElementTagNameMap[K] {
  const node = document.createElementNS(SVG, tag);
  for (const [name, value] of Object.entries(attrs)) {
    node.setAttribute(name, String(value));
  }
  return node;
}

function chart(primes: Primes): SVGSVGElement {
  const width = 640;
  const height = 220;
  const gap = 4;
  const bar = width / primes.counts.length;
  const max = Math.max(...primes.counts);
  const root = svg("svg", {
    viewBox: `0 0 ${width} ${height + 28}`,
    class: "primes-chart",
    role: "img",
    "aria-label": `Her ${primes.width} sayıdaki asal sayılar: ${primes.counts.join(", ")}`,
  });
  primes.counts.forEach((count, i) => {
    const h = (count / max) * height;
    const from = i * primes.width;
    const group = svg("g", { tabindex: 0, class: "primes-bar" });
    const title = svg("title", {});
    title.textContent = `${from}–${from + primes.width - 1}: ${count} asal`;
    const rect = svg("rect", {
      x: i * bar + gap / 2,
      y: height - h,
      width: bar - gap,
      height: h,
      rx: 3,
    });
    if (!reducedMotion()) {
      rect.style.animationDelay = `${i * 25}ms`;
    }
    const label = svg("text", { x: i * bar + bar / 2, y: height - h - 6 });
    label.textContent = String(count);
    group.append(title, rect, label);
    root.append(group);
  });
  const axis = svg("text", { x: 0, y: height + 22, class: "axis" });
  axis.textContent = "0";
  const end = svg("text", { x: width, y: height + 22, class: "axis end" });
  end.textContent = String(primes.counts.length * primes.width);
  root.append(axis, end);
  return root;
}

const root = document.getElementById("asallar");
if (root) {
  const primes = data<Primes>("asallar");
  const summary = document.createElement("p");
  summary.className = "lab-status";
  summary.textContent = `${primes.total} asal · en büyüğü ${primes.largest} · ${primes.twins} ikiz asal çifti (Typst hesapladı, TypeScript çizdi)`;
  root.replaceChildren(chart(primes), summary);
}
