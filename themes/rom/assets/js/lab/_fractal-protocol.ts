// Messages between the fractal page and its worker.

/** Draw rows `from`..`to` of the view. */
export interface Job {
  generation: number;
  width: number;
  height: number;
  from: number;
  to: number;
  /** The centre of the view and the width it covers, in the complex plane. */
  x: number;
  y: number;
  span: number;
  iterations: number;
}

/** The pixels (RGBA) of rows `from`..`to`. */
export interface Strip {
  generation: number;
  from: number;
  to: number;
  pixels: ArrayBuffer;
}
