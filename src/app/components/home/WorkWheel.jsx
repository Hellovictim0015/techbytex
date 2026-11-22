"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import DottedGlobe from "./DottedGlobe";

const unoptimized = (src) => typeof src === "string" && !src.startsWith("/");
const CARDS = 14;
const RADIUS = 820; // half of the 1640px circle
const LAP = 80; // seconds per turn at normal speed

// Portfolio projects on a turning half-circle above a dotted, spinning Earth.
// The first time the section comes into view the wheel whirls fast for a few
// seconds, then eases down to its normal speed. Hovering pauses it. Cards
// show only the screenshot, with the name and stack on a dark fade inside it.
export default function WorkWheel({ projects = [], title = "Real products, live and in use.", eyebrow = "Selected work", intro, cta = true }) {
  const stageRef = useRef(null);
  const wheelRef = useRef(null);
  const list = projects.filter((p) => p.image);
  const cards = Array.from({ length: list.length ? CARDS : 0 }, (_, i) => ({ ...list[i % list.length], key: i, deg: (360 / CARDS) * i }));

  useEffect(() => {
    const wheel = wheelRef.current;
    const stage = stageRef.current;
    if (!wheel || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    gsap.registerPlugin(ScrollTrigger);
    const spin = gsap.to(wheel, { rotation: 360, duration: LAP, ease: "none", repeat: -1 });
    let hovering = false;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: stage,
        start: "top 85%",
        once: true,
        onEnter: () => {
          // Whirl, then settle to normal speed after ~3 s.
          spin.timeScale(14);
          gsap.to(spin, { timeScale: hovering ? 0 : 1, duration: 1.4, delay: 1.8, ease: "power3.out" });
        },
      });
    }, stage);
    const onEnter = () => {
      hovering = true;
      gsap.to(spin, { timeScale: 0, duration: 0.5, overwrite: true });
    };
    const onLeave = () => {
      hovering = false;
      gsap.to(spin, { timeScale: 1, duration: 0.6, overwrite: true });
    };
    wheel.addEventListener("mouseenter", onEnter);
    wheel.addEventListener("mouseleave", onLeave);
    return () => {
      wheel.removeEventListener("mouseenter", onEnter);
      wheel.removeEventListener("mouseleave", onLeave);
      spin.kill();
      ctx.revert();
    };
  }, []);

  if (list.length === 0) return null;

  return (
    <section id="work" style={{ padding: "110px 0 0", background: "var(--tx-card)", borderTop: "1px solid var(--tx-line)", borderBottom: "1px solid var(--tx-line)", overflow: "hidden" }}>
      <div className="tx-wrap tx-rv" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 16 }}>
        <span className="tx-eyebrow">{eyebrow}</span>
        <h2 className="tx-h2" style={{ maxWidth: 760, fontSize: "clamp(32px, 4.6vw, 58px)" }}>
          {title}
        </h2>
        <p style={{ fontSize: 17, lineHeight: 1.6, color: "var(--tx-muted)", maxWidth: 560 }}>
          {intro || "Websites, apps and online stores we have designed and built — hover to pause the wheel."}
        </p>
      </div>

      <div
        ref={stageRef}
        style={{
          position: "relative",
          height: 760,
          marginTop: 30,
          maskImage: "linear-gradient(90deg, transparent 0%, black 14%, black 86%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(90deg, transparent 0%, black 14%, black 86%, transparent 100%)",
        }}
      >
        <DottedGlobe radius={440} />
        <div aria-hidden="true" style={{ position: "absolute", left: "50%", top: 260, width: 1640, height: 1640, marginLeft: -RADIUS, borderRadius: "50%", border: "1.5px dashed var(--tx-line)" }} />
        <ul ref={wheelRef} style={{ position: "absolute", left: "50%", top: 240, width: 1640, height: 1640, listStyle: "none", padding: 0, margin: `0 0 0 ${-RADIUS}px` }}>
          {cards.map((p) => (
            <li
              key={p.key}
              aria-hidden={p.key >= list.length ? "true" : undefined}
              style={{ position: "absolute", left: "50%", top: "50%", width: 250, height: 340, marginLeft: -125, marginTop: -170, transform: `rotate(${p.deg}deg) translateY(-${RADIUS}px)` }}
            >
              <Link
                href={p.slug ? `/portfolio/${p.slug}` : "/portfolio"}
                tabIndex={p.key >= list.length ? -1 : undefined}
                className="tx-arc-card"
                style={{
                  position: "relative",
                  display: "block",
                  width: "100%",
                  height: "100%",
                  borderRadius: 30,
                  overflow: "hidden",
                  background: "var(--tx-accent-soft)",
                  border: "1px solid var(--tx-line)",
                  boxShadow: "0 30px 60px -30px rgba(20,20,20,.45)",
                  isolation: "isolate",
                }}
              >
                <Image src={p.image} alt={p.altText || p.title} fill sizes="250px" unoptimized={unoptimized(p.image)} style={{ objectFit: "cover" }} />
                <span aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(20,20,20,.88) 0%, rgba(20,20,20,.45) 32%, rgba(20,20,20,0) 58%)" }} />
                {p.category && (
                  <span style={{ position: "absolute", top: 14, left: 14, padding: "5px 11px", borderRadius: 999, background: "rgba(255,255,255,.92)", fontSize: 11, fontWeight: 800, color: "var(--tx-ink)" }}>
                    {p.category}
                  </span>
                )}
                <span style={{ position: "absolute", left: 18, right: 18, bottom: 18, display: "flex", flexDirection: "column", gap: 4, textAlign: "left" }}>
                  <span className="tx-display" style={{ fontWeight: 800, fontSize: 21, lineHeight: 1.15, color: "#fff", textShadow: "0 2px 12px rgba(0,0,0,.35)" }}>
                    {p.title}
                  </span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: "#FFB4AC", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {(p.technologies || []).slice(0, 3).join(" · ") || p.subtitle}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {cta && (
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 120, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 10, padding: "0 16px" }}>
            <Link className="tx-btn tx-btn-ink" href="/portfolio" style={{ fontSize: 15 }}>
              See all our work <ArrowRight size={16} />
            </Link>
            <a className="tx-btn tx-btn-line" href="#contact" style={{ fontSize: 15, background: "#fff" }}>
              Build yours next
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
