"use client";

import { useEffect, useRef } from "react";
import { startWeaving } from "@/lib/metamorphosis/weaving";

export function Weaving() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => startWeaving(canvas.current!), []);

  return <canvas ref={canvas} aria-hidden="true" />;
}
