import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Monitor, Smartphone, ShoppingCart, LayoutGrid, Sparkles, Palette, Megaphone } from "lucide-react";
import JsonLd from "../components/JsonLd";
import AppCodeExplode from "../components/services/AppCodeExplode";
import WebsiteBuildScroll from "../components/services/WebsiteBuildScroll";
import { MockStage } from "../components/services/ServiceMocks";
import TrustBadge from "../components/redesign/TrustBadge";
import GemSection from "../components/redesign/GemSection";
import CtaBand from "../components/redesign/CtaBand";
import XMark from "../components/redesign/XMark";
import { services } from "../data/services";
import { PACKAGE_PRICES } from "../data/business";
import { breadcrumbSchema, createMetadata } from "../lib/seo";

export const metadata = createMetadata({
  title: "Our Services",
  description:
    "Website development, ecommerce, mobile apps, custom software, AI automation, UI/UX design and digital marketing from TechByteX — seven services under one roof, with fixed quotes.",
  path: "/services",
});

// The seven services of the White & Red redesign (techbytex-redesign/Services.dc.html).
const DETAILED = [
  {
    id: "s1",
    Icon: Monitor,
    short: "Website",
    title: "Website & Next.js development",
    text: "A fast, modern website is your 24×7 salesperson. We build business websites, landing pages, web apps and portals that look premium, load fast and rank on Google.",
    bestFor: "Shops, showrooms, clinics, schools, factories, startups",
    get: ["Custom design (no templates)", "Mobile-first, works on every screen", "On-page SEO & Google indexing", "Enquiry forms + WhatsApp button", "Admin panel to edit content", "Domain, hosting & SSL setup"],
    stack: ["Next.js", "React", "Node.js", "Tailwind", "MySQL"],
    mock: "website",
    href: "/services/website-development",
  },
  {
    id: "s2",
    Icon: Smartphone,
    short: "Mobile",
    title: "Mobile app development",
    text: "Android and iOS apps your customers will actually keep on their phone — for bookings, orders, courses, services or internal teams.",
    bestFor: "Rentals, service businesses, coaching, delivery, startups",
    get: ["App UI/UX design", "Android & iOS from one codebase", "Login, OTP & payments", "Push notifications", "Admin panel & backend", "Play Store / App Store publishing"],
    stack: ["Flutter", "React Native", "Firebase", "Node.js"],
    mock: "app",
    href: "/services/mobile-app-development",
  },
  {
    id: "s3",
    Icon: ShoppingCart,
    short: "E-commerce",
    title: "E-commerce & Shopify stores",
    text: "Sell online with a store that is easy to browse and easy to buy from — with secure payments and a simple order dashboard.",
    bestFor: "Fashion, jewellery, footwear, grocery, D2C brands",
    get: ["Product catalogue & filters", "Cart & quick checkout", "Razorpay / UPI / COD", "Order & stock management", "Coupons & offers", "Shipping integration"],
    stack: ["Next.js", "Shopify", "Razorpay", "MySQL"],
    mock: "store",
    href: "/services/ecommerce-development",
  },
  {
    id: "s4",
    Icon: LayoutGrid,
    short: "Custom",
    title: "Custom software",
    text: "When ready-made software does not fit, we build exactly what your business needs — billing, CRM, ERP, HR or reporting dashboards.",
    bestFor: "Manufacturers, agencies, institutes, multi-branch businesses",
    get: ["Requirement study", "Role-based login", "Reports & exports", "Automation of daily work", "Cloud deployment", "Training & support"],
    stack: ["Node.js", "React", "MySQL", "AWS", "Docker"],
    mock: "software",
    href: "/services/custom-software-development",
  },
  {
    id: "s5",
    Icon: Sparkles,
    short: "AI",
    title: "AI & automation",
    text: "Put AI to work — chatbots that answer customers, WhatsApp follow-ups, and automations that save your team hours every week.",
    bestFor: "Any business with lots of enquiries or repeat tasks",
    get: ["AI chatbot on website", "WhatsApp automation", "Auto lead follow-ups", "AI content tools", "Integration with your software"],
    stack: ["OpenAI / Claude APIs", "Node.js", "WhatsApp API"],
    mock: "ai",
    href: "/services/ai-development",
  },
  {
    id: "s6",
    Icon: Palette,
    short: "UI/UX",
    title: "UI/UX design",
    text: "See your product before it is built. We design clean, easy screens and clickable prototypes so you can approve every detail first.",
    bestFor: "Startups, app ideas, website redesigns",
    get: ["User flow & wireframes", "Figma screen designs", "Clickable prototype", "Brand colours & style", "Developer-ready handoff"],
    stack: ["Figma", "Prototyping"],
    mock: "design",
    href: "/services/ui-ux-design",
  },
  {
    id: "s7",
    Icon: Megaphone,
    short: "Digital",
    title: "Digital marketing",
    text: "A great website needs visitors. We run Meta ad campaigns, set up Google Business Profile and bring enquiries straight to your WhatsApp.",
    bestFor: "Local businesses that want more calls and enquiries",
    get: ["Meta (Facebook/Instagram) ads", "Lead-generation campaigns", "Google Business Profile", "Content & creatives plan", "Monthly report"],
    stack: ["Meta Ads", "Google", "WhatsApp"],
    mock: "marketing",
    href: null,
  },
];

const PACKAGES = [
  {
    key: "starter",
    tag: "Website",
    name: "Starter",
    text: "For small shops & professionals getting online.",
    items: ["Up to 5 pages", "Mobile-friendly design", "WhatsApp & call buttons", "Basic SEO", "Domain & hosting setup"],
  },
  {
    key: "business",
    tag: "Website",
    name: "Business",
    text: "For growing businesses that want leads from Google.",
    items: ["Up to 12 pages", "Custom premium design", "Admin panel to edit content", "On-page SEO + Google Business", "Enquiry forms & analytics", "Support after launch"],
    featured: true,
  },
  {
    key: "custom",
    tag: "Custom",
    name: "Store / App",
    text: "For e-commerce, mobile apps and custom software.",
    items: ["Everything in Business", "Payments (Razorpay / UPI)", "Orders & customer dashboard", "Android / iOS app (optional)", "Dedicated project manager"],
  },
];

function Hero() {
  const n = DETAILED.length;
  return (
    <section style={{ position: "relative", padding: "70px 0 0", overflow: "hidden" }}>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(var(--tx-line) 1.3px, transparent 1.3px)",
          backgroundSize: "28px 28px",
          maskImage: "linear-gradient(to bottom, black, transparent 70%)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent 70%)",
        }}
      />
      <div className="tx-wrap" style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 26 }}>
        <TrustBadge className="tx-in1" />
        <h1 className="tx-in2" style={{ fontSize: "clamp(44px, 8vw, 116px)", lineHeight: 0.95, fontWeight: 800, letterSpacing: "-0.05em" }}>
          Everything you need
          <br />
          to <span style={{ color: "var(--tx-accent)" }}>win online.</span>
        </h1>
        <p className="tx-in3" style={{ fontSize: 19, lineHeight: 1.6, color: "var(--tx-muted)", maxWidth: 640 }}>
          Seven services under one roof — so you never have to manage five different vendors for one project.
        </p>
      </div>

      {/* Orbit hub of the seven services around a red half-disc */}
      <div
        className="tx-in4 tx-hub-stage tx-hide-sm"
        style={{
          position: "relative",
          height: 520,
          marginTop: 30,
          maskImage: "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)",
          WebkitMaskImage: "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)",
        }}
      >
        <div aria-hidden="true" style={{ position: "absolute", left: "50%", top: 150, width: 660, height: 660, marginLeft: -330, borderRadius: "50%", border: "1.5px dashed var(--tx-line)" }} />
        <div
          aria-hidden="true"
          style={{ position: "absolute", left: "50%", top: 310, width: 340, height: 340, marginLeft: -170, borderRadius: "50%", background: "var(--tx-accent)", display: "grid", placeItems: "start center", paddingTop: 70 }}
        >
          <XMark size={110} fill="#fff" className="tx-dialspin" />
        </div>
        <ul className="tx-hub" style={{ position: "absolute", left: "50%", top: 150, width: 660, height: 660, marginLeft: -330, listStyle: "none", padding: 0 }}>
          {DETAILED.map((s, i) => {
            const deg = ((360 / n) * i).toFixed(1);
            return (
              <li
                key={s.id}
                style={{ position: "absolute", left: "50%", top: "50%", width: 120, height: 120, margin: "-60px 0 0 -60px", transform: `rotate(${deg}deg) translateY(-330px) rotate(-${deg}deg)` }}
              >
                <span className="tx-hubc">
                  <a
                    href={`#${s.id}`}
                    style={{
                      width: 120,
                      height: 120,
                      borderRadius: "50%",
                      background: "#fff",
                      border: "1px solid var(--tx-line)",
                      boxShadow: "0 20px 40px -24px rgba(20,20,20,.45)",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 6,
                      textAlign: "center",
                      fontSize: 13,
                      fontWeight: 800,
                    }}
                  >
                    <s.Icon size={30} strokeWidth={1.8} color="var(--tx-accent)" />
                    {s.short}
                  </a>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function ServiceIndex() {
  return (
    <nav aria-label="Services on this page" style={{ padding: "26px 0", marginTop: 30, background: "var(--tx-card)", borderTop: "1px solid var(--tx-line)", borderBottom: "1px solid var(--tx-line)" }}>
      <div className="tx-wrap" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
        {DETAILED.map((s, i) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="tx-btn"
            style={{ minHeight: 44, padding: "0 16px", gap: 8, background: "#fff", border: "1px solid var(--tx-line)", fontSize: 14 }}
          >
            <span style={{ color: "var(--tx-accent)" }}>{String(i + 1).padStart(2, "0")}</span>
            {s.title}
          </a>
        ))}
      </div>
    </nav>
  );
}

function ServiceBlock({ s, i }) {
  const flip = i % 2 === 1;
  return (
    <section id={s.id} style={{ padding: "110px 0", borderBottom: "1px solid var(--tx-line)", scrollMarginTop: 80 }}>
      <div className="tx-wrap tx-split" style={{ gap: 64, alignItems: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 20, order: flip ? 2 : 1 }}>
          <div className="tx-rv" style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span className="tx-display" style={{ fontWeight: 800, fontSize: 64, lineHeight: 1, color: "transparent", WebkitTextStroke: "2px var(--tx-accent)" }}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span style={{ height: 2, width: 60, background: "var(--tx-accent)" }} />
          </div>
          <h2 className="tx-rv" style={{ fontSize: "clamp(30px, 4vw, 52px)", lineHeight: 1.04, fontWeight: 800 }}>
            {s.title}
          </h2>
          <p className="tx-rv tx-lead">{s.text}</p>
          <p className="tx-rv" style={{ fontSize: 15, fontWeight: 700 }}>
            <span style={{ color: "var(--tx-accent)" }}>Best for: </span>
            {s.bestFor}
          </p>
          <span className="tx-rv" style={{ fontSize: 12, fontWeight: 800, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--tx-accent)" }}>
            What you get
          </span>
          <ul className="tx-rv" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "10px 18px", listStyle: "none", padding: 0, margin: 0 }}>
            {s.get.map((g) => (
              <li key={g} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 15, fontWeight: 700 }}>
                <span style={{ width: 24, height: 24, flex: "none", borderRadius: "50%", background: "var(--tx-accent-soft)", display: "grid", placeItems: "center" }}>
                  <Check size={13} strokeWidth={3} color="var(--tx-accent)" />
                </span>
                {g}
              </li>
            ))}
          </ul>
          <div className="tx-rv" style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
            {s.stack.map((t) => (
              <span key={t} className="tx-chip">
                {t}
              </span>
            ))}
          </div>
          <div className="tx-rv" style={{ display: "flex", flexWrap: "wrap", gap: 12, paddingTop: 6 }}>
            <Link className="tx-btn tx-btn-red" href="/contact">
              Get a quote for this <ArrowRight size={18} />
            </Link>
            {s.href && (
              <Link className="tx-btn tx-btn-line" href={s.href}>
                Learn more
              </Link>
            )}
          </div>
        </div>
        <div style={{ order: flip ? 1 : 2, minWidth: 0 }}>
          <MockStage kind={s.mock} dark={i % 3 === 1} />
        </div>
      </div>
    </section>
  );
}

function Packages() {
  if (!PACKAGES.every((p) => PACKAGE_PRICES[p.key])) return null;
  return (
    <section style={{ padding: "120px 0", background: "var(--tx-card)" }}>
      <div className="tx-wrap" style={{ display: "flex", flexDirection: "column", gap: 50 }}>
        <div className="tx-rv" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 16 }}>
          <span className="tx-eyebrow">Packages</span>
          <h2 className="tx-h2">Simple packages. Fixed prices.</h2>
          <p className="tx-lead" style={{ maxWidth: 560 }}>
            Every project gets a written quote before we start. GST invoice provided.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: 20, alignItems: "stretch" }}>
          {PACKAGES.map((p) => (
            <div
              key={p.key}
              className="tx-pkg tx-swing"
              style={{
                position: "relative",
                padding: 32,
                borderRadius: 26,
                background: p.featured ? "var(--tx-ink)" : "#fff",
                color: p.featured ? "#fff" : "var(--tx-ink)",
                border: `1px solid ${p.featured ? "var(--tx-ink)" : "var(--tx-line)"}`,
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              {p.featured && (
                <span style={{ position: "absolute", top: 20, right: 20, padding: "5px 10px", borderRadius: 999, background: "var(--tx-accent)", fontSize: 11, fontWeight: 800 }}>MOST CHOSEN</span>
              )}
              <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: ".1em", textTransform: "uppercase", color: p.featured ? "var(--tx-warm)" : "var(--tx-accent)" }}>{p.tag}</span>
              <h3 style={{ fontSize: 30, fontWeight: 800 }}>{p.name}</h3>
              <p style={{ fontSize: 15, lineHeight: 1.6, color: p.featured ? "rgba(255,255,255,.75)" : "var(--tx-muted)" }}>{p.text}</p>
              <span className="tx-display" style={{ fontSize: 40, fontWeight: 800 }}>
                {PACKAGE_PRICES[p.key]}
              </span>
              <ul style={{ display: "grid", gap: 10, listStyle: "none", padding: 0, margin: 0 }}>
                {p.items.map((it) => (
                  <li key={it} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 15, fontWeight: 700 }}>
                    <Check size={16} strokeWidth={3} color={p.featured ? "var(--tx-warm)" : "var(--tx-accent)"} /> {it}
                  </li>
                ))}
              </ul>
              <Link className={`tx-btn ${p.featured ? "tx-btn-red" : "tx-btn-line"}`} href="/contact" style={{ marginTop: "auto" }}>
                Choose {p.name}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Every service landing page, so the specialist pages stay one click away.
function AllServices() {
  return (
    <section style={{ padding: "110px 0" }}>
      <div className="tx-wrap" style={{ display: "flex", flexDirection: "column", gap: 40 }}>
        <div className="tx-rv tx-split">
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <span className="tx-eyebrow">All services</span>
            <h2 className="tx-h2">Pick the exact service you need.</h2>
          </div>
          <p className="tx-lead">Each page explains the work, the process, the tech we use and typical costs.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(270px, 100%), 1fr))", gap: 14 }}>
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="tx-svc"
              style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, padding: "20px 22px", borderRadius: 20, background: "#fff", border: "1px solid var(--tx-line)" }}
            >
              <span className="tx-display" style={{ fontWeight: 700, fontSize: 18 }}>
                {s.title}
              </span>
              <span className="tx-svc-arrow" style={{ width: 38, height: 38, flex: "none", borderRadius: "50%", border: "1.5px solid var(--tx-line)", display: "grid", placeItems: "center" }}>
                <ArrowUpRight size={16} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ServicesIndexPage() {
  return (
    <div style={{ background: "var(--tx-bg)", color: "var(--tx-ink)", overflow: "hidden" }}>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
      <Hero />
      <ServiceIndex />
      {DETAILED.map((s, i) => (
        <ServiceBlock key={s.id} s={s} i={i} />
      ))}
      <AllServices />
      <WebsiteBuildScroll />
      <AppCodeExplode />
      <Packages />
      <GemSection />
      <CtaBand title="Ready to grow online?" accent="Let’s talk today." showDetails={false} />
    </div>
  );
}
