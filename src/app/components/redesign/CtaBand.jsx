import Link from "next/link";
import { MessageCircle, ArrowRight } from "lucide-react";
import { BUSINESS_FACTS as F } from "../../data/business";
import XMark from "./XMark";

// Dark "Have an idea? Let's build it." band used at the end of the pages.
export default function CtaBand({
  title = "Have an idea?",
  accent = "Let’s build it.",
  text = "Tell us what you need. You’ll get a clear plan and a fixed quote within 24 hours.",
  showDetails = true,
  id = "contact",
}) {
  return (
    <section id={id} style={{ padding: "110px 0" }}>
      <div className="tx-wrap">
        <div
          className="tx-rv tx-split"
          style={{
            borderRadius: 34,
            background: "var(--tx-ink)",
            color: "#fff",
            padding: "clamp(28px, 5vw, 66px)",
            gridTemplateColumns: showDetails ? "1.2fr 1fr" : "1fr",
            gap: 48,
            alignItems: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <XMark size={420} stroke="var(--tx-accent)" strokeWidth={1.5} bg="var(--tx-ink)" style={{ position: "absolute", left: -120, bottom: -160, opacity: 0.9 }} />
          <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 22 }}>
            <h2 style={{ fontSize: "clamp(36px, 5vw, 64px)", lineHeight: 1, fontWeight: 800 }}>
              {title}
              <br />
              <span style={{ color: "var(--tx-warm)" }}>{accent}</span>
            </h2>
            <p style={{ fontSize: 18, lineHeight: 1.6, color: "rgba(255,255,255,.78)", maxWidth: 480 }}>{text}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, paddingTop: 6 }}>
              <a className="tx-btn tx-btn-red" href={F.whatsapp} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={20} /> Chat on WhatsApp
              </a>
              {showDetails ? (
                <a className="tx-btn" href={F.phoneHref} style={{ border: "1.5px solid rgba(255,255,255,.5)", color: "#fff" }}>
                  Call us
                </a>
              ) : (
                <Link className="tx-btn" href="/contact" style={{ border: "1.5px solid rgba(255,255,255,.5)", color: "#fff" }}>
                  Get a free quote <ArrowRight size={18} />
                </Link>
              )}
            </div>
          </div>
          {showDetails && (
            <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { label: "Phone / WhatsApp", value: F.phone, href: F.phoneHref },
                { label: "Email", value: F.email, href: `mailto:${F.email}` },
                { label: "Office", value: F.address },
              ].map(({ label, value, href }) => {
                const Tag = href ? "a" : "div";
                return (
                  <Tag
                    key={label}
                    href={href}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 2,
                      padding: "18px 22px",
                      borderRadius: 18,
                      background: "rgba(255,255,255,.07)",
                      border: "1px solid rgba(255,255,255,.1)",
                    }}
                  >
                    <span style={{ fontSize: 13, color: "rgba(255,255,255,.65)", fontWeight: 700 }}>{label}</span>
                    <span style={{ fontSize: 17, fontWeight: 800, overflowWrap: "anywhere" }}>{value}</span>
                  </Tag>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
