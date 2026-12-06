// The Mandelbrot set, computed in a Web Worker strip by strip. Click to
// zoom in there, Shift+click (or the button) to zoom out.
import type { Job, Strip } from "./_fractal-protocol";

const STRIP = 16;
const HOME = { x: -0.6, y: 0, span: 3.2 };

function start(root: HTMLElement): void {
  const canvas = document.createElement("canvas");
  canvas.className = "lab-canvas fractal";
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", "Mandelbrot kümesi; tıklayınca yakınlaşır");
  const status = document.createElement("p");
  status.className = "lab-status";
  status.setAttribute("aria-live", "polite");
  const controls = document.createElement("div");
  controls.className = "lab-controls";
  const out = button("− Uzaklaş");
  const home = button("⌂ Baştan");
  controls.append(out, home, status);
  root.replaceChildren(canvas, controls);

  const context = canvas.getContext("2d");
  if (!context) {
    return;
  }
  const worker = new Worker(new URL("./_fractal-worker.ts", import.meta.url), { type: "module" });
  let view = { ...HOME };
  let generation = 0;
  let pending = 0;
  let started = 0;

  const draw = (): void => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(canvas.clientWidth * ratio);
    const height = Math.round(width * 0.6);
    canvas.width = width;
    canvas.height = height;
    generation++;
    pending = 0;
    started = performance.now();
    // Deeper views need more steps to show their edges.
    const iterations = Math.round(120 + 60 * Math.log2(HOME.span / view.span + 1));
    for (let from = 0; from < height; from += STRIP) {
      const job: Job = {
        generation,
        width,
        height,
        from,
        to: Math.min(height, from + STRIP),
        ...view,
        iterations,
      };
      worker.postMessage(job);
      pending++;
    }
    status.textContent = `Hesaplanıyor… (${iterations} adım)`;
  };

  worker.onmessage = ({ data }: MessageEvent<Strip>) => {
    if (data.generation !== generation) {
      return;
    }
    const pixels = new Uint8ClampedArray(data.pixels);
    context.putImageData(new ImageData(pixels, canvas.width, data.to - data.from), 0, data.from);
    pending--;
    if (pending === 0) {
      const zoom = HOME.span / view.span;
      const ms = Math.round(performance.now() - started);
      status.textContent = `${zoom.toLocaleString("tr", { maximumFractionDigits: 0 })}× yakın · ${ms} ms (Web Worker)`;
    }
  };

  canvas.addEventListener("click", (event) => {
    const box = canvas.getBoundingClientRect();
    const scale = view.span / box.width;
    view = {
      x: view.x + (event.clientX - box.left - box.width / 2) * scale,
      y: view.y + (event.clientY - box.top - box.height / 2) * scale,
      span: event.shiftKey ? view.span * 2 : view.span / 3,
    };
    draw();
  });
  out.addEventListener("click", () => {
    view = { ...view, span: Math.min(HOME.span, view.span * 3) };
    draw();
  });
  home.addEventListener("click", () => {
    view = { ...HOME };
    draw();
  });
  let resized = 0;
  new ResizeObserver(() => {
    clearTimeout(resized);
    resized = window.setTimeout(draw, 150);
  }).observe(canvas);
}

function button(label: string): HTMLButtonElement {
  const node = document.createElement("button");
  node.type = "button";
  node.className = "btn btn-secondary btn-sm";
  node.textContent = label;
  return node;
}

const root = document.getElementById("fraktal");
if (root) {
  start(root);
}
