import { clamp, easeInOutCubic, stage } from "./ease";
import { drawLight } from "./opening";
import { POINTS, drawThreads, makeThreads, type Clock, type Pointer, type Scene } from "./threads";
import { createSilk } from "./silk";
import { release } from "./release";

export const ACTS = [0, 0.1, 0.3, 0.5, 0.62, 0.78, 1] as const;

export function lineOpacity(p: number, act: number) {
  if (act === 5) return easeInOutCubic(stage(stage(p, 0.78, 1), 0.55, 0.8));
  if (p < ACTS[act] || p >= ACTS[act + 1]) return 0;
  const q = stage(p, ACTS[act], ACTS[act + 1]);
  if (act === 0 && q <= 0.75) return 1;
  return q < 0.25 ? easeInOutCubic(q / 0.25) : q > 0.75 ? 1 - easeInOutCubic((q - 0.75) / 0.25) : 1;
}

type Frame = { progress: number; fps: number; count: number };
type Options = { ribbon: HTMLElement; story: HTMLElement; canvas: HTMLCanvasElement; reducedMotion: boolean; lockedProgress?: number; onFrame: (frame: Frame) => void };

export function startEngine({ ribbon, story, canvas, reducedMotion, lockedProgress, onFrame }: Options) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return () => {};
  story.dataset.motion = reducedMotion ? "reduced" : "full";
  let scene: Scene;
  let silk: ReturnType<typeof createSilk>;
  let dpr = 1;
  let threads = makeThreads(180);
  const pointer: Pointer = { x: 0, y: 0, active: false };
  let target = lockedProgress ?? 0;
  let p = target;
  let raf = 0;
  let resizeTimer: ReturnType<typeof setTimeout>;
  let last = 0;
  const clock: Clock = { t: 0, spin: 0 };
  let slowFrames = 0;
  let stride = 1;
  let fps = 60;
  let wasHidden = document.hidden;
  let initialized = false;

  function readProgress() {
    const travel = story.offsetHeight - window.innerHeight;
    target = lockedProgress ?? clamp(travel > 0 ? window.scrollY / travel : 0);
  }

  function draw() {
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "#0A0A0B";
    ctx.fillRect(0, 0, scene.width, scene.height);
    const still = reducedMotion || lockedProgress !== undefined;
    const at = reducedMotion ? 1 : p;
    const c: Clock = still ? { t: 0, spin: 0 } : clock;
    const q = release(scene, at, reducedMotion ? undefined : silk, c.t);
    drawLight(ctx, scene, at, c.t, q);
    drawThreads(ctx, scene, threads, at, c, pointer, stride, q);
    onFrame({ progress: p, fps, count: Math.ceil(threads.length / stride) });
  }

  function resize() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const mobile = width < 768;
    scene = { width, height, mobile, m: Math.min(width, height), cx: width / 2, cy: height * 0.44 };
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    threads = makeThreads(mobile ? 90 : 180);
    silk = createSilk(width, height, ribbon.offsetWidth, ribbon.offsetHeight, POINTS);
    readProgress();
    if (!initialized) { p = target; initialized = true; }
    if (reducedMotion) draw();
  }

  function frame(now: number) {
    const delta = last === 0 ? 1000 / 60 : now - last;
    last = now;
    const dt = Math.min(delta, 50) / 1000;
    clock.t += dt;
    clock.spin += dt * 0.3 * (1 - stage(p, 0.5, 0.58));
    fps += (1000 / Math.max(delta, 1) - fps) * 0.08;
    p += (target - p) * 0.08;
    if (Math.abs(target - p) < 0.00001) p = target;
    const start = performance.now();
    draw();
    slowFrames = performance.now() - start > 22 || delta > 22 ? slowFrames + 1 : 0;
    if (slowFrames >= 30 && stride === 1) stride = 2;
    raf = requestAnimationFrame(frame);
  }

  function onResize() { clearTimeout(resizeTimer); resizeTimer = setTimeout(resize, 150); }
  function onPointer(event: PointerEvent) { pointer.x = event.clientX; pointer.y = event.clientY; pointer.active = event.pointerType === "mouse"; }
  function onPointerLeave() { pointer.active = false; }
  function onVisibility() {
    if (document.hidden) { cancelAnimationFrame(raf); wasHidden = true; }
    else if (wasHidden) {
      wasHidden = false;
      last = 0;
      readProgress();
      if (!reducedMotion) raf = requestAnimationFrame(frame);
    }
  }

  resize();
  if (!reducedMotion && !document.hidden) raf = requestAnimationFrame(frame);
  window.addEventListener("scroll", readProgress, { passive: true });
  window.addEventListener("resize", onResize);
  window.addEventListener("pointermove", onPointer, { passive: true });
  document.addEventListener("pointerleave", onPointerLeave);
  document.addEventListener("visibilitychange", onVisibility);
  return () => {
    cancelAnimationFrame(raf);
    clearTimeout(resizeTimer);
    window.removeEventListener("scroll", readProgress);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("pointermove", onPointer);
    document.removeEventListener("pointerleave", onPointerLeave);
    document.removeEventListener("visibilitychange", onVisibility);
  };
}
