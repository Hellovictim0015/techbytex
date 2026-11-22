"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Landmark, Award, FileText } from "lucide-react";
import { BUSINESS_FACTS as F } from "../../data/business";

// GeM / Udyam / GST credential cards. The first time they scroll into view
// they drop in from above one after another, bounce, and settle (GSAP).
export default function GemCards() {
  const listRef = useRef(null);

  const creds = [
    F.gemSeller && {
      Icon: Landmark,
      title: "GeM-registered seller",
      sub: F.gemSellerId ? `Government e-Marketplace · ${F.gemSellerId}` : "Government e-Marketplace",
      dark: false,
      fl: "tx-fl1",
      indent: false,
    },
    F.udyamRegistered && {
      Icon: Award,
      title: "Udyam-registered MSME",
      sub: `${F.udyamCategory} · est. ${F.founded}`,
      dark: true,
      fl: "tx-fl2",
      indent: true,
    },
    F.gstRegistered && {
      Icon: FileText,
      title: "GST registered",
      sub: F.gstin ? `GSTIN: ${F.gstin} · Proper GST invoices` : "Proper GST invoices",
      dark: false,
      fl: "tx-fl3",
      indent: false,
    },
  ].filter(Boolean);

  useEffect(() => {
    const cards = listRef.current?.querySelectorAll("[data-drop]");
    if (!cards?.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: listRef.current, start: "top 78%", once: true } });
      // Fall + bounce on the position; a quick fade so the opacity does not bounce too.
      tl.from(cards, { y: -420, rotation: (i) => (i % 2 ? 14 : -12), duration: 1.25, ease: "bounce.out", stagger: 0.22 }, 0);
      tl.from(cards, { opacity: 0, duration: 0.25, ease: "none", stagger: 0.22 }, 0);
    }, listRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={listRef} style={{ position: "relative", display: "flex", flexDirection: "column", gap: 18, padding: "10px 0" }}>
      {creds.map(({ Icon, title, sub, dark, fl, indent }) => (
        <div key={title} data-drop="">
          <div
            className={`tx-cred ${fl}`}
            style={{
              marginLeft: indent ? 40 : 0,
              display: "flex",
              alignItems: "center",
              gap: 18,
              padding: "22px 24px",
              borderRadius: 22,
              background: dark ? "var(--tx-ink)" : "#fff",
              color: dark ? "#fff" : "var(--tx-ink)",
              boxShadow: "0 24px 40px -24px rgba(0,0,0,.45)",
            }}
          >
            <span
              style={{
                width: 56,
                height: 56,
                flex: "none",
                borderRadius: 16,
                background: dark ? "rgba(255,255,255,.1)" : "var(--tx-accent-soft)",
                display: "grid",
                placeItems: "center",
              }}
            >
              <Icon size={28} strokeWidth={1.8} color={dark ? "var(--tx-warm)" : "var(--tx-accent)"} />
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 3, minWidth: 0 }}>
              <span className="tx-display" style={{ fontWeight: 800, fontSize: 20 }}>
                {title}
              </span>
              <span style={{ fontSize: 14, fontWeight: 600, color: dark ? "rgba(255,255,255,.7)" : "var(--tx-muted)" }}>{sub}</span>
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
