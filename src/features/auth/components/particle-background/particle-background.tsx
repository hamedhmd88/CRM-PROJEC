"use client";

import { useEffect, useRef } from "react";

/** Draw a small, bounded network only while the page is visible. */
export function ParticleBackground() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      width = 0,
      height = 0,
      last = 0;
    let points: { x: number; y: number; vx: number; vy: number }[] = [];
    function resize() {
      if (!canvas || !ctx) return;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const ratio = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      points = Array.from(
        { length: Math.min(60, Math.round((width * height) / 22000)) },
        () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 12,
          vy: (Math.random() - 0.5) * 12,
        }),
      );
      draw(0);
    }
    function draw(time: number) {
      if (!ctx || document.hidden) return;
      const dt = last ? Math.min((time - last) / 1000, 0.1) : 0;
      last = time;
      ctx.clearRect(0, 0, width, height);
      const light = document.documentElement.dataset.theme === "light";
      const color = light ? "45,100,170" : "125,173,244";
      points.forEach((p, i) => {
        if (!motion.matches) {
          p.x = (p.x + p.vx * dt + width) % width;
          p.y = (p.y + p.vy * dt + height) % height;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color},.55)`;
        ctx.fill();
        for (let j = i + 1; j < points.length; j++) {
          const q = points[j],
            distance = Math.hypot(p.x - q.x, p.y - q.y);
          if (distance > 135) continue;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(${color},${0.23 * (1 - distance / 135)})`;
          ctx.stroke();
        }
      });
    }
    function tick(time: number) {
      if (time - last >= 50) draw(time);
      if (!document.hidden && !motion.matches)
        frame = requestAnimationFrame(tick);
    }
    function restart() {
      cancelAnimationFrame(frame);
      last = 0;
      if (!document.hidden) {
        draw(0);
        if (!motion.matches) frame = requestAnimationFrame(tick);
      }
    }
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    restart();
    const theme = new MutationObserver(restart);
    theme.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    document.addEventListener("visibilitychange", restart);
    motion.addEventListener("change", restart);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      theme.disconnect();
      document.removeEventListener("visibilitychange", restart);
      motion.removeEventListener("change", restart);
    };
  }, []);
  return (
    <canvas ref={ref} className="particle-background" aria-hidden="true" />
  );
}
