"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// "How we work" as a car speedometer. The first time the dial comes into view
// the white needle does an ignition sweep (01 → 04 → back), then it follows
// the scroll from 01 to 04. Ticks, the red arc and the step badges light up
// as the needle passes them.

const STEPS = [
  {
    title: "Free consultation",
    text: "We understand your business, goals and budget.",
    get: "A clear plan & fixed quote",
  },
  {
    title: "Design & approve",
    text: "You see and approve the design before coding.",
    get: "Screens in Figma",
  },
  {
    title: "Build & test",
    text: "Clean code with a live preview link to track progress.",
    get: "Weekly updates",
  },
  {
    title: "Launch & support",
    text: "Domain, hosting, Google setup — and support after go-live.",
    get: "A live, working product",
  },
];

// Dial geometry in a 940×500 box: pivot at the bottom centre, arc radius 420.
const CX = 470;
const CY = 470;
const R = 420;
const ARC = `M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY}`;
const ARC_LEN = Math.PI * R;
const STEP_AT = [0.083, 0.361, 0.639, 0.917]; // where each badge sits on the dial (0 = left, 1 = right)
const TICKS = 46;

const point = (v, r) => {
  const a = Math.PI * (1 - v); // v=0 → left, v=1 → right
  // Rounded so the server and the browser print identical attributes.
  return [Math.round((CX + Math.cos(a) * r) * 100) / 100, Math.round((CY - Math.sin(a) * r) * 100) / 100];
};

export default function ProcessDial() {
  const sectionRef = useRef(null);
  const dialRef = useRef(null);

  useEffect(() => {
    const root = dialRef.current;
    const needle = root.querySelector("[data-needle]");
    const glow = root.querySelector("[data-glow]");
    const fill = root.querySelector("[data-fill]");
    const ticks = [...root.querySelectorAll("[data-tick]")];
    const badges = [...root.querySelectorAll("[data-step]")];
    const counter = sectionRef.current.querySelector("[data-count]");
    const state = { v: 0 };

    const render = () => {
      const v = Math.max(0, Math.min(1, state.v));
      const deg = -90 + v * 180;
      needle.setAttribute("transform", `rotate(${deg} ${CX} ${CY})`);
      glow.setAttribute("transform", `rotate(${deg} ${CX} ${CY})`);
      fill.style.strokeDashoffset = String(ARC_LEN * (1 - v));
      ticks.forEach((t, i) => {
        const on = i / (TICKS - 1) <= v + 0.001;
        t.style.stroke = on ? "rgba(255,255,255,.95)" : "rgba(255,255,255,.14)";
        t.style.filter = on
          ? "drop-shadow(0 0 3px rgba(255,255,255,.9))"
          : "none";
      });
      let current = 0;
      badges.forEach((b, i) => {
        const on = v >= STEP_AT[i] - 0.01;
        if (on) current = i + 1;
        b.dataset.on = on ? "1" : "0";
      });
      counter.textContent = String(Math.max(1, current)).padStart(2, "0");
    };
    render();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      state.v = 1;
      render();
      return undefined;
    }

    gsap.registerPlugin(ScrollTrigger);
    let ignited = false;
    let follow = null;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root,
        start: "top 80%",
        end: "bottom 35%",
        onUpdate: (self) => {
          if (ignited) follow?.(self.progress);
        },
        onEnter: (self) => {
          if (ignited) return;
          // Ignition sweep: to the end stop, a short hold, back, then to where the scroll is.
          gsap
            .timeline({
              onComplete: () => {
                ignited = true;
                follow = gsap.quickTo(state, "v", {
                  duration: 0.5,
                  ease: "power3.out",
                  onUpdate: render,
                });
                follow(self.progress);
              },
            })
            .to(state, {
              v: 1,
              duration: 1.05,
              ease: "power2.inOut",
              onUpdate: render,
            })
            .to(state, { v: 1, duration: 0.18 })
            .to(state, {
              v: 0,
              duration: 0.9,
              ease: "power2.inOut",
              onUpdate: render,
            });
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      style={{
        padding: "120px 0 110px",
        background: "var(--tx-ink)",
        color: "#fff",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        className="tx-wrap"
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          textAlign: "center",
        }}
      >
        <span className="tx-rv tx-eyebrow" style={{ color: "var(--tx-warm)" }}>
          How we work
        </span>
        <h2 className="tx-rv tx-h2" style={{ maxWidth: 760 }}>
          Four steps from idea to launch.
        </h2>

        <div
          ref={dialRef}
          style={{
            position: "relative",
            width: "100%",
            maxWidth: 940,
            aspectRatio: "940 / 500",
            marginTop: 30,
          }}
        >
          <svg
            viewBox="0 0 940 500"
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              overflow: "visible",
            }}
          >
            <defs>
              <radialGradient id="tx-needle-light" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#fff" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#fff" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="tx-needle" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#fff" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#fff" />
              </linearGradient>
            </defs>

            {/* soft white backlight behind the dial */}
            <ellipse
              cx={CX}
              cy={CY}
              rx="430"
              ry="430"
              fill="url(#tx-needle-light)"
              opacity="0.08"
            />

            {/* ticks */}
            {Array.from({ length: TICKS }, (_, i) => {
              const v = i / (TICKS - 1);
              const major = i % 5 === 0;
              const [x1, y1] = point(v, R + 14);
              const [x2, y2] = point(v, R + (major ? 46 : 32));
              return (
                <line
                  key={i}
                  data-tick=""
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="rgba(255,255,255,.14)"
                  strokeWidth={major ? 4 : 2}
                  strokeLinecap="round"
                  style={{ transition: "stroke .25s, filter .25s" }}
                />
              );
            })}

            {/* track + red progress arc */}
            <path
              d={ARC}
              fill="none"
              stroke="rgba(255,255,255,.14)"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              data-fill=""
              d={ARC}
              fill="none"
              stroke="var(--tx-warm)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={ARC_LEN}
              strokeDashoffset={ARC_LEN}
              style={{ filter: "drop-shadow(0 0 6px rgba(255,77,61,.7))" }}
            />

            {/* light cone that travels with the needle */}
            <g data-glow="" transform={`rotate(-90 ${CX} ${CY})`}>
              <path
                d={`M ${CX} ${CY} L ${CX - 34} ${CY - 330} A 40 40 0 0 1 ${CX + 34} ${CY - 330} Z`}
                fill="url(#tx-needle-light)"
                opacity="0.5"
              />
            </g>

            {/* needle */}
            <g
              data-needle=""
              transform={`rotate(-90 ${CX} ${CY})`}
              style={{ filter: "drop-shadow(0 0 8px rgba(255,255,255,.85))" }}
            >
              <path
                d={`M ${CX - 6} ${CY} L ${CX - 1.5} ${CY - 372} L ${CX + 1.5} ${CY - 372} L ${CX + 6} ${CY} Z`}
                fill="url(#tx-needle)"
              />
            </g>
            <circle cx={CX} cy={CY} r="20" fill="#fff" />
            <circle cx={CX} cy={CY} r="9" fill="var(--tx-accent)" />
          </svg>

          {STEPS.map((s, i) => {
            const [x, y] = point(STEP_AT[i], R);
            return (
              <div
                key={s.title}
                data-step=""
                data-on="0"
                className="tx-step"
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: `${(x / 940) * 100}%`,
                  top: `${(y / 500) * 100}%`,
                  width: 0,
                  height: 0,
                }}
              >
                <span className="tx-display tx-step-dot">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className="tx-hide-md tx-display"
                  style={{
                    position: "absolute",
                    left: -90,
                    top: 40,
                    width: 180,
                    textAlign: "center",
                    fontWeight: 700,
                    fontSize: 17,
                  }}
                >
                  {s.title}
                </span>
              </div>
            );
          })}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 12,
            marginTop: 34,
            padding: "10px 26px",
            borderRadius: 999,
            background: "rgba(255,255,255,.05)",
            border: "1px solid rgba(255,255,255,.12)",
          }}
        >
          <span
            className="tx-display"
            style={{
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: ".2em",
              color: "rgba(255,255,255,.55)",
            }}
          >
            STEP
          </span>
          <span
            data-count=""
            className="tx-display"
            style={{
              fontWeight: 800,
              fontSize: "clamp(36px, 5vw, 64px)",
              letterSpacing: "-0.05em",
              lineHeight: 0.9,
              color: "var(--tx-warm)",
              textShadow: "0 0 30px rgba(255,77,61,.45)",
            }}
          >
            01
          </span>
          <span
            className="tx-display"
            style={{
              fontSize: 15,
              fontWeight: 700,
              color: "rgba(255,255,255,.55)",
            }}
          >
            of 04
          </span>
        </div>
        <p
          style={{
            fontSize: 17,
            lineHeight: 1.6,
            color: "rgba(255,255,255,.72)",
            maxWidth: 460,
            marginTop: 10,
          }}
        >
          You always know what is happening, what it costs and when it goes
          live.
        </p>

        <ol
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 18,
            marginTop: 30,
            textAlign: "left",
            listStyle: "none",
            padding: 0,
          }}
        >
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className="tx-swing"
              style={{
                padding: 26,
                borderRadius: 22,
                background: "rgba(255,255,255,.05)",
                border: "1px solid rgba(255,255,255,.1)",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <span
                className="tx-display"
                style={{
                  fontWeight: 800,
                  fontSize: 14,
                  color: "var(--tx-warm)",
                }}
              >
                STEP {String(i + 1).padStart(2, "0")}
              </span>
              <h3 style={{ fontSize: 21, fontWeight: 700 }}>{s.title}</h3>
              <p
                style={{
                  fontSize: 15,
                  lineHeight: 1.6,
                  color: "rgba(255,255,255,.7)",
                }}
              >
                {s.text}
              </p>
              <p
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: "rgba(255,255,255,.9)",
                  paddingTop: 6,
                  borderTop: "1px solid rgba(255,255,255,.1)",
                }}
              >
                You get: {s.get}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
