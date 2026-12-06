// The worker: computes strips of the Mandelbrot set away from the page, so
// scrolling and clicking stay smooth while it counts.
import type { Job, Strip } from "./_fractal-protocol";

interface WorkerScope {
  onmessage: ((event: MessageEvent<Job>) => void) | null;
  postMessage(message: Strip, transfer: Transferable[]): void;
}

const scope = self as unknown as WorkerScope;

/** Night purple → design purple → orange → white, by how fast it escapes. */
function colour(t: number): [number, number, number] {
  const stops: [number, [number, number, number]][] = [
    [0, [10, 10, 10]],
    [0.25, [76, 29, 149]],
    [0.55, [139, 92, 246]],
    [0.8, [249, 115, 22]],
    [1, [255, 247, 237]],
  ];
  for (let i = 1; i < stops.length; i++) {
    const [end, to] = stops[i]!;
    const [start, from] = stops[i - 1]!;
    if (t <= end) {
      const k = (t - start) / (end - start);
      return [0, 1, 2].map((c) => from[c]! + (to[c]! - from[c]!) * k) as [number, number, number];
    }
  }
  return stops[stops.length - 1]![1];
}

scope.onmessage = ({ data: job }) => {
  const { width, height, from, to, x, y, span, iterations } = job;
  const pixels = new Uint8ClampedArray(width * (to - from) * 4);
  const scale = span / width;
  for (let row = from; row < to; row++) {
    const ci = y + (row - height / 2) * scale;
    for (let col = 0; col < width; col++) {
      const cr = x + (col - width / 2) * scale;
      let zr = 0;
      let zi = 0;
      let n = 0;
      while (n < iterations && zr * zr + zi * zi <= 4) {
        const next = zr * zr - zi * zi + cr;
        zi = 2 * zr * zi + ci;
        zr = next;
        n++;
      }
      const at = ((row - from) * width + col) * 4;
      if (n === iterations) {
        pixels.set([10, 10, 10, 255], at);
      } else {
        // A smooth count, so there are no colour bands.
        const smooth = n + 1 - Math.log2(Math.log2(zr * zr + zi * zi) / 2);
        const [r, g, b] = colour(Math.sqrt(Math.max(0, smooth) / iterations));
        pixels.set([r, g, b, 255], at);
      }
    }
  }
  scope.postMessage(
    { generation: job.generation, from, to, pixels: pixels.buffer },
    [pixels.buffer],
  );
};
