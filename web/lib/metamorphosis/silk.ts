import { lerp, smoothstep } from "./ease";

type Side = [number, number, number, number, number, number, number, number, number];
type Fold = { upper: Side; lower: Side; density: number; phase: number };

const folds: Fold[] = [
  {
    upper: [0.24, 0.66, 0.17, 0.35, 0.50, 0.29, 0.89, 0.38, -0.08],
    lower: [0.30, 0.62, 0.42, 0.67, 0.63, 0.45, 0.91, 0.28, 0.12],
    density: 1, phase: 0,
  },
  {
    upper: [0.27, 0.72, 0.41, 0.31, 0.68, 0.32, 0.97, 0.21, 0.02],
    lower: [0.27, 0.71, 0.30, 0.38, 0.57, 0.27, 0.81, 0.21, -0.16],
    density: 0.56, phase: 1.5,
  },
  {
    upper: [0.30, 0.68, 0.44, 0.49, 0.70, 0.52, 0.95, 0.65, 0.62],
    lower: [0.29, 0.79, 0.48, 0.63, 0.66, 0.57, 0.95, 0.63, 0.78],
    density: 0.68, phase: 3.2,
  },
  {
    upper: [0.22, 0.78, 0.45, 0.67, 0.64, 0.37, 0.79, 0.03, -0.14],
    lower: [0.25, 0.72, 0.45, 0.50, 0.65, 0.46, 0.94, 0.41, 0.02],
    density: 0.22, phase: 4.4,
  },
];

function cubic(a: number, b: number, c: number, d: number, t: number) {
  const v = 1 - t;
  return v * v * v * a + 3 * v * t * (v * b + t * c) + t * t * t * d;
}

export type Silk = ReturnType<typeof createSilk>;

export function createSilk(width: number, height: number, w: number, h: number, points: number) {
  const left = width - w, top = height - h;
  const sheets = folds.map(() => ({
    x: new Float32Array(points), y: new Float32Array(points),
    dx: new Float32Array(points), dy: new Float32Array(points),
  }));
  let knotX = 0, knotY = 0, time = 0;

  function update(t: number) {
    time = t;
    knotX = 0.125 + 0.025 * Math.sin(0.55 * t);
    knotY = 0.838 + 0.033 * Math.sin(0.72 * t + 0.8);
    for (const [i, fold] of folds.entries()) {
      const sheet = sheets[i];
      for (const side of [fold.upper, fold.lower]) {
        const sign = side === fold.upper ? -1 : 1;
        const [ax, ay, bx, by, cx, cy, ex, ey, fy] = side;
        for (let j = 0; j < points; j++) {
          const u = 1 - 1.19 * j / (points - 1);
          const v = u < 0 ? 1 + u / 0.19 : u < 0.5 ? u * 2 : u * 2 - 1;
          const x = u < 0 ? cubic(-0.115, -0.04, knotX - 0.38 * (ax - knotX), knotX, v)
            : u < 0.5 ? cubic(knotX, ax, bx, cx, v) : cubic(cx, 2 * cx - bx, ex, 1.12, v);
          const y = u < 0 ? cubic(1.06 + sign * 0.13, 0.92, knotY - 0.38 * (ay - knotY), knotY, v)
            : u < 0.5 ? cubic(knotY, ay, by, cy, v) : cubic(cy, 2 * cy - by, ey, fy, v);
          const travel = 6.2 * u - t * 0.83 + fold.phase * 0.43;
          const wind = 0.055 * Math.sin(travel) + 0.026 * Math.sin(2.1 * travel + t * 0.45);
          const twist = sign * 0.049 * Math.sin(5.7 * u - t * 0.66 + fold.phase);
          const rise = smoothstep(0, 0.38, u);
          const px = left + w * (x + rise * 0.025 * Math.cos(travel + sign));
          const py = top + h * (y + rise * (wind + twist) + sign * 0.003);
          if (sign < 0) {
            sheet.x[j] = px;
            sheet.y[j] = py;
          } else {
            sheet.dx[j] = px - sheet.x[j];
            sheet.dy[j] = py - sheet.y[j];
          }
        }
      }
    }
  }

  function point(i: number, j: number, bend: number, out: { x: number; y: number }) {
    const sheet = sheets[i % 9 < 4 ? 0 : i % 9 < 6 ? 1 : i % 9 < 8 ? 2 : 3];
    const across = (i * 0.618034) % 1;
    const f = 0.5 - 0.5 * Math.cos(Math.PI * across);
    const fray = (i % 13 === 0 ? 0.035 : 0.004) * bend;
    out.x = sheet.x[j] + sheet.dx[j] * f + w * fray;
    out.y = sheet.y[j] + sheet.dy[j] * f + h * fray * Math.cos(j * 0.11 + time * 0.65);
  }

  function paint(ctx: CanvasRenderingContext2D, mix: number) {
    const x = left + knotX * w, y = top + knotY * h;
    const halo = ctx.createRadialGradient(x, y, 0, x, y, h * 0.23);
    halo.addColorStop(0, "#ffbb5f75");
    halo.addColorStop(0.22, "#ffac4820");
    halo.addColorStop(1, "#ffac4800");
    ctx.globalAlpha = mix;
    ctx.fillStyle = halo;
    ctx.fillRect(x - h * 0.23, y - h * 0.23, h * 0.46, h * 0.46);

    const sheen = 0.59 + 0.18 * Math.sin(time * 0.67);
    const light = ctx.createLinearGradient(left, 0, width, 0);
    function tint(at: number, r: number, g: number, b: number, a = 1) {
      light.addColorStop(at, `rgba(${lerp(243, r, mix)},${lerp(239, g, mix)},${lerp(230, b, mix)},${lerp(1, a, mix)})`);
    }
    tint(0, 240, 194, 145, 0);
    tint(knotX, 255, 205, 133);
    tint(sheen - 0.16, 227, 201, 170, 0.53);
    tint(sheen, 255, 245, 222);
    tint(sheen + 0.18, 221, 192, 157, 0.47);
    tint(1, 247, 226, 199, 0.67);
    ctx.fillStyle = light;
    const steps = 24;
    for (const [i, sheet] of sheets.entries()) {
      const { x, y, dx, dy } = sheet;
      for (let k = 0; k < steps; k++) {
        const f = k / steps, next = (k + 1) / steps;
        const specular = Math.exp(-(((f - 0.12) / 0.15) ** 2));
        ctx.globalAlpha = mix * folds[i].density * (0.13 + specular * 0.39 + 0.18 * f ** 7);
        ctx.beginPath();
        for (let j = 0; j < points; j++) ctx.lineTo(x[j] + dx[j] * f, y[j] + dy[j] * f);
        for (let j = points - 1; j >= 0; j--) ctx.lineTo(x[j] + dx[j] * next, y[j] + dy[j] * next);
        ctx.fill();
      }
    }
    ctx.strokeStyle = light;
  }

  return { update, point, paint };
}
