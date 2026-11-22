import Link from "next/link";
import { Fragment } from "react";
import { ArrowRight, Check, Monitor, Smartphone, ShoppingCart, LayoutGrid, Sparkles, Palette, Megaphone } from "lucide-react";
import XMark from "../redesign/XMark";

// --- client marquee ------------------------------------------------------------

export const CLIENT_NAMES = [
  "Balod Eco Tourism",
  "Adhikar Studio",
  "Adhikar Digitals",
  "Test Series Innovator",
  "Store N Source",
  "Tourmate India",
  "JaanoIndia",
  "PHS – People's Health Solution",
  "Mining Shiksha",
  "Morvi Crop Science",
  "Gram Panchayat Pura Tikra",
];

export function ClientMarquee() {
  return (
    <section aria-label="Businesses we have worked with" style={{ background: "var(--tx-ink)", color: "#fff", padding: "24px 0", overflow: "hidden" }}>
      <div
        style={{
          overflow: "hidden",
          maskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <div className="tx-marquee tx-display" style={{ display: "flex", alignItems: "center", gap: 44, fontWeight: 700, fontSize: 22, whiteSpace: "nowrap" }}>
          {[0, 1].map((copy) => (
            <Fragment key={copy}>
              {CLIENT_NAMES.map((name) => (
                <Fragment key={`${copy}-${name}`}>
                  <span aria-hidden={copy === 1 ? "true" : undefined}>{name}</span>
                  <XMark size={16} fill="var(--tx-warm)" />
                </Fragment>
              ))}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- statement + kinetic band ----------------------------------------------------

export function Statement() {
  return (
    <section style={{ padding: "130px 0 90px" }}>
      <div className="tx-wrap" style={{ display: "flex", flexDirection: "column", gap: 34 }}>
        <span className="tx-rv tx-eyebrow">Who we are</span>
        <p className="tx-hl tx-display" style={{ fontSize: "clamp(28px, 4.2vw, 58px)", lineHeight: 1.12, fontWeight: 700, letterSpacing: "-0.03em", maxWidth: 1120 }}>
          TechByteX is a web &amp; app development studio from Chhattisgarh. We help shops, startups, schools, hospitals and
          industries get online, get found on Google and get more customers — with websites, apps and software built to sell.
        </p>
      </div>
    </section>
  );
}

// --- services ----------------------------------------------------------------------

export const HOME_SERVICES = [
  {
    Icon: Monitor,
    title: "Website & Next.js development",
    text: "Business websites, landing pages, web apps and admin panels that load fast and rank on Google.",
    chips: ["Mobile-first design", "SEO setup", "Enquiry & WhatsApp forms", "Hosting & SSL", "Easy admin panel"],
    href: "/services/website-development",
  },
  {
    Icon: Smartphone,
    title: "Mobile app development",
    text: "Android & iOS apps in Flutter and React Native.",
    chips: ["App design", "Admin dashboard", "Payments", "Play Store launch"],
    href: "/services/mobile-app-development",
  },
  {
    Icon: ShoppingCart,
    title: "E-commerce & Shopify",
    text: "Online stores that are easy to buy from.",
    chips: ["Product catalogue", "Cart & checkout", "Razorpay / UPI", "Order dashboard"],
    href: "/services/ecommerce-development",
  },
  {
    Icon: LayoutGrid,
    title: "Custom software",
    text: "CRMs, billing, dashboards and internal tools.",
    chips: ["Role-based login", "Reports", "Automation", "Cloud deployment"],
    href: "/services/custom-software-development",
  },
  {
    Icon: Sparkles,
    title: "AI & automation",
    text: "Chatbots and smart workflows that save hours.",
    chips: ["AI chatbots", "WhatsApp automation", "Lead follow-ups"],
    href: "/services/ai-development",
  },
  {
    Icon: Palette,
    title: "UI/UX design",
    text: "Screens you approve before any code is written.",
    chips: ["Figma designs", "Clickable prototype", "Brand look"],
    href: "/services/ui-ux-design",
  },
  {
    Icon: Megaphone,
    title: "Digital marketing",
    text: "Meta ads and Google presence that bring enquiries.",
    chips: ["Meta ad campaigns", "Google Business Profile", "Leads on WhatsApp"],
    href: "/contact",
  },
];

// --- industries -------------------------------------------------------------------

const INDUSTRIES = [
  ["Retail & Jewellery", "Showcase websites, catalogues and online stores for shops and showrooms."],
  ["Real Estate", "Property listing websites and apps with search, filters and enquiries."],
  ["Healthcare & Ayurveda", "Clinic websites, product stores and appointment booking."],
  ["Education & Coaching", "Course platforms, test-prep apps and institute websites."],
  ["Manufacturing & Industry", "Company profiles, product catalogues and B2B enquiry sites."],
  ["Transport & Logistics", "Packers & movers, rentals and booking systems."],
  ["Government & PSU", "Portals and websites delivered through GeM tenders."],
];

export function Industries() {
  return (
    <section id="industries" style={{ padding: "120px 0" }}>
      <div className="tx-wrap" style={{ display: "flex", flexDirection: "column", gap: 50 }}>
        <div className="tx-rv" style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 760 }}>
          <span className="tx-eyebrow">Industries we serve</span>
          <h2 className="tx-h2">If you run a business, we speak your language.</h2>
        </div>
        <div style={{ borderTop: "1.5px solid var(--tx-ink)" }}>
          {INDUSTRIES.map(([name, sub], i) => (
            <Link
              key={name}
              href="#contact"
              className="tx-ind tx-rv"
              style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 28px", padding: "28px 18px", borderBottom: "1px solid var(--tx-line)" }}
            >
              <span className="tx-display" style={{ width: 50, fontWeight: 700, fontSize: 15, opacity: 0.6 }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="tx-display" style={{ flex: "1 1 300px", fontWeight: 800, fontSize: "clamp(24px, 3.2vw, 42px)", letterSpacing: "-0.03em" }}>
                {name}
              </span>
              <span className="tx-ind-sub" style={{ flex: "1 1 260px", fontSize: 16, lineHeight: 1.55, color: "var(--tx-muted)" }}>
                {sub}
              </span>
              <span className="tx-ind-arrow" style={{ width: 46, display: "grid", placeItems: "center" }}>
                <ArrowRight size={26} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- included ---------------------------------------------------------------------------

const INCLUDED = [
  "Mobile-friendly on every screen",
  "Domain & hosting setup",
  "SSL security (https)",
  "Google-ready SEO basics",
  "Google Business Profile setup",
  "WhatsApp chat button",
  "Admin panel to edit content",
  "Enquiry & contact forms",
  "Speed optimisation",
  "Google Analytics",
  "Payment gateway for stores",
  "Support after launch",
];

export function Included() {
  return (
    <section style={{ padding: "120px 0 100px" }}>
      <div className="tx-wrap" style={{ display: "flex", flexDirection: "column", gap: 50 }}>
        <div className="tx-rv tx-split">
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <span className="tx-eyebrow">What you can expect</span>
            <h2 className="tx-h2">Everything a serious business website needs.</h2>
          </div>
          <p className="tx-lead">No half-done jobs. We take care of the technical work so your website is ready to bring enquiries from day one.</p>
        </div>
        <ul style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(260px, 100%), 1fr))", gap: 14, listStyle: "none", padding: 0, margin: 0 }}>
          {INCLUDED.map((item) => (
            <li
              key={item}
              className="tx-inc tx-swing"
              style={{ display: "flex", alignItems: "center", gap: 14, padding: "18px 20px", borderRadius: 18, background: "#fff", border: "1px solid var(--tx-line)" }}
            >
              <span style={{ width: 34, height: 34, flex: "none", borderRadius: "50%", background: "var(--tx-accent)", display: "grid", placeItems: "center" }}>
                <Check size={16} strokeWidth={3} color="#fff" />
              </span>
              <span style={{ fontSize: 16, fontWeight: 700 }}>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
