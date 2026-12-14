import { clamp, easeInOutCubic, easeOutCubic, lerp, smoothstep, stage } from "./ease";
import { mulberry32 } from "./rng";
import { releasePoint, type Release } from "./release";

export type Scene = { width: number; height: number; m: number; cx: number; cy: number; mobile: boolean };
export type Pointer = { x: number; y: number; active: boolean };
export type Clock = { t: number; spin: number };

const TAU = Math.PI * 2;
export const POINTS = 72;
const CHUNK = 4;

export const COCOON = { a: 0.3, b: 0.16, mouth: 0.17, yaw: -0.55, tilt: -0.2 };

export const profile = (x: number) => (1 - 0.09 * Math.exp(-((x / 0.3) ** 2))) * (1 + 0.05 * x);
const MOUTH_R = COCOON.b * Math.sqrt(1 - (COCOON.mouth / COCOON.a) ** 2) * profile(COCOON.mouth / COCOON.a);

export type Thread = {
  side: number; reach: number; overlap: number; y0: number; amp: number; freq: number; phase: number; speed: number;
  windDelay: number; weaveDelay: number; bend: number;
  shell: Float32Array;
};

type V3 = [number, number, number];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
function rotate(v: V3, k: V3, angle: number): V3 {
  const c = Math.cos(angle), s = Math.sin(angle), kv = cross(k, v), d = (k[0] * v[0] + k[1] * v[1] + k[2] * v[2]) * (1 - c);
  return [v[0] * c + kv[0] * s + k[0] * d, v[1] * c + kv[1] * s + k[1] * d, v[2] * c + kv[2] * s + k[2] * d];
}
const randomAxis = (r: () => number): V3 => { const z = r() * 2 - 1, a = r() * TAU, q = Math.sqrt(1 - z * z); return [q * Math.cos(a), q * Math.sin(a), z]; };

export function makeThreads(count: number): Thread[] {
  const r = mulberry32(0xB0B1);
  const threads: Thread[] = [];
  for (let i = 0; i < count; i++) {
    const n = randomAxis(r);
    const u0 = norm(cross(n, Math.abs(n[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0]));
    const v0 = cross(n, u0);
    const k = randomAxis(r);
    const precession = lerp(0.6, 1.6, r());
    const theta0 = r() * TAU, turns = lerp(1.3, 2.6, r());
    const shell = new Float32Array(POINTS * 3);
    for (let j = 0; j < POINTS; j++) {
      const s = j / (POINTS - 1);
      const u = rotate(u0, k, s * precession), v = rotate(v0, k, s * precession);
      const th = theta0 + s * turns * TAU;
      const q: V3 = [Math.cos(th) * u[0] + Math.sin(th) * v[0], Math.cos(th) * u[1] + Math.sin(th) * v[1], Math.cos(th) * u[2] + Math.sin(th) * v[2]];
      const w = profile(q[0]);
      shell[j * 3] = COCOON.a * q[0];
      shell[j * 3 + 1] = COCOON.b * q[1] * w;
      shell[j * 3 + 2] = COCOON.b * q[2] * w;
    }
    threads.push({
      side: i % 2 ? 1 : -1,
      reach: lerp(0.55, 0.75, r()),
      overlap: lerp(0.08, 0.3, r()),
      y0: (r() + r() - 1) * 0.62,
      amp: lerp(0.006, 0.028, r()),
      freq: lerp(0.5, 1.3, r()),
      phase: r() * TAU,
      speed: lerp(0.015, 0.045, r()),
      windDelay: r() * 0.4,
      weaveDelay: 0,
      bend: r() * 2 - 1,
      shell,
    });
  }
  const meanX = threads.map(t => { let x = 0; for (let j = 0; j < POINTS; j++) x += t.shell[j * 3]; return x; });
  [...threads.keys()].sort((a, b) => meanX[b] - meanX[a]).forEach((idx, rank) => { threads[idx].weaveDelay = rank / count * 0.45; });
  return threads;
}

export function project(scene: Scene, scale: number, x: number, y: number, z: number, out: { x: number; y: number; z: number }) {
  const cy = Math.cos(COCOON.yaw), sy = Math.sin(COCOON.yaw), ct = Math.cos(COCOON.tilt), st = Math.sin(COCOON.tilt);
  const x2 = x * cy + z * sy, z2 = -x * sy + z * cy;
  out.x = scene.cx + (x2 * ct - y * st) * scale;
  out.y = scene.cy + (x2 * st + y * ct) * scale;
  out.z = z2;
  return out;
}

export function mouthPoint(scene: Scene) {
  return project(scene, scene.m, COCOON.mouth + 0.03, 0, 0, { x: 0, y: 0, z: 0 });
}

const X = new Float32Array(POINTS), Y = new Float32Array(POINTS), A = new Float32Array(POINTS);
const shellOut = { x: 0, y: 0, z: 0 }, freeOut = { x: 0, y: 0 };

export function drawThreads(ctx: CanvasRenderingContext2D, scene: Scene, threads: Thread[], p: number, clock: Clock, pointer: Pointer, stride: number, free: Release) {
  const { width: W, height: H, m, cx, cy } = scene;
  const t = clock.t;
  const converge = easeInOutCubic(stage(p, 0.11, 0.28));
  const length = lerp(0.14, 1, easeOutCubic(stage(p, 0.1, 0.24)));
  const whole = stage(length, 0.6, 1);
  const flowAlpha = lerp(0.30, 0.34, stage(p, 0.1, 0.25));
  const windP = stage(p, 0.3, 0.49);
  const seal = stage(p, 0.5, 0.62);
  const peel = easeOutCubic(stage(p, 0.62, 0.73));
  const weaveP = stage(p, 0.68, 0.9);
  const scale = m * (1 + 0.01 * Math.sin(t * 1.6) * (1 - stage(p, 0.6, 0.7)));
  const spin = clock.spin + 2 * easeOutCubic(stage(p, 0.3, 0.55));
  const cs = Math.cos(spin), ss = Math.sin(spin);
  const shellAlpha = lerp(0.1, 0.15, seal);
  const push = pointer.active && !scene.mobile && p < 0.5;
  const gap = 0.06 * m;
  ctx.save();
  ctx.strokeStyle = "#F3EFE6";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = lerp(lerp(1.0, 0.95, seal), 1.0, stage(p, 0.75, 0.9));
  const gather = free.gather;
  const glow = smoothstep(0.6, 1, gather);
  if (glow > 0) free.silk?.paint(ctx, glow);
  for (let i = 0; i < threads.length; i += stride) {
    const th = threads[i];
    const blend = smoothstep(0.22 * th.weaveDelay, 0.86 + 0.3 * th.weaveDelay, gather);
    let strength = (0.105 + 0.07 * th.bend) * (scene.mobile ? 1.35 : 1) * stride;
    if (blend === 1 && free.silk) {
      ctx.globalAlpha = strength;
      ctx.beginPath();
      for (let j = 0; j < POINTS; j++) {
        free.silk.point(i, j, th.bend, freeOut);
        ctx.lineTo(freeOut.x, freeOut.y);
      }
      ctx.stroke();
      continue;
    }
    const rise = ((i * 0.618034) % 1 + 0.012 * t + 0.12 * free.lift) % 1;
    if (blend > 0) strength *= smoothstep(0, 0.06 * (1 - blend), Math.min(rise, 1 - rise));
    const wind = clamp((windP - th.windDelay) / 0.6);
    const weave = clamp((weaveP - th.weaveDelay) / 0.55);
    const offset = (th.speed * t + th.phase / TAU) % 1;
    for (let j = 0; j < POINTS; j++) {
      const s = j / (POINTS - 1);
      const ew = easeInOutCubic(clamp(wind * 1.5 - (1 - s) * 0.5));
      const ev = easeInOutCubic(clamp(weave * 1.4 - s * 0.4));
      let x = 0, y = 0, a = 0;
      if (ew < 1) {
        const pinch = lerp(1, (1 - s) ** 1.5, converge);
        x = cx + th.side * ((1 - s) * W * th.reach - s * (1 - converge) * W * th.overlap);
        y = cy + th.y0 * H * pinch + th.amp * m * Math.sin(TAU * (th.freq * s * 2 + th.speed * t * 3) + th.phase) * (1 - converge * s);
        const along = (s - offset + 1) % 1;
        if (length >= 0.999 || along <= length) {
          const taper = lerp(Math.sin(Math.PI * along / length), 1, whole);
          a = flowAlpha * taper * smoothstep(0, 0.25, s) * smoothstep(1, lerp(0.45, 0.94, converge), s);
        }
      }
      if (ew > 0 && ev < 1) {
        let lx = th.shell[j * 3];
        const y0 = th.shell[j * 3 + 1], z0 = th.shell[j * 3 + 2];
        let ly = y0 * cs - z0 * ss, lz = y0 * ss + z0 * cs;
        let bright = 1;
        if (peel > 0 && lx > COCOON.mouth) {
          const d = (lx - COCOON.mouth) / (COCOON.a - COCOON.mouth);
          const beta = peel * lerp(0.55, 1.15, 0.5 + 0.5 * th.bend) * smoothstep(0, 0.7, d);
          const r = Math.hypot(ly, lz), ax = lx - COCOON.mouth, dr = r - MOUTH_R;
          const ax2 = ax * Math.cos(beta) - dr * Math.sin(beta);
          const dr2 = ax * Math.sin(beta) + dr * Math.cos(beta) + peel * (0.01 + 0.02 * d * (1 - th.bend) / 2);
          lx = COCOON.mouth + ax2;
          if (r > 1e-4) { const k = (MOUTH_R + dr2) / r; ly *= k; lz *= k; } else { ly = MOUTH_R + dr2; lz = 0; }
          bright = 1 + 0.4 * peel;
        }
        project(scene, scale, lx, ly, lz, shellOut);
        const sa = shellAlpha * bright * lerp(0.28, 1, smoothstep(-0.12, 0.12, shellOut.z));
        x = lerp(x, shellOut.x, ew);
        y = lerp(y, shellOut.y, ew);
        a = lerp(a, sa, ew);
      }
      if (ev > 0) {
        const fa = releasePoint(free, i, rise, th.bend, th.phase, s, t, m, freeOut);
        const dx = freeOut.x - x, dy = freeOut.y - y, dl = Math.hypot(dx, dy) || 1;
        const bulge = Math.sin(Math.PI * ev) * th.bend * 0.08 * m;
        x = lerp(x, freeOut.x, ev) - dy / dl * bulge;
        y = lerp(y, freeOut.y, ev) + dx / dl * bulge;
        a = lerp(a, fa, ev) * (1 - 0.5 * Math.sin(Math.PI * ev));
      }
      if (blend > 0 && free.silk) {
        free.silk.point(i, j, th.bend, freeOut);
        x = lerp(x, freeOut.x, blend);
        y = lerp(y, freeOut.y, blend);
        a = lerp(a, strength, blend) * (1 - 0.64 * Math.sin(blend * Math.PI));
      }
      if (push) {
        const dx = x - pointer.x, dy = y - pointer.y, d = Math.hypot(dx, dy);
        if (d > 0 && d < 0.12 * m) {
          const f = 0.015 * m * (1 - d / (0.12 * m)) ** 2 * (1 - stage(p, 0.45, 0.5));
          x += dx / d * f;
          y += dy / d * f;
        }
      }
      X[j] = x; Y[j] = y; A[j] = a;
    }
    for (let c = 0; c < POINTS - 1; c += CHUNK) {
      const end = Math.min(c + CHUNK, POINTS - 1);
      let sum = 0;
      for (let k = c; k <= end; k++) sum += A[k];
      const alpha = sum / (end - c + 1);
      if (alpha < 0.004) continue;
      ctx.globalAlpha = Math.min(alpha, 1);
      ctx.beginPath();
      let open = false;
      for (let k = c; k <= end; k++) {
        if (A[k] <= 0) { open = false; continue; }
        if (open && Math.hypot(X[k] - X[k - 1], Y[k] - Y[k - 1]) < gap) ctx.lineTo(X[k], Y[k]);
        else ctx.moveTo(X[k], Y[k]);
        open = true;
      }
      ctx.stroke();
    }
  }
  ctx.restore();
}
