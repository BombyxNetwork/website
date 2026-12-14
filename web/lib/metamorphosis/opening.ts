import { easeInOutCubic, easeOutCubic, lerp, stage } from "./ease";
import { mouthPoint, type Scene } from "./threads";
import type { Release } from "./release";

function glow(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number, alpha: number, rgb: string) {
  if (alpha <= 0.002 || radius <= 0) return;
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, `rgba(${rgb},${alpha})`);
  g.addColorStop(0.4, `rgba(${rgb},${alpha * 0.35})`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

const SILK = "243,239,230", EMBER = "232,182,90";

export function drawLight(ctx: CanvasRenderingContext2D, scene: Scene, p: number, t: number, q: Release) {
  const { cx, cy, m } = scene;
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const gather = stage(p, 0.16, 0.28) * (1 - stage(p, 0.36, 0.46));
  glow(ctx, cx, cy, 0.07 * m, 0.22 * gather * (0.8 + 0.2 * Math.sin(t * 2.2)), SILK);
  const seal = stage(p, 0.5, 0.62) * (1 - stage(p, 0.62, 0.68));
  glow(ctx, cx, cy, 0.2 * m, 0.1 * seal * (0.65 + 0.35 * Math.sin(t * 2.2)), SILK);
  const open = easeOutCubic(stage(p, 0.62, 0.72));
  if (open > 0 && q.gather < 1) {
    ctx.globalAlpha = 1 - q.gather;
    const mouth = mouthPoint(scene);
    const travel = easeInOutCubic(stage(p, 0.74, 0.92));
    const x = lerp(mouth.x, q.x, travel), y = lerp(mouth.y, q.y, travel);
    glow(ctx, x, y, lerp(0.06, 0.42, open) * m * lerp(1, 1.2, travel), 0.34 * open * lerp(1, 0.25, travel) * lerp(1, 0.7, q.lift), EMBER);
    glow(ctx, x, y, 0.07 * m, 0.5 * open * (1 - travel), EMBER);
  }
  ctx.restore();
}
