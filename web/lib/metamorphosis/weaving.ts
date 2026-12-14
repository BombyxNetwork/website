import { smoothstep } from "./ease";
import { release } from "./release";
import { COCOON, drawThreads, makeThreads, profile, project, type Scene } from "./threads";

function light(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number, intensity: number) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
  gradient.addColorStop(0, "#fff4da");
  gradient.addColorStop(0.09, "#ffc46fba");
  gradient.addColorStop(0.34, "#ffab5350");
  gradient.addColorStop(1, "#ff9e3700");
  ctx.fillStyle = gradient;
  ctx.globalAlpha = intensity;
  ctx.fillRect(x - radius, y - radius, 2 * radius, 2 * radius);
}

function wind(ctx: CanvasRenderingContext2D, scene: Scene, side: number, t: number) {
  const { width, height, m } = scene;
  const point = { x: 0, y: 0, z: 0 };
  const phase = side > 0 ? 0 : 1.8;
  const base = side * (0.55 + 0.26 * Math.sin(0.81 * t + phase));
  const angle = Math.PI / 2 + side * (0.77 + 0.28 * Math.sin(1.12 * t));
  const surface = (turn: number) => {
    const x = base * Math.cos(turn * 0.72) - side * 0.34 * Math.sin(turn * 0.72);
    const r = COCOON.b * Math.sqrt(1 - x * x) * profile(x);
    const a = angle - turn;
    return project(scene, m, COCOON.a * x, r * Math.cos(a), r * Math.sin(a), point);
  };
  const { x, y } = surface(0);
  const end = side < 0 ? 0 : width;
  const reach = end - x;
  const count = scene.mobile ? 30 : 54;
  const amplitude = height * (scene.mobile ? 0.62 : 0.84);
  const spark = (t * 0.33 + phase) % 1;
  const shine = ctx.createLinearGradient(x, y, end, y);
  shine.addColorStop(0, "#fff6de66");
  shine.addColorStop(1 - spark, "#fff4d7");
  shine.addColorStop(1, "#fff6de00");
  ctx.lineWidth = 0.85;
  ctx.strokeStyle = "#f3efe6";
  for (let i = 0; i <= count; i++) {
    const highlight = i === count;
    const f = highlight ? 0.5 : i / (count - 1);
    const offset = (f - 0.5) * amplitude;
    const wave = 0.77 * t + phase + f * 1.7;
    const tail = height * 0.5 + amplitude * (0.16 * Math.sin(wave + 2.4) - side * 0.12) + offset * 0.36;
    const arc = amplitude * 0.48 * Math.sin(wave) + offset * 0.8 * Math.sin(t * 0.48 + phase);
    if (highlight) {
      ctx.strokeStyle = shine;
      ctx.lineWidth = 1.2;
      ctx.globalAlpha = Math.sin(spark * Math.PI);
    } else {
      ctx.globalAlpha = 0.045 + 0.095 * Math.sin(Math.PI * f) ** 2;
    }
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + reach * 0.36, y + side * arc, end - reach * 0.34, height - tail - offset * 0.62, end, tail);
    ctx.stroke();
  }

  ctx.strokeStyle = "#fff3d5";
  for (let j = 1; j <= 120; j++) {
    ctx.beginPath();
    ctx.moveTo(point.x, point.y);
    surface(j * 0.08);
    ctx.lineTo(point.x, point.y);
    ctx.globalAlpha = smoothstep(-0.04, 0.14, point.z) * (1 - j / 120) ** 2;
    ctx.stroke();
  }
  light(ctx, x, y, m * 0.14, 0.68);
  light(ctx, x, y, m * 0.028, 1);
}

export function startWeaving(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const threads = makeThreads(100);
  const pointer = { active: false, x: 0, y: 0 };
  let scene: Scene;
  let frame = 0;
  let visible = false;
  let time = 0;
  let last = 0;

  function draw(now: number) {
    if (!ctx) return;
    if (last) time += Math.min(now - last, 50) / 1000;
    last = now;
    const { width, height, m } = scene;
    scene.cy = height * (0.5 + 0.024 * Math.sin(time * 0.86));
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    light(ctx, scene.cx, scene.cy, m * 0.32, 0.22 + 0.06 * Math.sin(time * 1.45));
    const clock = { t: time, spin: time * 0.54 };
    drawThreads(ctx, scene, threads, 0.56, clock, pointer, 1, release(scene, 0.56, undefined, time));
    wind(ctx, scene, -1, time);
    wind(ctx, scene, 1, time);
    ctx.restore();
    if (!motion.matches && visible && !document.hidden) frame = requestAnimationFrame(draw);
  }

  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    if (visible && scene && !document.hidden) draw(0);
  }

  function resize() {
    const width = canvas.clientWidth, height = canvas.clientHeight;
    if (!ctx || !width || !height) return;
    const dpr = Math.min(window.devicePixelRatio, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    scene = { width, height, m: Math.min(height * 1.54, width * 0.91), cx: width / 2, cy: height / 2, mobile: width < 720 };
    sync();
  }

  const size = new ResizeObserver(resize);
  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  size.observe(canvas);
  view.observe(canvas);
  document.addEventListener("visibilitychange", sync);
  motion.addEventListener("change", sync);
  return () => {
    cancelAnimationFrame(frame);
    size.disconnect();
    view.disconnect();
    document.removeEventListener("visibilitychange", sync);
    motion.removeEventListener("change", sync);
  };
}
