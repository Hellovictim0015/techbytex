import Link from "next/link";
import { ArrowRight, Clock, Globe2, ShieldCheck, Code2, Smartphone, ShoppingBag, Sparkles } from "lucide-react";
import JsonLd from "./JsonLd";
import CtaBand from "./redesign/CtaBand";
import { MARKETS } from "../data/markets";
import { absoluteUrl, breadcrumbSchema, faqPageSchema, singleServiceSchema, BUSINESS, SITE_URL } from "../lib/seo";

const SERVICES = [
  { Icon: Code2, title: "Websites", text: "Fast, SEO-ready business websites on Next.js.", href: "/services/website-development" },
  { Icon: ShoppingBag, title: "Online stores", text: "Ecommerce with local currency, tax and payments.", href: "/services/ecommerce-development" },
  { Icon: Smartphone, title: "Mobile apps", text: "Android and iOS apps with React Native.", href: "/services/mobile-app-development" },
  { Icon: Sparkles, title: "Custom software & AI", text: "Dashboards, CRMs, automation and AI tools.", href: "/services/custom-software-development" },
];

const HOW = [
  { title: "Free call", text: "A 30-minute video call to understand your business and goals." },
  { title: "Fixed quote", text: "Scope, timeline and milestones in your currency — before any work starts." },
  { title: "Build in the open", text: "A staging link from week one and short written updates you can read in a minute." },
  { title: "Launch & hand-over", text: "Code, accounts and documentation handed over to you, plus support after launch." },
];

// One international landing page (USA, UK or Europe) built from data/markets.js.
export default function MarketLandingPage({ market }) {
  const others = MARKETS.filter((m) => m.slug !== market.slug);
  return (
    <div style={{ background: "var(--tx-bg)" }}>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: `Software development for ${market.short} businesses`, path: market.path },
          ]),
          singleServiceSchema({
            name: `Website, app and custom software development for ${market.country}`,
            description: market.description,
            path: market.path,
            areaServed: { "@type": market.slug === "europe" ? "Place" : "Country", name: market.country },
          }),
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: market.title,
            url: absoluteUrl(market.path),
            inLanguage: market.hreflang === "en" ? "en" : market.hreflang,
            about: { "@id": `${SITE_URL}/#organization` },
            publisher: { "@type": "Organization", name: BUSINESS.name, url: SITE_URL },
          },
          faqPageSchema(market.faqs),
        ]}
      />

      {/* Hero */}
      <section style={{ padding: "150px 0 70px" }}>
        <div className="tx-wrap" style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 1000 }}>
          <span className="tx-eyebrow" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
            <Globe2 size={16} /> {market.eyebrow}
          </span>
          <h1 className="tx-display" style={{ fontSize: "clamp(40px, 6.5vw, 84px)", lineHeight: 1, fontWeight: 800, letterSpacing: "-0.04em" }}>
            {market.h1}
          </h1>
          {market.intro.map((p) => (
            <p key={p.slice(0, 20)} className="tx-lead" style={{ maxWidth: 780 }}>
              {p}
            </p>
          ))}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, paddingTop: 6 }}>
            <Link className="tx-btn tx-btn-red" href="/book-demo">
              Book a free call <ArrowRight size={18} />
            </Link>
            <Link className="tx-btn tx-btn-line" href="/portfolio">
              See our work
            </Link>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {[`Quotes in ${market.currency}`, "Fixed price, agreed up front", "You own the code", "English-speaking team"].map((t) => (
              <span key={t} className="tx-chip">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Time-zone overlap */}
      <section style={{ padding: "40px 0" }}>
        <div className="tx-wrap">
          <div style={{ borderRadius: 28, border: "1px solid var(--tx-line)", background: "var(--tx-card)", padding: "clamp(24px, 4vw, 44px)" }}>
            <h2 className="tx-display" style={{ fontSize: "clamp(26px, 3vw, 38px)", fontWeight: 800, display: "flex", alignItems: "center", gap: 12 }}>
              <Clock size={28} color="var(--tx-accent)" /> When we can talk
            </h2>
            <ul style={{ listStyle: "none", padding: 0, margin: "20px 0 0", display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))" }}>
              {market.overlap.map((o) => (
                <li key={o.zone} style={{ background: "#fff", borderRadius: 18, border: "1px solid var(--tx-line)", padding: 18 }}>
                  <p style={{ fontWeight: 800 }}>{o.zone}</p>
                  <p style={{ color: "var(--tx-muted)", marginTop: 4 }}>{o.text}</p>
                </li>
              ))}
            </ul>
            <p style={{ color: "var(--tx-muted)", fontSize: 14, marginTop: 14 }}>
              Times are for standard time; they move by an hour when your clocks change. India does not use daylight saving.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section style={{ padding: "70px 0" }}>
        <div className="tx-wrap" style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <h2 className="tx-h2">What we build for {market.short === "Europe" ? "European" : market.short} businesses</h2>
          <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))" }}>
            {SERVICES.map(({ Icon, title, text, href }) => (
              <Link key={title} href={href} className="tx-svc" style={{ borderRadius: 22, border: "1px solid var(--tx-line)", padding: 22, display: "flex", flexDirection: "column", gap: 10 }}>
                <Icon size={26} color="var(--tx-accent)" />
                <h3 style={{ fontSize: 20, fontWeight: 800 }}>{title}</h3>
                <p style={{ color: "var(--tx-muted)" }}>{text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Local rules */}
      <section style={{ padding: "40px 0 70px" }}>
        <div className="tx-wrap" style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <h2 className="tx-h2">Built for how things work in {market.short === "Europe" ? "Europe" : `the ${market.short}`}</h2>
          <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))" }}>
            {market.rules.map((r) => (
              <div key={r.title} style={{ borderRadius: 22, background: "var(--tx-ink)", color: "#fff", padding: 26, display: "flex", flexDirection: "column", gap: 10 }}>
                <ShieldCheck size={26} color="var(--tx-warm)" />
                <h3 style={{ fontSize: 20, fontWeight: 800 }}>{r.title}</h3>
                <p style={{ color: "rgba(255,255,255,.78)", lineHeight: 1.6 }}>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section style={{ padding: "40px 0 70px" }}>
        <div className="tx-wrap" style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <h2 className="tx-h2">How a remote project runs</h2>
          <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))" }}>
            {HOW.map((s, i) => (
              <li key={s.title} style={{ borderRadius: 22, border: "1px solid var(--tx-line)", padding: 22 }}>
                <span className="tx-eyebrow">Step {i + 1}</span>
                <h3 style={{ fontSize: 20, fontWeight: 800, marginTop: 6 }}>{s.title}</h3>
                <p style={{ color: "var(--tx-muted)", marginTop: 6 }}>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "40px 0 30px" }}>
        <div className="tx-wrap" style={{ maxWidth: 900, display: "flex", flexDirection: "column", gap: 16 }}>
          <h2 className="tx-h2">Questions from {market.short} clients</h2>
          {market.faqs.map((f) => (
            <details key={f.q} style={{ borderRadius: 18, border: "1px solid var(--tx-line)", padding: "18px 22px" }}>
              <summary style={{ fontWeight: 800, fontSize: 18, cursor: "pointer" }}>{f.q}</summary>
              <p style={{ color: "var(--tx-muted)", lineHeight: 1.65, marginTop: 10 }}>{f.a}</p>
            </details>
          ))}
          <p style={{ color: "var(--tx-muted)", paddingTop: 10 }}>
            Also working with:{" "}
            {others.map((m, i) => (
              <span key={m.slug}>
                {i > 0 && " · "}
                <Link href={m.path} style={{ color: "var(--tx-accent)", fontWeight: 700 }}>
                  {m.short}
                </Link>
              </span>
            ))}
            {" · "}
            <Link href="/" style={{ color: "var(--tx-accent)", fontWeight: 700 }}>
              India
            </Link>
          </p>
        </div>
      </section>

      <CtaBand
        title={`Planning a project in the ${market.short === "Europe" ? "EU" : market.short}?`}
        accent="Let’s talk."
        text={`Tell us what you need. You’ll get a clear plan and a fixed quote in ${market.currency} within 24 hours.`}
      />
    </div>
  );
}
