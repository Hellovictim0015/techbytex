"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Instagram, Linkedin } from "lucide-react";
import XMark from "../components/redesign/XMark";
import { BUSINESS_FACTS as F } from "../data/business";

const COLUMNS = [
  {
    title: "Services",
    links: [
      { label: "Website development", href: "/services/website-development" },
      { label: "Mobile apps", href: "/services/mobile-app-development" },
      { label: "E-commerce", href: "/services/ecommerce-development" },
      { label: "Custom software", href: "/services/custom-software-development" },
      { label: "AI development", href: "/services/ai-development" },
      { label: "UI/UX design", href: "/services/ui-ux-design" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Our work", href: "/portfolio" },
      { label: "Services", href: "/services" },
      { label: "Blog", href: "/blog" },
      { label: "Book a consultation", href: "/book-demo" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Locations",
    links: [
      { label: "Chhattisgarh", href: "/web-development-chhattisgarh" },
      { label: "Raipur", href: "/web-development-raipur" },
      { label: "Bhilai", href: "/web-development-bhilai" },
      { label: "Durg", href: "/web-development-durg" },
      { label: "Bilaspur", href: "/web-development-bilaspur" },
      { label: "Dalli Rajhara", href: "/web-development-dalli-rajhara" },
      { label: "USA", href: "/software-development-usa" },
      { label: "UK", href: "/software-development-uk" },
      { label: "Europe", href: "/software-development-europe" },
    ],
  },
];

const heading = { fontSize: 13, fontWeight: 800, letterSpacing: ".08em", color: "var(--tx-ink)", textTransform: "uppercase" };

const Footer = () => {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin") || pathname?.startsWith("/team/")) return null;

  const credentials = [
    F.gstRegistered && (F.gstin ? `GSTIN: ${F.gstin}` : "GST registered"),
    F.udyamRegistered && "Udyam-registered MSME",
    F.gemSeller && "GeM seller",
  ].filter(Boolean);

  return (
    <footer style={{ background: "#fff", borderTop: "1px solid var(--tx-line)", padding: "70px 0 0", overflow: "hidden" }}>
      <div className="tx-wrap" style={{ display: "flex", flexDirection: "column", gap: 50 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
            gap: 40,
            color: "var(--tx-muted)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 14, minWidth: 0 }}>
            <Link href="/" className="tx-display" style={{ display: "flex", alignItems: "center", gap: 4, fontWeight: 800, fontSize: 22, color: "var(--tx-ink)" }}>
              TechByte <XMark size={18} />
            </Link>
            <p style={{ fontSize: 15, lineHeight: 1.65 }}>
              Websites, apps and custom software for growing businesses across Chhattisgarh and India.
            </p>
            {credentials.length > 0 && (
              <p style={{ fontSize: 13, lineHeight: 1.7, fontWeight: 700, color: "var(--tx-ink)" }}>{credentials.join(" · ")}</p>
            )}
            <div style={{ display: "flex", gap: 10 }}>
              <a
                href={F.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TechByteX on Instagram"
                style={{ width: 40, height: 40, borderRadius: "50%", border: "1px solid var(--tx-line)", display: "grid", placeItems: "center", color: "var(--tx-accent)" }}
              >
                <Instagram size={18} />
              </a>
              <a
                href={F.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${F.founder}, founder of TechByteX, on LinkedIn`}
                style={{ width: 40, height: 40, borderRadius: "50%", border: "1px solid var(--tx-line)", display: "grid", placeItems: "center", color: "var(--tx-accent)" }}
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title} style={{ display: "flex", flexDirection: "column", gap: 11, fontSize: 14 }}>
              <span style={heading}>{col.title}</span>
              {col.links.map((l) => (
                <Link key={l.href} href={l.href} className="hover:text-[var(--tx-accent)]">
                  {l.label}
                </Link>
              ))}
            </div>
          ))}

          <div style={{ display: "flex", flexDirection: "column", gap: 11, fontSize: 14, minWidth: 0 }}>
            <span style={heading}>Contact</span>
            <a href={F.phoneHref} className="hover:text-[var(--tx-accent)]">
              {F.phone}
            </a>
            <a href={`mailto:${F.email}`} className="hover:text-[var(--tx-accent)]" style={{ overflowWrap: "anywhere" }}>
              {F.email}
            </a>
            <span>{F.address}</span>
            <span>{F.hours}</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: 14,
            paddingTop: 22,
            borderTop: "1px solid var(--tx-line)",
            fontSize: 13,
            color: "var(--tx-muted)",
          }}
        >
          <span>© {new Date().getFullYear()} TechByteX. All rights reserved.</span>
          <span style={{ display: "flex", flexWrap: "wrap", gap: 22 }}>
            <Link href="/privacy" className="hover:text-[var(--tx-accent)]">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[var(--tx-accent)]">Terms</Link>
            <Link href="/cookie-policy" className="hover:text-[var(--tx-accent)]">Cookie Policy</Link>
            <a href="/sitemap.xml" className="hover:text-[var(--tx-accent)]">Sitemap</a>
          </span>
        </div>
      </div>

      {/* Big wordmark that rises into view */}
      <div
        aria-hidden="true"
        className="tx-display"
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          gap: "1vw",
          paddingTop: 30,
          fontWeight: 800,
          fontSize: "18vw",
          letterSpacing: "-0.06em",
          lineHeight: 0.78,
          whiteSpace: "nowrap",
          color: "var(--tx-ink)",
        }}
      >
        <span className="tx-rise">TechByte</span>
        <span className="tx-rise" style={{ width: "13vw", height: "13vw", marginBottom: "1vw" }}>
          <XMark size="100%" />
        </span>
      </div>
    </footer>
  );
};

export default Footer;
