import Image from "next/image";
import Link from "next/link";
import { Linkedin, MapPin } from "lucide-react";
import TrustBadge from "../components/redesign/TrustBadge";
import GemSection from "../components/redesign/GemSection";
import CtaBand from "../components/redesign/CtaBand";
import XMark from "../components/redesign/XMark";
import { HomeFaq } from "../components/home/FounderFaq";
import { BUSINESS_FACTS as F } from "../data/business";

const VALUES = [
  ["Honest pricing", "A written, fixed quote before we start." + (F.gstRegistered ? " GST invoice for every payment." : "")],
  ["Quality over speed", "We do not copy templates. Every design is made for your business."],
  ["Always reachable", "Call or WhatsApp us directly — you will always get a real reply."],
  ["We stay after launch", "Updates, fixes and support after your website or app goes live."],
];

const TOOLBOX = ["Next.js", "React", "Node.js", "Flutter", "React Native", "Tailwind", "MySQL", "MongoDB", "AWS", "Docker", "Razorpay", "Figma", "Firebase", "Shopify", "OpenAI", "GitHub"];

// Areas we work in; the ones with their own page are links.
const AREAS = [
  { name: "Dalli Rajhara", href: "/web-development-dalli-rajhara" },
  { name: "Balod" },
  { name: "Raipur", href: "/web-development-raipur" },
  { name: "Bhilai", href: "/web-development-bhilai" },
  { name: "Durg", href: "/web-development-durg" },
  { name: "Bilaspur", href: "/web-development-bilaspur" },
  { name: "Rajnandgaon" },
  { name: "Jagdalpur" },
  { name: "Korba" },
  { name: "All over India", href: "/web-development-chhattisgarh" },
];

function Hero() {
  return (
    <section style={{ position: "relative", padding: "70px 0 90px", overflow: "hidden" }}>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(var(--tx-line) 1.3px, transparent 1.3px)",
          backgroundSize: "28px 28px",
          maskImage: "linear-gradient(to bottom, black, transparent 75%)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent 75%)",
        }}
      />
      <div className="tx-wrap" style={{ position: "relative", display: "flex", flexDirection: "column", gap: 28 }}>
        <TrustBadge className="tx-in1" />
        <h1 className="tx-in2" style={{ fontSize: "clamp(48px, 8.5vw, 124px)", lineHeight: 0.95, fontWeight: 800, letterSpacing: "-0.05em", maxWidth: 1100 }}>
          Big-city quality.{" "}
          <br />
          Small-town <span style={{ color: "var(--tx-accent)" }}>heart.</span>
        </h1>
        <p className="tx-in3 tx-lead" style={{ maxWidth: 720, fontSize: 19 }}>
          TechByteX started in Dalli Rajhara with one simple idea: businesses in Chhattisgarh deserve the same quality websites,
          apps and software that big companies in metro cities get — at honest prices, with real support.
        </p>
      </div>
    </section>
  );
}

function Story() {
  const regs = [F.udyamRegistered && "a Udyam-registered MSME", F.gstRegistered && "GST-registered", F.gemSeller && "a GeM-registered seller"].filter(Boolean);
  const regText = regs.length ? ` We are ${regs.length > 1 ? `${regs.slice(0, -1).join(", ")} and ${regs[regs.length - 1]}` : regs[0]} — so we can work with private businesses and government departments alike.` : "";
  return (
    <section style={{ padding: "40px 0 110px" }}>
      <div className="tx-wrap tx-split" style={{ gridTemplateColumns: "1fr 1.2fr", gap: 56, alignItems: "center" }}>
        <div className="tx-rv" style={{ position: "relative", borderRadius: 30, overflow: "hidden", background: "var(--tx-accent)", aspectRatio: "4 / 5", maxWidth: 460 }}>
          <Image src={F.founderPhoto} alt={`${F.founder}, founder of TechByteX`} fill sizes="(min-width: 980px) 460px, 100vw" style={{ objectFit: "cover" }} />
          <div style={{ position: "absolute", left: 16, right: 16, bottom: 16, padding: "14px 18px", borderRadius: 18, background: "rgba(255,255,255,.94)" }}>
            <p className="tx-display" style={{ fontWeight: 800, fontSize: 20 }}>
              {F.founder}
            </p>
            <p style={{ fontSize: 13, fontWeight: 700, color: "var(--tx-muted)" }}>{F.founderRole}, TechByteX</p>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <span className="tx-rv tx-eyebrow">Our story</span>
          <p className="tx-rv tx-display" style={{ fontSize: "clamp(24px, 2.6vw, 34px)", lineHeight: 1.3, fontWeight: 700 }}>
            “Most local businesses either get a cheap template site that brings no customers, or they have to go to big agencies in
            metro cities. I started TechByteX to change that.”
          </p>
          <p className="tx-rv tx-lead">
            Since our founding on {F.founded}, we have built e-commerce stores, tourism and education platforms, healthcare
            portals and mobile apps for clients across Chhattisgarh and India.{regText}
          </p>
          <a className="tx-rv tx-btn tx-btn-ink" href={F.linkedin} target="_blank" rel="noopener noreferrer" style={{ alignSelf: "flex-start" }}>
            <Linkedin size={18} /> Connect with Chandan on LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

function Facts() {
  const rows = [
    ["Business name", F.name],
    ["Type", F.type],
    ["Founded", F.founded],
    F.udyamRegistered && ["MSME", `Udyam-registered · ${F.udyamCategory}`],
    F.gstRegistered && ["GST", F.gstin ? `GSTIN: ${F.gstin}` : "GST-registered"],
    F.gemSeller && ["Government", F.gemSellerId ? `GeM-registered seller · ${F.gemSellerId}` : "GeM-registered seller"],
    ["Head office", "Dalli Rajhara, Balod, Chhattisgarh"],
    ["Founder", F.founder],
  ].filter(Boolean);
  return (
    <section style={{ padding: "110px 0", background: "var(--tx-ink)", color: "#fff" }}>
      <div className="tx-wrap tx-split" style={{ gap: 56, alignItems: "start" }}>
        <div className="tx-rv" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <span className="tx-eyebrow" style={{ color: "var(--tx-warm)" }}>
            Company facts
          </span>
          <h2 className="tx-h2">A registered, verified business.</h2>
          <p style={{ fontSize: 18, lineHeight: 1.65, color: "rgba(255,255,255,.72)" }}>
            Work with a company you can check — not a freelancer who disappears after taking an advance.
          </p>
        </div>
        <dl className="tx-rv" style={{ margin: 0, borderTop: "1px solid rgba(255,255,255,.15)" }}>
          {rows.map(([k, v]) => (
            <div key={k} style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "4px 20px", padding: "16px 0", borderBottom: "1px solid rgba(255,255,255,.12)" }}>
              <dt style={{ fontSize: 14, fontWeight: 700, color: "rgba(255,255,255,.6)" }}>{k}</dt>
              <dd style={{ margin: 0, fontSize: 16, fontWeight: 800 }}>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Values() {
  return (
    <section style={{ padding: "120px 0" }}>
      <div className="tx-wrap" style={{ display: "flex", flexDirection: "column", gap: 46 }}>
        <div className="tx-rv" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <span className="tx-eyebrow">What we believe</span>
          <h2 className="tx-h2">Four promises we keep.</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(250px, 100%), 1fr))", gap: 18 }}>
          {VALUES.map(([title, text], i) => (
            <div key={title} className="tx-svc tx-swing" style={{ padding: 30, borderRadius: 26, background: i === 0 ? "var(--tx-accent)" : "#fff", color: i === 0 ? "#fff" : "var(--tx-ink)", border: `1px solid ${i === 0 ? "var(--tx-accent)" : "var(--tx-line)"}`, display: "flex", flexDirection: "column", gap: 14 }}>
              <span className="tx-display" style={{ fontWeight: 800, fontSize: 44, lineHeight: 1, color: i === 0 ? "#fff" : "transparent", WebkitTextStroke: i === 0 ? undefined : "1.5px var(--tx-accent)" }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 style={{ fontSize: 23, fontWeight: 700 }}>{title}</h3>
              <p style={{ fontSize: 15, lineHeight: 1.6, color: i === 0 ? "rgba(255,255,255,.85)" : "var(--tx-muted)" }}>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Toolbox: tech names on a slowly turning ring (pure CSS).
function TechWheel() {
  const n = TOOLBOX.length;
  return (
    <section style={{ padding: "110px 0", background: "var(--tx-card)", borderTop: "1px solid var(--tx-line)", borderBottom: "1px solid var(--tx-line)", overflow: "hidden" }}>
      <div className="tx-wrap tx-split" style={{ gap: 56, alignItems: "center" }}>
        <div className="tx-rv" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <span className="tx-eyebrow">Our toolbox</span>
          <h2 className="tx-h2">The same technology top product companies use.</h2>
        </div>
        <div className="tx-hub-stage" style={{ position: "relative", width: "min(520px, 100%)", aspectRatio: "1", justifySelf: "center" }}>
          <div aria-hidden="true" style={{ position: "absolute", inset: "8%", borderRadius: "50%", border: "1.5px dashed var(--tx-line)" }} />
          <div style={{ position: "absolute", inset: "34%", borderRadius: "50%", background: "var(--tx-accent)", display: "grid", placeItems: "center" }}>
            <XMark size="45%" fill="#fff" className="tx-dialspin" />
          </div>
          <ul className="tx-hub" style={{ position: "absolute", inset: 0, listStyle: "none", padding: 0, margin: 0 }}>
            {TOOLBOX.map((t, i) => {
              const deg = (360 / n) * i;
              return (
                <li key={t} style={{ position: "absolute", left: "50%", top: "50%", transform: `rotate(${deg}deg) translateY(calc(-1 * min(220px, 42vw))) rotate(-${deg}deg)` }}>
                  <span className="tx-hubc" style={{ translate: "-50% -50%" }}>
                    <span style={{ display: "inline-block", whiteSpace: "nowrap", padding: "7px 12px", borderRadius: 999, background: "#fff", border: "1px solid var(--tx-line)", fontSize: 13, fontWeight: 800, boxShadow: "0 10px 20px -14px rgba(20,20,20,.4)" }}>
                      {t}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Team({ team }) {
  if (!team?.length) return null;
  return (
    <section style={{ padding: "120px 0" }}>
      <div className="tx-wrap" style={{ display: "flex", flexDirection: "column", gap: 46 }}>
        <div className="tx-rv" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <span className="tx-eyebrow">The team</span>
          <h2 className="tx-h2">The people who build your project.</h2>
        </div>
        <ul style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(230px, 100%), 1fr))", gap: 18, listStyle: "none", padding: 0, margin: 0 }}>
          {team.map((m) => (
            <li key={m.name} className="tx-svc tx-swing" style={{ borderRadius: 26, overflow: "hidden", background: "#fff", border: "1px solid var(--tx-line)" }}>
              <div style={{ position: "relative", aspectRatio: "1", background: "var(--tx-accent-soft)" }}>
                <Image src={m.image} alt={m.name} fill sizes="(min-width: 980px) 280px, 50vw" style={{ objectFit: "cover" }} />
              </div>
              <div style={{ padding: "16px 20px 20px" }}>
                <p className="tx-display" style={{ fontWeight: 800, fontSize: 19 }}>
                  {m.name}
                </p>
                <p style={{ fontSize: 14, fontWeight: 700, color: "var(--tx-accent)" }}>{m.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Areas() {
  return (
    <section style={{ padding: "110px 0" }}>
      <div className="tx-wrap" style={{ display: "flex", flexDirection: "column", gap: 40 }}>
        <div className="tx-rv tx-split">
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <span className="tx-eyebrow">Where we work</span>
            <h2 className="tx-h2">Rooted in Chhattisgarh. Working across India.</h2>
          </div>
          <p className="tx-lead" style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <MapPin size={20} color="var(--tx-accent)" /> {F.address}
          </p>
        </div>
        <div className="tx-rv" style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {AREAS.map((a) => {
            const style = { padding: "12px 20px", borderRadius: 999, fontSize: 16, fontWeight: 800, border: "1px solid var(--tx-line)", background: a.href ? "#fff" : "var(--tx-card)" };
            return a.href ? (
              <Link key={a.name} href={a.href} className="tx-inc" style={style}>
                {a.name}
              </Link>
            ) : (
              <span key={a.name} style={style}>
                {a.name}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// About page in the White & Red redesign (techbytex-redesign/About.dc.html),
// keeping the team and FAQ from the earlier About page.
export default function AboutRedesign({ team, faqs }) {
  return (
    <div style={{ background: "var(--tx-bg)", color: "var(--tx-ink)", overflow: "hidden" }}>
      <Hero />
      <Story />
      <Facts />
      <Values />
      <TechWheel />
      <Team team={team} />
      <Areas />
      <GemSection />
      <HomeFaq faqs={faqs} />
      <CtaBand title="Ready to grow online?" accent="Let’s talk today." showDetails={false} />
    </div>
  );
}
