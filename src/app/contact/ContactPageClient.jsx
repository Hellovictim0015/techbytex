"use client";
import React, { useState } from "react";
import { Check, CheckCircle2, MessageCircle, Phone, Mail, MapPin, Clock, ArrowRight, Navigation } from "lucide-react";
import TrustBadge from "../components/redesign/TrustBadge";
import XMark from "../components/redesign/XMark";
import { BUSINESS_FACTS as F } from "../data/business";

const SERVICES = ["Website", "Mobile app", "E-commerce", "Custom software", "AI & automation", "UI/UX design", "Marketing", "GeM / Government"];
const BUDGETS = ["Under ₹25,000", "₹25,000 – ₹75,000", "₹75,000 – ₹2,00,000", "Above ₹2,00,000", "Not sure yet"];
const NEXT_STEPS = [
  ["We call you", "Within 24 hours, to understand your business and goals."],
  ["You get a plan", "A clear scope, timeline and fixed quote in writing."],
  ["We start building", "Design first, then development — with updates at every step."],
];

const EMPTY = { name: "", phone: "", email: "", business: "", services: [], budget: "", message: "" };

const inputStyle = {
  width: "100%",
  minHeight: 52,
  padding: "12px 16px",
  borderRadius: 14,
  border: "1.5px solid var(--tx-line)",
  background: "#fff",
  fontSize: 16,
  color: "var(--tx-ink)",
  outline: "none",
};
const labelStyle = { display: "flex", flexDirection: "column", gap: 8, fontSize: 14, fontWeight: 800 };

function Chip({ on, onClick, children, role = "checkbox" }) {
  return (
    <button
      type="button"
      role={role}
      aria-checked={on}
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        minHeight: 42,
        padding: "0 16px",
        borderRadius: 999,
        fontSize: 14,
        fontWeight: 800,
        border: `1.5px solid ${on ? "var(--tx-accent)" : "var(--tx-line)"}`,
        background: on ? "var(--tx-accent)" : "#fff",
        color: on ? "#fff" : "var(--tx-ink)",
        transition: "background .2s, border-color .2s",
      }}
    >
      {on && <Check size={14} strokeWidth={3} />}
      {children}
    </button>
  );
}

// Contact page in the White & Red redesign (techbytex-redesign/Contact.dc.html).
// The form posts to /api/send-email like every other site form, so enquiries
// land in Admin → Leads and the email inbox.
const ContactPage = () => {
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const toggleService = (s) =>
    setForm((f) => ({ ...f, services: f.services.includes(s) ? f.services.filter((x) => x !== s) : [...f.services, s] }));

  async function submit(e) {
    e.preventDefault();
    if (form.services.length === 0) {
      setError("Please pick what you need help with.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "contact",
          fullName: form.name,
          email: form.email,
          phone: form.phone,
          projectType: form.services.join(", "),
          budget: form.budget,
          business: form.business,
          message: [form.business && `Business: ${form.business}`, form.message].filter(Boolean).join("\n\n"),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) throw new Error(data.error || "Could not send your enquiry.");
      setSent(true);
      setForm(EMPTY);
    } catch (err) {
      setError(`${err.message} Please try again, or WhatsApp / call us at ${F.phone}.`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ background: "var(--tx-bg)", color: "var(--tx-ink)", overflow: "hidden" }}>
      {/* Hero */}
      <section style={{ position: "relative", padding: "70px 0 60px", overflow: "hidden" }}>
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
        <div className="tx-wrap" style={{ position: "relative", display: "flex", flexDirection: "column", gap: 26 }}>
          <TrustBadge className="tx-in1" />
          <h1 className="tx-in2" style={{ fontSize: "clamp(48px, 8.5vw, 124px)", lineHeight: 0.95, fontWeight: 800, letterSpacing: "-0.05em" }}>
            Let’s build{" "}
            <br />
            something <span style={{ color: "var(--tx-accent)" }}>great.</span>
          </h1>
          <p className="tx-in3 tx-lead" style={{ maxWidth: 640, fontSize: 19 }}>
            Tell us about your business. We’ll reply with a clear plan and a fixed quote within 24 hours — free, no obligation.
          </p>
        </div>
      </section>

      {/* Form + info */}
      <section style={{ padding: "20px 0 110px" }}>
        <div className="tx-wrap tx-split" style={{ gridTemplateColumns: "1.5fr 1fr", gap: 28, alignItems: "start" }}>
          <div style={{ borderRadius: 30, background: "#fff", border: "1px solid var(--tx-line)", boxShadow: "0 40px 80px -50px rgba(20,20,20,.35)", padding: "clamp(22px, 4vw, 44px)" }}>
            {sent ? (
              <div role="status" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 16, padding: "40px 0" }}>
                <span style={{ width: 76, height: 76, borderRadius: "50%", background: "var(--tx-accent)", display: "grid", placeItems: "center" }}>
                  <CheckCircle2 size={38} color="#fff" />
                </span>
                <h2 style={{ fontSize: 34, fontWeight: 800 }}>Thank you!</h2>
                <p className="tx-lead" style={{ maxWidth: 420 }}>
                  We have received your enquiry. Expect a call or WhatsApp message from us within 24 hours.
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
                  <a className="tx-btn tx-btn-red" href={F.whatsapp} target="_blank" rel="noopener noreferrer">
                    <MessageCircle size={18} /> Chat on WhatsApp
                  </a>
                  <button type="button" className="tx-btn tx-btn-line" onClick={() => setSent(false)}>
                    Send another enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                  <h2 style={{ fontSize: 28, fontWeight: 800 }}>Project enquiry</h2>
                  <span style={{ padding: "6px 12px", borderRadius: 999, background: "var(--tx-accent-soft)", color: "var(--tx-accent)", fontSize: 13, fontWeight: 800 }}>Takes 1 minute</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(230px, 100%), 1fr))", gap: 16 }}>
                  <label style={labelStyle}>
                    Your name
                    <input required name="name" autoComplete="name" value={form.name} onChange={set("name")} style={inputStyle} />
                  </label>
                  <label style={labelStyle}>
                    Phone / WhatsApp
                    <input name="phone" type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} placeholder="98XXXXXXXX" style={inputStyle} />
                  </label>
                  <label style={labelStyle}>
                    Email
                    <input required name="email" type="email" autoComplete="email" value={form.email} onChange={set("email")} style={inputStyle} />
                  </label>
                  <label style={labelStyle}>
                    Business name &amp; city
                    <input name="business" autoComplete="organization" value={form.business} onChange={set("business")} placeholder="e.g. Sharma Jewellers, Raipur" style={inputStyle} />
                  </label>
                </div>

                <fieldset style={{ border: 0, padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                  <legend style={{ fontSize: 14, fontWeight: 800, marginBottom: 10 }}>What do you need? (choose any)</legend>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {SERVICES.map((s) => (
                      <Chip key={s} on={form.services.includes(s)} onClick={() => toggleService(s)}>
                        {s}
                      </Chip>
                    ))}
                  </div>
                </fieldset>

                <fieldset style={{ border: 0, padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                  <legend style={{ fontSize: 14, fontWeight: 800, marginBottom: 10 }}>Approximate budget</legend>
                  <div role="radiogroup" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {BUDGETS.map((b) => (
                      <Chip key={b} role="radio" on={form.budget === b} onClick={() => setForm((f) => ({ ...f, budget: f.budget === b ? "" : b }))}>
                        {b}
                      </Chip>
                    ))}
                  </div>
                </fieldset>

                <label style={labelStyle}>
                  Tell us about your project
                  <textarea name="message" rows={5} value={form.message} onChange={set("message")} placeholder="What should the website or app do? Any deadline?" style={{ ...inputStyle, resize: "vertical" }} />
                </label>

                {error && (
                  <p role="alert" style={{ padding: "12px 16px", borderRadius: 14, background: "var(--tx-accent-soft)", color: "var(--tx-accent-deep)", fontSize: 14, fontWeight: 700 }}>
                    {error}
                  </p>
                )}
                <button type="submit" disabled={loading} className="tx-btn tx-btn-red" style={{ minHeight: 58, fontSize: 17, opacity: loading ? 0.7 : 1 }}>
                  {loading ? "Sending…" : "Send enquiry"} {!loading && <ArrowRight size={18} />}
                </button>
                <p style={{ fontSize: 13, color: "var(--tx-muted)", textAlign: "center" }}>Your details stay private. We never share them.</p>
              </form>
            )}
          </div>

          <aside style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ position: "relative", overflow: "hidden", borderRadius: 26, background: "var(--tx-ink)", color: "#fff", padding: 26, display: "flex", flexDirection: "column", gap: 14 }}>
              <XMark size={200} stroke="var(--tx-accent)" strokeWidth={2} bg="var(--tx-ink)" style={{ position: "absolute", right: -60, bottom: -60 }} />
              <span style={{ fontSize: 13, fontWeight: 800, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--tx-warm)" }}>Fastest reply</span>
              <a className="tx-btn tx-btn-red" href={F.whatsapp} target="_blank" rel="noopener noreferrer" style={{ position: "relative" }}>
                <MessageCircle size={18} /> Chat on WhatsApp
              </a>
              <a className="tx-btn" href={F.phoneHref} style={{ position: "relative", border: "1.5px solid rgba(255,255,255,.5)", color: "#fff" }}>
                <Phone size={18} /> Call us
              </a>
            </div>
            {[
              { Icon: Phone, label: "Call us", value: F.phone, href: F.phoneHref },
              { Icon: Mail, label: "Email", value: F.email, href: `mailto:${F.email}` },
              { Icon: MapPin, label: "Office", value: F.address },
              { Icon: Clock, label: "Hours", value: F.hours },
            ].map(({ Icon, label, value, href }) => {
              const Tag = href ? "a" : "div";
              return (
                <Tag key={label} href={href} style={{ display: "flex", gap: 14, alignItems: "center", padding: "16px 18px", borderRadius: 20, background: "#fff", border: "1px solid var(--tx-line)" }}>
                  <span style={{ width: 44, height: 44, flex: "none", borderRadius: 14, background: "var(--tx-accent-soft)", display: "grid", placeItems: "center" }}>
                    <Icon size={20} color="var(--tx-accent)" />
                  </span>
                  <span style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
                    <span style={{ fontSize: 12, fontWeight: 800, color: "var(--tx-muted)" }}>{label}</span>
                    <span style={{ fontSize: 15, fontWeight: 800, overflowWrap: "anywhere" }}>{value}</span>
                  </span>
                </Tag>
              );
            })}
            <div style={{ borderRadius: 20, overflow: "hidden", border: "1px solid var(--tx-line)" }}>
              <iframe
                title="TechByteX location — Dalli Rajhara, Chhattisgarh"
                src="https://www.google.com/maps?q=Dalli+Rajhara,+Chhattisgarh+491228&output=embed"
                style={{ display: "block", width: "100%", height: 220, border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a href={F.mapsUrl} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: 12, fontSize: 14, fontWeight: 800, color: "var(--tx-accent)" }}>
                <Navigation size={16} /> Get directions
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Next steps */}
      <section style={{ padding: "110px 0", background: "var(--tx-card)", borderTop: "1px solid var(--tx-line)" }}>
        <div className="tx-wrap" style={{ display: "flex", flexDirection: "column", gap: 46 }}>
          <h2 className="tx-rv tx-h2" style={{ maxWidth: 820 }}>
            What happens after you <span style={{ color: "var(--tx-accent)" }}>send</span> the form?
          </h2>
          <ol style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: 18, listStyle: "none", padding: 0, margin: 0 }}>
            {NEXT_STEPS.map(([title, text], i) => (
              <li key={title} className="tx-swing" style={{ padding: 30, borderRadius: 26, background: "#fff", border: "1px solid var(--tx-line)", display: "flex", flexDirection: "column", gap: 12 }}>
                <span className="tx-display" style={{ width: 54, height: 54, borderRadius: "50%", background: i === 0 ? "var(--tx-accent)" : "var(--tx-ink)", color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 22 }}>
                  {i + 1}
                </span>
                <h3 style={{ fontSize: 23, fontWeight: 700 }}>{title}</h3>
                <p style={{ fontSize: 15, lineHeight: 1.6, color: "var(--tx-muted)" }}>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
