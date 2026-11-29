import * as THREE from "three";

/** A small seeded random generator, so Lammy's curls land in the same place on every load. */
export function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** Draws on a square canvas and returns it as a repeating texture. */
function canvasTexture(size: number, draw: (g: CanvasRenderingContext2D, size: number) => void, repeat: number) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const g = canvas.getContext("2d")!;
  draw(g, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  return tex;
}

/** Tiny curls for the wool bump map. */
export function woolBump() {
  const rand = seeded(7);
  return canvasTexture(
    256,
    (g, n) => {
      g.fillStyle = "#808080";
      g.fillRect(0, 0, n, n);
      for (let i = 0; i < 420; i++) {
        const x = rand() * n,
          y = rand() * n,
          r = 4 + rand() * 9;
        const grad = g.createRadialGradient(x, y, 0, x, y, r);
        grad.addColorStop(0, "rgba(255,255,255,0.55)");
        grad.addColorStop(1, "rgba(0,0,0,0)");
        g.fillStyle = grad;
        g.beginPath();
        g.arc(x, y, r, 0, Math.PI * 2);
        g.fill();
      }
    },
    3,
  );
}

/** Vertical knit ribs (little V stitches) for the sweater: color variation and bump. */
export function knit() {
  const draw = (shade: boolean) => (g: CanvasRenderingContext2D, n: number) => {
    g.fillStyle = shade ? "#ffffff" : "#808080";
    g.fillRect(0, 0, n, n);
    const cols = 8,
      rows = 10,
      w = n / cols,
      h = n / rows;
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        const x = c * w,
          y = r * h;
        for (const side of [0, 1]) {
          g.save();
          g.translate(x + w / 2, y + h / 2);
          g.rotate(side ? 0.5 : -0.5);
          const grad = g.createLinearGradient(-w / 4, 0, w / 4, 0);
          grad.addColorStop(0, shade ? "#d9d0d4" : "#3a3a3a");
          grad.addColorStop(0.5, shade ? "#ffffff" : "#d0d0d0");
          grad.addColorStop(1, shade ? "#d9d0d4" : "#3a3a3a");
          g.fillStyle = grad;
          g.beginPath();
          g.ellipse(side ? w * 0.18 : -w * 0.18, 0, w * 0.2, h * 0.52, 0, 0, Math.PI * 2);
          g.fill();
          g.restore();
        }
      }
    }
  };
  return { map: canvasTexture(256, draw(true), 2), bump: canvasTexture(256, draw(false), 2) };
}

/** A soft round shadow for the floor under Lammy. */
export function softShadow() {
  return canvasTexture(
    128,
    (g, n) => {
      const grad = g.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2);
      grad.addColorStop(0, "rgba(44,21,32,0.35)");
      grad.addColorStop(1, "rgba(44,21,32,0)");
      g.fillStyle = grad;
      g.fillRect(0, 0, n, n);
    },
    1,
  );
}
