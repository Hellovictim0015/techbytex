import Image from "next/image";
import { Linkedin } from "lucide-react";
import { BUSINESS_FACTS as F } from "../../data/business";
import XMark from "../redesign/XMark";

const STACK = ["Next.js", "React", "Node.js", "Flutter", "React Native", "Tailwind", "MySQL", "AWS", "Razorpay", "Docker"];

export function Founder() {
  const points = [
    ["Based in Chhattisgarh", "Our office is in Dalli Rajhara; we work with clients across Chhattisgarh and India over calls, WhatsApp and video."],
    ["Modern technology", "Next.js, React, Node.js and Flutter — built to be fast and secure."],
    ["Clear, fixed quotes", "You know the full price before we start. No hidden charges."],
    F.udyamRegistered
      ? ["Registered MSME", F.gemSeller ? "Udyam-registered and ready for government (GeM) work." : "Udyam-registered micro enterprise."]
      : ["Direct contact", "Call or WhatsApp the people building your product."],
  ];
  return (
    <section id="about" style={{ padding: "110px 0 120px" }}>
      <div className="tx-wrap tx-split" style={{ gridTemplateColumns: "1fr 1.1fr", gap: 56, alignItems: "center" }}>
        <div
          className="tx-rv"
          style={{ position: "relative", borderRadius: 30, background: "var(--tx-accent)", color: "#fff", padding: "clamp(28px, 4vw, 44px)", display: "flex", flexDirection: "column", gap: 28, overflow: "hidden" }}
        >
          <XMark size={300} fill="#fff" style={{ position: "absolute", right: -70, bottom: -70, opacity: 0.14 }} />
          <div style={{ display: "flex", alignItems: "center", gap: 16, position: "relative" }}>
            <span style={{ position: "relative", width: 72, height: 72, borderRadius: "50%", overflow: "hidden", border: "3px solid #fff", flex: "none", background: "#fff" }}>
              <Image src={F.founderPhoto} alt={F.founder} fill sizes="72px" style={{ objectFit: "cover" }} />
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span className="tx-display" style={{ fontWeight: 700, fontSize: 22 }}>
                {F.founder}
              </span>
              <span style={{ fontSize: 14, fontWeight: 700, color: "rgba(255,255,255,.8)" }}>Founder, TechByteX</span>
            </span>
          </div>
          <p className="tx-display" style={{ position: "relative", fontSize: "clamp(21px, 2.2vw, 27px)", lineHeight: 1.35, fontWeight: 600 }}>
            “You talk directly to the people building your product — not a call centre. Your project gets our full attention, start to finish.”
          </p>
          <a
            className="tx-btn"
            href={F.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            style={{ position: "relative", alignSelf: "flex-start", minHeight: 46, padding: "0 20px", background: "#fff", color: "var(--tx-ink)", fontSize: 14 }}
          >
            <Linkedin size={16} /> Connect on LinkedIn
          </a>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
          <div className="tx-rv" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <span className="tx-eyebrow">Why TechByteX</span>
            <h2 style={{ fontSize: "clamp(32px, 4.4vw, 54px)", lineHeight: 1.04, fontWeight: 800 }}>A local team with big-city skills.</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "24px 28px" }}>
            {points.map(([title, text]) => (
              <div key={title} className="tx-rv" style={{ display: "flex", flexDirection: "column", gap: 8, paddingTop: 18, borderTop: "2px solid var(--tx-accent)" }}>
                <h3 style={{ fontSize: 19, fontWeight: 700 }}>{title}</h3>
                <p style={{ fontSize: 15, lineHeight: 1.6, color: "var(--tx-muted)" }}>{text}</p>
              </div>
            ))}
          </div>
          <div className="tx-rv" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {STACK.map((s) => (
              <span key={s} style={{ padding: "8px 14px", borderRadius: 999, background: "#fff", border: "1px solid var(--tx-line)", fontSize: 13, fontWeight: 800 }}>
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export const HOME_FAQS = [
  {
    q: "How much does a website cost?",
    a: "It depends on the pages and features you need. A business website typically starts around ₹15,000–₹40,000; e-commerce stores, apps and custom software are quoted after a free call. You always get a fixed, written quote before we start.",
  },
  {
    q: "How long does it take?",
    a: "A standard business website usually takes 4–6 weeks. Apps and custom software take longer — you get a clear timeline before we start.",
  },
  {
    q: "Can I update the website myself?",
    a: "Yes. We can add a simple admin panel so you can change text, photos, products and prices without any coding.",
  },
  {
    q: "Do you handle domain, hosting and maintenance?",
    a: "Yes — we set up the domain, hosting and SSL, and we support you after launch.",
  },
  {
    q: "Do you work with clients outside Chhattisgarh?",
    a: "Yes. We work with businesses across India over calls, WhatsApp and video meetings.",
  },
];

// Native <details> so it works without JavaScript; the first answer starts open.
export function HomeFaq({ faqs = HOME_FAQS }) {
  return (
    <section id="faq" style={{ padding: "110px 0", background: "var(--tx-card)", borderTop: "1px solid var(--tx-line)" }}>
      <div className="tx-wrap tx-split" style={{ gridTemplateColumns: "1fr 1.5fr", gap: 56, alignItems: "start" }}>
        <div className="tx-rv" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <span className="tx-eyebrow">FAQ</span>
          <h2 className="tx-h2" style={{ fontSize: "clamp(34px, 4.6vw, 58px)" }}>
            Questions clients ask us.
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.6, color: "var(--tx-muted)" }}>Still unsure? Message us on WhatsApp — we reply the same day.</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0} className="tx-faq group" style={{ borderRadius: 20, background: "#fff", border: "1px solid var(--tx-line)", overflow: "hidden" }}>
              <summary
                className="tx-faq-q tx-display"
                style={{ minHeight: 64, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, padding: "18px 22px", cursor: "pointer", listStyle: "none", fontWeight: 700, fontSize: 18 }}
              >
                <span>{f.q}</span>
                <span
                  aria-hidden="true"
                  className="bg-[var(--tx-accent-soft)] text-[var(--tx-accent)] group-open:rotate-45 group-open:bg-[var(--tx-accent)] group-open:text-white transition"
                  style={{ width: 36, height: 36, flex: "none", borderRadius: "50%", display: "grid", placeItems: "center", fontSize: 22, lineHeight: 1 }}
                >
                  +
                </span>
              </summary>
              <p style={{ padding: "0 22px 22px", fontSize: 16, lineHeight: 1.65, color: "var(--tx-muted)" }}>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
