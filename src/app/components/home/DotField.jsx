"use client";
import { useEffect, useRef } from "react";

// Interactive dot grid behind a section: dots near the pointer grow, turn red
// and get nudged away; with no pointer (touch screens) a slow diagonal wave
// runs through the grid instead. Pauses when off screen.
export default function DotField({ gap = 26 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return undefined;
    const g = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -9999, y: -9999, active: false };
    let W = 0;
    let H = 0;
    let dots = [];
    let raf = 0;
    let visible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = host.clientWidth;
      H = host.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      for (let y = gap / 2; y < H; y += gap) for (let x = gap / 2; x < W; x += gap) dots.push({ x, y, ox: 0, oy: 0 });
    };

    const RADIUS = 150;
    function frame(now) {
      g.clearRect(0, 0, W, H);
      const t = now / 1000;
      for (const d of dots) {
        let k = 0; // 0 = resting, 1 = right under the pointer
        let tx = 0;
        let ty = 0;
        if (pointer.active) {
          const dx = d.x - pointer.x;
          const dy = d.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < RADIUS) {
            k = 1 - dist / RADIUS;
            k *= k;
            tx = (dx / (dist || 1)) * k * 14;
            ty = (dy / (dist || 1)) * k * 14;
          }
        } else if (!reduce) {
          // idle wave
          const w = Math.sin((d.x + d.y) / 140 - t * 1.6);
          k = Math.max(0, w) ** 6 * 0.55;
        }
        d.ox += (tx - d.ox) * 0.15;
        d.oy += (ty - d.oy) * 0.15;
        const r = 1.1 + k * 3.2;
        g.fillStyle = k > 0.04 ? `rgba(214,40,40,${0.25 + k * 0.75})` : "rgba(20,20,20,.2)";
        g.beginPath();
        g.arc(d.x + d.ox, d.y + d.oy, r, 0, Math.PI * 2);
        g.fill();
      }
      if (visible && !reduce) raf = requestAnimationFrame(frame);
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    const io = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting;
      if (visible && !was && !reduce) raf = requestAnimationFrame(frame);
    });
    io.observe(host);

    const onMove = (e) => {
      if (e.pointerType === "touch") return;
      const r = host.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.active = true;
      if (reduce) frame(performance.now());
    };
    const onLeave = () => {
      pointer.active = false;
    };
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, [gap]);

  return <canvas ref={canvasRef} aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none" }} />;
}
