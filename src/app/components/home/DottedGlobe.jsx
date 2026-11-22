"use client";
import { useEffect, useRef } from "react";
import LAND from "../../data/globe-dots.json";

// The top half of a slowly turning Earth drawn from land dots (data/globe-dots.json,
// generated once from Natural Earth 110m land), with a few country labels.
// Plain <canvas>; pauses when off screen.

const PLACES = [
  { name: "India", lat: 21, lon: 79, home: true },
  { name: "Japan", lat: 36.2, lon: 138.3 },
  { name: "Singapore", lat: 1.35, lon: 103.8 },
  { name: "UAE", lat: 24, lon: 54 },
  { name: "UK", lat: 53, lon: -2 },
  { name: "Germany", lat: 51, lon: 10 },
  { name: "USA", lat: 39, lon: -98 },
  { name: "Canada", lat: 57, lon: -106 },
  { name: "Brazil", lat: -10, lon: -53 },
  { name: "Australia", lat: -25, lon: 134 },
  { name: "South Africa", lat: -29, lon: 24 },
];

const RAD = Math.PI / 180;
// Look from a little south of the equator so the busy middle latitudes
// (India, Africa, Asia) fill the visible top half, not the Arctic.
const TILT = -18 * RAD;

export default function DottedGlobe({ radius = 440 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = radius * 2 + 40;
    const H = radius + 30;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    const g = canvas.getContext("2d");
    g.scale(dpr, dpr);
    const cx = W / 2;
    const cy = radius + 20; // sphere centre sits on the bottom edge
    const accent = getComputedStyle(canvas).getPropertyValue("--tx-accent").trim() || "#d62828";
    const fontFamily = getComputedStyle(document.body).fontFamily; // canvas cannot read CSS variables
    const sinT = Math.sin(TILT);
    const cosT = Math.cos(TILT);
    const land = LAND.map(([lat, lon]) => [lat * RAD, lon * RAD]);

    // Orthographic projection around longitude `rot`.
    const project = (phi, lam, rot) => {
      const d = lam - rot;
      const cosPhi = Math.cos(phi);
      const depth = sinT * Math.sin(phi) + cosT * cosPhi * Math.cos(d);
      return {
        depth,
        x: cx + radius * cosPhi * Math.sin(d),
        y: cy - radius * (cosT * Math.sin(phi) - sinT * cosPhi * Math.cos(d)),
      };
    };

    let rot = 60 * RAD; // start with India facing us
    let last = null;
    let raf = 0;
    let visible = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function draw(now) {
      if (last !== null && !reduce) rot -= ((now - last) / 1000) * 5 * RAD; // ~5°/s eastward spin
      last = now;
      g.clearRect(0, 0, W, H);

      // soft sphere + rim
      const grad = g.createRadialGradient(cx, cy - radius * 0.35, radius * 0.1, cx, cy, radius);
      grad.addColorStop(0, "rgba(253,235,234,.9)");
      grad.addColorStop(1, "rgba(253,235,234,0)");
      g.fillStyle = grad;
      g.beginPath();
      g.arc(cx, cy, radius, Math.PI, 2 * Math.PI);
      g.fill();
      g.strokeStyle = "rgba(214,40,40,.18)";
      g.lineWidth = 1.2;
      g.beginPath();
      g.arc(cx, cy, radius, Math.PI, 2 * Math.PI);
      g.stroke();

      // land dots, brighter towards the front
      g.fillStyle = accent;
      for (const [phi, lam] of land) {
        const p = project(phi, lam, rot);
        if (p.depth <= 0 || p.y > cy) continue;
        g.globalAlpha = 0.2 + p.depth * 0.6;
        g.beginPath();
        g.arc(p.x, p.y, 1.1 + p.depth * 1.3, 0, Math.PI * 2);
        g.fill();
      }
      g.globalAlpha = 1;

      // country labels on the visible face
      g.font = `700 13px ${fontFamily}`;
      g.textAlign = "center";
      for (const place of PLACES) {
        const p = project(place.lat * RAD, place.lon * RAD, rot);
        if (p.depth < 0.25 || p.y > cy - 14) continue;
        const a = Math.min(1, (p.depth - 0.25) * 2.5);
        g.globalAlpha = a;
        if (place.home) {
          const pulse = 6 + ((now / 120) % 14);
          g.strokeStyle = accent;
          g.lineWidth = 1.5;
          g.globalAlpha = a * (1 - (pulse - 6) / 14);
          g.beginPath();
          g.arc(p.x, p.y, pulse, 0, Math.PI * 2);
          g.stroke();
          g.globalAlpha = a;
        }
        g.fillStyle = place.home ? accent : "#141414";
        g.beginPath();
        g.arc(p.x, p.y, place.home ? 4.5 : 3, 0, Math.PI * 2);
        g.fill();
        const label = place.home ? `${place.name} · HQ` : place.name;
        const w = g.measureText(label).width + 16;
        g.fillStyle = place.home ? accent : "rgba(255,255,255,.92)";
        g.beginPath();
        g.roundRect(p.x - w / 2, p.y - 30, w, 20, 10);
        g.fill();
        g.fillStyle = place.home ? "#fff" : "#141414";
        g.fillText(label, p.x, p.y - 16);
      }
      g.globalAlpha = 1;

      if (visible && !reduce) raf = requestAnimationFrame(draw);
    }

    const io = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting;
      if (visible && !was && !reduce) {
        last = null;
        raf = requestAnimationFrame(draw);
      }
    });
    io.observe(canvas);
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [radius]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ position: "absolute", left: "50%", bottom: 0, width: radius * 2 + 40, height: radius + 30, marginLeft: -(radius + 20), pointerEvents: "none" }}
    />
  );
}
