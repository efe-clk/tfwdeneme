// Conway's Game of Life on a circuit board: live cells are lit pads. Click
// or drag to draw; it pauses while off screen, and does not start by
// itself for readers who asked for less motion.
import { reducedMotion } from "../_motion";

const CELL = 12;
const ROWS = 36;
/** From this age on a cell is drawn purple; before, it is newborn (orange). */
const SETTLED = 2;

class Board {
  readonly cols: number;
  readonly rows: number;
  cells: Uint8Array;
  /** How long each cell has been alive, for its glow. */
  age: Uint8Array;
  generation = 0;

  constructor(cols: number, rows: number) {
    this.cols = cols;
    this.rows = rows;
    this.cells = new Uint8Array(cols * rows);
    this.age = new Uint8Array(cols * rows);
  }

  index(col: number, row: number): number {
    const c = (col + this.cols) % this.cols;
    const r = (row + this.rows) % this.rows;
    return r * this.cols + c;
  }

  randomize(): void {
    for (let i = 0; i < this.cells.length; i++) {
      this.cells[i] = Math.random() < 0.28 ? 1 : 0;
      this.age[i] = SETTLED;
    }
    this.generation = 0;
  }

  clear(): void {
    this.cells.fill(0);
    this.age.fill(0);
    this.generation = 0;
  }

  /** Puts a glider gun, the pattern that makes gliders forever. */
  gun(): void {
    this.clear();
    const pattern = [
      "........................O",
      "......................O.O",
      "............OO......OO............OO",
      "...........O...O....OO............OO",
      "OO........O.....O...OO",
      "OO........O...O.OO....O.O",
      "..........O.....O.......O",
      "...........O...O",
      "............OO",
    ];
    pattern.forEach((line, row) => {
      [...line].forEach((mark, col) => {
        if (mark === "O") {
          const i = this.index(col + 2, row + 2);
          this.cells[i] = 1;
          this.age[i] = SETTLED;
        }
      });
    });
  }

  step(): void {
    const next = new Uint8Array(this.cells.length);
    for (let row = 0; row < this.rows; row++) {
      for (let col = 0; col < this.cols; col++) {
        let neighbours = 0;
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            if (dr !== 0 || dc !== 0) {
              neighbours += this.cells[this.index(col + dc, row + dr)]!;
            }
          }
        }
        const i = row * this.cols + col;
        const alive = this.cells[i] === 1;
        next[i] = neighbours === 3 || (alive && neighbours === 2) ? 1 : 0;
        this.age[i] = next[i] ? Math.min(255, this.age[i]! + 1) : 0;
      }
    }
    this.cells = next;
    this.generation++;
  }

  population(): number {
    return this.cells.reduce((sum, cell) => sum + cell, 0);
  }
}

function start(root: HTMLElement): void {
  const style = getComputedStyle(document.documentElement);
  const colour = (name: string): string => style.getPropertyValue(name).trim();
  const accent = colour("--semantic-accent");
  const orange = colour("--semantic-accent-2");
  const trace = colour("--semantic-border");

  const canvas = document.createElement("canvas");
  canvas.className = "lab-canvas life";
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", "Hayat Oyunu; hücreleri tıklayarak çizebilirsiniz");
  const controls = document.createElement("div");
  controls.className = "lab-controls";
  const play = button("▶ Başlat");
  const step = button("Adım");
  const random = button("Rastgele");
  const gun = button("Planör tabancası");
  const clear = button("Temizle");
  const status = document.createElement("p");
  status.className = "lab-status";
  controls.append(play, step, random, gun, clear, status);
  root.replaceChildren(canvas, controls);
  const context = canvas.getContext("2d");
  if (!context) {
    return;
  }

  const cols = Math.max(20, Math.floor(root.clientWidth / CELL));
  const board = new Board(cols, ROWS);
  board.randomize();
  canvas.width = cols * CELL;
  canvas.height = ROWS * CELL;

  const render = (): void => {
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = trace;
    for (let row = 0; row < board.rows; row++) {
      for (let col = 0; col < board.cols; col++) {
        context.fillRect(col * CELL + CELL / 2 - 1, row * CELL + CELL / 2 - 1, 2, 2);
      }
    }
    for (let i = 0; i < board.cells.length; i++) {
      if (!board.cells[i]) {
        continue;
      }
      const col = i % board.cols;
      const row = Math.floor(i / board.cols);
      // Newborn cells are orange, then they settle into purple.
      context.fillStyle = board.age[i]! < SETTLED ? orange : accent;
      context.fillRect(col * CELL + 2, row * CELL + 2, CELL - 4, CELL - 4);
    }
    status.textContent = `${board.generation}. kuşak · ${board.population()} canlı hücre`;
  };

  let running = false;
  let visible = true;
  let last = 0;
  const loop = (time: number): void => {
    if (!running) {
      return;
    }
    if (visible && time - last > 90) {
      last = time;
      board.step();
      render();
    }
    requestAnimationFrame(loop);
  };
  const setRunning = (on: boolean): void => {
    running = on;
    play.textContent = on ? "❚❚ Durdur" : "▶ Başlat";
    if (on) {
      requestAnimationFrame(loop);
    }
  };

  play.addEventListener("click", () => setRunning(!running));
  step.addEventListener("click", () => {
    setRunning(false);
    board.step();
    render();
  });
  random.addEventListener("click", () => {
    board.randomize();
    render();
  });
  gun.addEventListener("click", () => {
    board.gun();
    render();
  });
  clear.addEventListener("click", () => {
    setRunning(false);
    board.clear();
    render();
  });

  // Drawing: the first cell decides whether the stroke adds or removes.
  let drawing: 0 | 1 | null = null;
  const cellAt = (event: PointerEvent): number => {
    const box = canvas.getBoundingClientRect();
    const col = Math.floor(((event.clientX - box.left) / box.width) * board.cols);
    const row = Math.floor(((event.clientY - box.top) / box.height) * board.rows);
    return board.index(col, row);
  };
  canvas.addEventListener("pointerdown", (event) => {
    const i = cellAt(event);
    drawing = board.cells[i] ? 0 : 1;
    board.cells[i] = drawing;
    canvas.setPointerCapture(event.pointerId);
    render();
  });
  canvas.addEventListener("pointermove", (event) => {
    if (drawing !== null) {
      board.cells[cellAt(event)] = drawing;
      render();
    }
  });
  canvas.addEventListener("pointerup", () => {
    drawing = null;
  });

  new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? true;
  }).observe(canvas);

  render();
  setRunning(!reducedMotion());
}

function button(label: string): HTMLButtonElement {
  const node = document.createElement("button");
  node.type = "button";
  node.className = "btn btn-secondary btn-sm";
  node.textContent = label;
  return node;
}

const root = document.getElementById("hayat");
if (root) {
  start(root);
}
