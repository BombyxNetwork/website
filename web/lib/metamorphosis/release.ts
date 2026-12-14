import { easeInOutCubic, lerp, smoothstep, stage } from "./ease";
import type { Scene } from "./threads";
import type { Silk } from "./silk";

export type Release = {
  x: number; y: number; unfurl: number; lift: number; width: number; height: number;
  silk?: Silk; gather: number;
};

export function release(scene: Scene, p: number, silk: Silk | undefined, time: number): Release {
  const gather = silk ? smoothstep(0.845, 0.995, p) : 0;
  if (silk && gather > 0) silk.update(time);
  return {
    x: scene.cx,
    y: scene.cy,
    unfurl: easeInOutCubic(stage(p, 0.76, 0.915)),
    lift: smoothstep(0.81, 0.94, p),
    width: scene.width,
    height: scene.height,
    silk,
    gather,
  };
}

export function releasePoint(r: Release, i: number, rise: number, bend: number, phase: number, s: number, t: number, m: number, out: { x: number; y: number }): number {
  const g2 = (i * 0.754877) % 1, g3 = (i * 0.569840) % 1, g4 = (i * 0.832981) % 1;
  const W = r.width, H = r.height;
  const tx = r.x + (g2 + g4 - 1) * Math.min(W, H * 1.4) * 0.42;
  const ty = lerp(H * 0.6, -H * 0.12, rise);
  const cx = lerp(r.x, tx, r.unfurl), cy = lerp(r.y, ty, r.unfurl);
  const length = m * lerp(0.2, 0.42, g3) * lerp(0.4, 1, r.unfurl);
  const lean = (tx - r.x) / W * 0.45 + (g4 - 0.5) * 0.16 + 0.05 * Math.sin(0.3 * t + phase);
  const sway = 0.03 * m * bend * Math.sin(Math.PI * (s + 0.15 * Math.sin(0.25 * t + phase)));
  const sin = Math.sin(lean), cos = Math.cos(lean);
  const along = (0.5 - s) * length;
  out.x = cx + sin * along + cos * sway;
  out.y = cy - cos * along + sin * sway;
  const vertical = smoothstep(0, 0.15, rise) * (1 - smoothstep(0.6, 1, rise));
  return 0.4 * Math.sin(Math.PI * s) * (1 - 0.6 * Math.abs(g2 + g4 - 1)) * lerp(1, vertical, r.unfurl);
}
