"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import TrustBadge from "../redesign/TrustBadge";
import { X_PATH } from "../redesign/XMark";
import { runLaserIntro } from "./heroLaser";

// Real client logos orbiting the big X (public/clients).
const ORBIT = [
  { name: "Balod Eco Tourism", src: "/clients/balod-eco-tourism.png" },
  { name: "Mining Shiksha", src: "/clients/mining-shiksha.png" },
  { name: "PHS – People's Health Solution", src: "/clients/phs-peoples-health-solution.png" },
  { name: "Morvi Crop Science", src: "/clients/morvi-crop-science.png" },
  { name: "Tourmate India", src: "/clients/tourmate-india.png" },
  { name: "Adhikar Digitals", src: "/clients/adhikar-digitals.png" },
  { name: "Test Series Innovator", src: "/clients/test-series-innovator.png" },
  { name: "JaanoIndia", src: "/clients/jaanoindia.png" },
];

const WORD = "TechByte".split("");

export default function HomeHero() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const eRef = useRef(null);
  const outlineRef = useRef(null);
  const fillRef = useRef(null);
  const orbitRef = useRef(null);

  // Laser intro (heroLaser.js). The X and logos start hidden via .tx-intro-wait;
  // with reduced motion (or if JS never runs) they simply show.
  useEffect(() => {
    const section = sectionRef.current;
    const logos = [...orbitRef.current.querySelectorAll(".tx-logo-badge")];
    section.classList.remove("tx-intro-wait");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    return runLaserIntro({
      section,
      canvas: canvasRef.current,
      origin: eRef.current,
      outline: outlineRef.current,
      fill: fillRef.current,
      logos,
    });
  }, []);

  return (
    <section ref={sectionRef} id="top" className="tx-intro-wait" style={{ position: "relative", padding: "56px 0 90px", overflow: "hidden" }}>
      <canvas ref={canvasRef} aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 5 }} />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(var(--tx-line) 1.3px, transparent 1.3px)",
          backgroundSize: "28px 28px",
          maskImage: "linear-gradient(to bottom, black, transparent 80%)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent 80%)",
        }}
      />
      <div className="tx-wrap" style={{ position: "relative", display: "flex", flexDirection: "column", gap: 30 }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
          <TrustBadge className="tx-in1" />
          <span className="tx-in1" style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 700, color: "var(--tx-muted)" }}>
            <MapPin size={16} color="var(--tx-accent)" />
            Dalli Rajhara · Chhattisgarh · All India
          </span>
        </div>

        {/* Wordmark + X */}
        <div className="tx-hero-row" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "10px 30px" }}>
          {/* The H1 is the plain sentence; the animated letters sit beside it,
              so search engines don't read "…ChhattisgarhTechByte". */}
          <h1 className="sr-only">TechByteX — website, app and custom software development company in Chhattisgarh</h1>
          <div aria-hidden="true" className="tx-display" style={{ fontSize: "clamp(56px, 10.5vw, 170px)", lineHeight: 0.9, fontWeight: 800, letterSpacing: "-0.055em", whiteSpace: "nowrap" }}>
            <span>
              {WORD.map((ch, i) => (
                <span
                  key={i}
                  ref={i === WORD.length - 1 ? eRef : undefined}
                  className="tx-lt"
                  style={{ animationDelay: `${0.05 + i * 0.05}s`, color: ch === "B" ? "var(--tx-accent)" : undefined }}
                >
                  {ch}
                </span>
              ))}
            </span>
          </div>

          <div className="tx-xstage">
            <div className="tx-xring" aria-hidden="true" />
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                width: 330,
                height: 330,
                borderRadius: "50%",
                background: "radial-gradient(circle, var(--tx-accent-soft) 0%, rgba(255,255,255,0) 70%)",
              }}
            />
            {/* The X the laser draws: outline first, then the fill */}
            <svg className="tx-xbreath" width="270" height="270" viewBox="0 0 200 200" aria-hidden="true" style={{ position: "relative", overflow: "visible" }}>
              <path ref={fillRef} className="tx-intro-fill" d={X_PATH} fill="var(--tx-accent)" />
              <path ref={outlineRef} d={X_PATH} fill="none" stroke="var(--tx-accent-deep)" strokeWidth="2.5" strokeLinejoin="round" />
            </svg>
            <ul ref={orbitRef} className="tx-orbit" aria-label="Some of our clients" style={{ listStyle: "none", margin: 0, padding: 0, pointerEvents: "none" }}>
              {ORBIT.map((logo, i) => {
                const deg = (360 / ORBIT.length) * i;
                return (
                  <li
                    key={logo.src}
                    style={{
                      position: "absolute",
                      left: "50%",
                      top: "50%",
                      width: 66,
                      height: 66,
                      margin: "-33px 0 0 -33px",
                      transform: `rotate(${deg}deg) translateY(-200px) rotate(${-deg}deg)`,
                    }}
                  >
                    <span className="tx-counter">
                      <span
                        className="tx-logo-badge tx-intro-logo"
                        title={logo.name}
                        style={{
                          pointerEvents: "auto",
                          width: 66,
                          height: 66,
                          borderRadius: "50%",
                          background: "#fff",
                          border: "1.5px solid var(--tx-line)",
                          display: "grid",
                          placeItems: "center",
                          overflow: "hidden",
                          padding: 8,
                          boxShadow: "0 12px 24px -14px rgba(20,20,20,.45)",
                        }}
                      >
                        <Image src={logo.src} alt={logo.name} width={50} height={50} sizes="50px" style={{ objectFit: "contain", width: "100%", height: "100%" }} />
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>

          </div>
        </div>

        <div className="tx-split" style={{ gridTemplateColumns: "1.15fr 1fr", gap: 48, paddingTop: 10 }}>
          <div>
            {/* Readable heading for search engines and screen readers; the
                rotating-word version below is visual only. */}
            <h2 className="sr-only">We design &amp; build websites, mobile apps and online stores that bring your business customers.</h2>
            <p aria-hidden="true" className="tx-in2 tx-display" style={{ fontSize: "clamp(30px, 4vw, 54px)", lineHeight: 1.06, fontWeight: 800 }}>
              We design &amp; build{" "}
              <span style={{ display: "inline-block", height: "1.1em", overflow: "hidden", verticalAlign: "bottom", color: "var(--tx-accent)" }}>
                <span className="tx-words" style={{ display: "flex", flexDirection: "column", lineHeight: "1.1em" }}>
                  <span>websites</span>
                  <span>mobile apps</span>
                  <span>online stores</span>
                  <span>websites</span>
                </span>
              </span>
              <br />
              that bring your business customers.
            </p>
          </div>
          <div className="tx-in4" style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <p className="tx-lead">
              Business websites, Android/iOS apps, e-commerce stores, custom software and digital marketing — designed, built,
              launched and supported by one team.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <a className="tx-btn tx-btn-red" href="#contact" style={{ minHeight: 56, padding: "0 28px" }}>
                Start your project <ArrowRight size={18} />
              </a>
              <a className="tx-btn tx-btn-line" href="#services" style={{ minHeight: 56 }}>
                What we do
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
