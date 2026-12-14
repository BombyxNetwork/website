export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
export const lerp = (a: number, b: number, progress: number) => a + (b - a) * progress;
export const stage = (progress: number, start: number, end: number) => clamp((progress - start) / (end - start));
export const smoothstep = (edge0: number, edge1: number, x: number) => {
  const k = clamp((x - edge0) / (edge1 - edge0));
  return k * k * (3 - 2 * k);
};
export const easeInCubic = (x: number) => x * x * x;
export const easeOutCubic = (x: number) => 1 - (1 - x) ** 3;
export const easeInOutCubic = (x: number) => x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
