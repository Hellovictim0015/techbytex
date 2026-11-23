"use client";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import DotField from "./DotField";
import { HOME_SERVICES } from "./HomeSections";
import XMark from "../redesign/XMark";

// Pointer spotlight + slight 3D tilt, driven by CSS variables on the card.
function onMove(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--mx", `${x * 100}%`);
  el.style.setProperty("--my", `${y * 100}%`);
  el.style.setProperty("--rx", `${(0.5 - y) * 6}deg`);
  el.style.setProperty("--ry", `${(x - 0.5) * 8}deg`);
}
function onLeave(e) {
  const el = e.currentTarget;
  el.style.setProperty("--rx", "0deg");
  el.style.setProperty("--ry", "0deg");
}

const num = (i) => String(i + 1).padStart(2, "0");

// "Seven services" on an interactive dot field, plus a closing call-to-action
// card that fills the last cell of the grid.
export default function ServicesSection() {
  return (
    <section id="services" style={{ position: "relative", padding: "100px 0 120px", overflow: "hidden" }}>
      <DotField />
      <div
        aria-hidden="true"
        style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(ellipse at 50% 35%, rgba(255,255,255,0) 40%, rgba(255,255,255,.7) 100%)" }}
      />
      <div className="tx-wrap" style={{ position: "relative", display: "flex", flexDirection: "column", gap: 56 }}>
        <div className="tx-rv tx-split">
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <span className="tx-eyebrow">What we do</span>
            <h2 className="tx-h2">
              Seven services.{" "}
              <br />
              One team. <span style={{ color: "var(--tx-accent)" }}>Zero confusion.</span>
            </h2>
          </div>
          <p className="tx-lead">Every service below shows exactly what you get — so you know what you are paying for before we start.</p>
        </div>

        <div className="tx-svc-grid">
          {HOME_SERVICES.map(({ Icon, title, text, chips, href }, i) => {
            const dark = i === 0;
            return (
              <Link
                key={title}
                href={href}
                onPointerMove={onMove}
                onPointerLeave={onLeave}
                className={`tx-spot ${dark ? "tx-spot-dark tx-span2" : ""}`}
                aria-label={`${title} — ${text}`}
              >
                <span className="tx-spot-num tx-display" aria-hidden="true">
                  {num(i)}
                </span>
                <span className="tx-spot-icon">
                  <Icon size={dark ? 30 : 26} strokeWidth={1.7} />
                </span>
                <h3 style={{ fontSize: dark ? "clamp(26px, 2.6vw, 34px)" : 23, fontWeight: 700, position: "relative" }}>{title}</h3>
                <p className="tx-spot-text">{text}</p>
                <span className="tx-spot-label">What you get</span>
                <span style={{ display: "flex", flexWrap: "wrap", gap: 7, position: "relative" }}>
                  {chips.map((c) => (
                    <span key={c} className="tx-spot-chip">
                      {c}
                    </span>
                  ))}
                </span>
                <span className="tx-spot-arrow" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
                {dark && <XMark size={300} fill="#fff" style={{ position: "absolute", right: -60, top: -60, opacity: 0.06 }} />}
              </Link>
            );
          })}

          <Link href="/contact" onPointerMove={onMove} onPointerLeave={onLeave} className="tx-spot tx-spot-red">
            <span className="tx-spot-num tx-display" aria-hidden="true">
              ?
            </span>
            <span className="tx-spot-icon">
              <MessageCircle size={26} strokeWidth={1.7} />
            </span>
            <h3 style={{ fontSize: 26, fontWeight: 800, position: "relative" }}>Not sure what you need?</h3>
            <p className="tx-spot-text">Tell us your idea. We will suggest the right mix — and a fixed quote — within 24 hours.</p>
            <span className="tx-btn" style={{ alignSelf: "flex-start", marginTop: "auto", background: "#fff", color: "var(--tx-accent)", minHeight: 46, fontSize: 15, position: "relative" }}>
              Talk to us <ArrowUpRight size={16} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
