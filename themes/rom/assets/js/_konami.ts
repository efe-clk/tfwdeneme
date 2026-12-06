// ↑ ↑ ↓ ↓ ← → ← → B A: confetti. The confetti library is loaded only
// then, as a part of its own.

const CODE = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a",
];

export function watchForKonami(): void {
  let position = 0;
  document.addEventListener("keydown", (event) => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    position = key === CODE[position] ? position + 1 : key === CODE[0] ? 1 : 0;
    if (position === CODE.length) {
      position = 0;
      void celebrate();
    }
  });
}

let launcher: ReturnType<typeof import("canvas-confetti").create> | undefined;

/** Colours of the design system: purple, orange and white. */
function colours(): string[] {
  const style = getComputedStyle(document.documentElement);
  return ["--semantic-accent", "--semantic-accent-2", "--semantic-text"]
    .map((name) => style.getPropertyValue(name).trim())
    .filter((colour) => colour !== "");
}

export async function celebrate(): Promise<void> {
  const { default: library } = await import("canvas-confetti");
  // Its default worker comes from a `blob:` address, which the site's
  // Content-Security-Policy rightly refuses; drawing on the page is enough.
  launcher ??= library.create(undefined, { useWorker: false, resize: true });
  const confetti = launcher;
  const shot = (x: number, angle: number): void => {
    void confetti({
      particleCount: 90,
      spread: 70,
      angle,
      origin: { x, y: 0.7 },
      colors: colours(),
      disableForReducedMotion: true,
    });
  };
  shot(0.15, 60);
  shot(0.85, 120);
}
