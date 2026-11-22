"use client";
import { Fragment, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import XMark from "../redesign/XMark";

const outline = (color) => ({ color: "transparent", WebkitTextStroke: `2px ${color}` });

// [text, style] — "x" entries become the TechByteX mark.
const TOP = [
  ["Websites"],
  ["x", "red"],
  ["Mobile Apps", "outline-ink"],
  ["x", "red"],
  ["E-commerce"],
  ["x", "red"],
  ["Software", "outline-ink"],
  ["x", "red"],
  ["Websites"],
];
const BOTTOM = [
  ["AI Automation", "outline-red"],
  ["x", "ink"],
  ["UI/UX Design", "red"],
  ["x", "ink"],
  ["Marketing", "outline-red"],
  ["x", "ink"],
  ["Websites", "red"],
  ["x", "ink"],
  ["Apps", "outline-red"],
];

function Row({ items }) {
  return items.map(([text, kind], i) => (
    <Fragment key={i}>
      {text === "x" ? (
        <XMark size="0.78em" fill={kind === "red" ? "var(--tx-accent)" : "var(--tx-ink)"} style={{ flex: "none", alignSelf: "center" }} />
      ) : (
        <span
          style={
            kind === "outline-ink"
              ? outline("var(--tx-ink)")
              : kind === "outline-red"
                ? outline("var(--tx-accent)")
                : kind === "red"
                  ? { color: "var(--tx-accent)" }
                  : undefined
          }
        >
          {text}
        </span>
      )}
    </Fragment>
  ));
}

// Two huge lines of service names: scrolling down moves the top line left and
// the bottom line right (GSAP ScrollTrigger, scrubbed to the scrollbar).
export default function KineticBand() {
  const sectionRef = useRef(null);
  const topRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const scrollTrigger = (extra) => ({
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 0.6,
        ...extra,
      });
      // x: 0 resets the CSS starting offset so GSAP only uses xPercent.
      gsap.fromTo(topRef.current, { x: 0, xPercent: 0 }, { xPercent: -40, ease: "none", scrollTrigger: scrollTrigger() });
      gsap.fromTo(bottomRef.current, { x: 0, xPercent: -40 }, { xPercent: 0, ease: "none", scrollTrigger: scrollTrigger() });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const band = {
    display: "flex",
    alignItems: "center",
    gap: "0.35em",
    whiteSpace: "nowrap",
    fontWeight: 800,
    fontSize: "clamp(56px, 10vw, 150px)",
    letterSpacing: "-0.04em",
    lineHeight: 1.05,
    width: "max-content",
    willChange: "transform",
  };

  return (
    <section ref={sectionRef} aria-hidden="true" style={{ padding: "10px 0 40px", overflow: "hidden" }}>
      <div ref={topRef} className="tx-display" style={band}>
        <Row items={TOP} />
      </div>
      <div ref={bottomRef} className="tx-display" style={{ ...band, transform: "translateX(-40%)" }}>
        <Row items={BOTTOM} />
      </div>
    </section>
  );
}
