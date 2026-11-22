import { Check, Bell, ShoppingBag, MousePointer2, TrendingUp, Bot } from "lucide-react";
import XMark from "../redesign/XMark";

// Small looping illustrations for each service on /services (decorative only).

const card = { background: "#fff", borderRadius: 18, boxShadow: "0 30px 60px -30px rgba(20,20,20,.4)" };
const line = (w, color = "#E9E6E0", h = 8) => ({ height: h, borderRadius: 6, background: color, "--w": w });

function Browser({ children, url = "yourbusiness.in", width = 380 }) {
  return (
    <div style={{ ...card, width, maxWidth: "100%", overflow: "hidden" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "10px 14px", borderBottom: "1px solid #eee" }}>
        <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#E5674F" }} />
        <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#F2B544" }} />
        <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#3BB273" }} />
        <span style={{ marginLeft: 10, flex: 1, padding: "4px 10px", borderRadius: 999, background: "#F4F1EF", fontSize: 11, fontWeight: 700, color: "var(--tx-muted)" }}>
          🔒 {url}
        </span>
      </div>
      <div style={{ padding: 18 }}>{children}</div>
    </div>
  );
}

function WebsiteMock() {
  return (
    <div style={{ position: "relative" }}>
      <Browser>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div className="tx-tl" style={line("70%", "var(--tx-ink)", 16)} />
          <div className="tx-tl" style={{ ...line("92%"), animationDelay: ".3s" }} />
          <div className="tx-tl" style={{ ...line("60%"), animationDelay: ".6s" }} />
          <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
            <span style={{ padding: "8px 14px", borderRadius: 999, background: "var(--tx-accent)", color: "#fff", fontSize: 11, fontWeight: 800 }}>Enquire now</span>
            <span style={{ padding: "8px 14px", borderRadius: 999, border: "1px solid var(--tx-line)", fontSize: 11, fontWeight: 800 }}>WhatsApp</span>
          </div>
          <div style={{ height: 90, borderRadius: 12, background: "var(--tx-accent-soft)", marginTop: 6 }} />
        </div>
      </Browser>
      <div className="tx-si2" style={{ ...card, position: "absolute", left: -18, bottom: -22, padding: "10px 14px", display: "flex", alignItems: "center", gap: 8, fontSize: 12, fontWeight: 800 }}>
        <Check size={16} color="#3BB273" /> Google: Page 1 · Mobile friendly · SSL
      </div>
    </div>
  );
}

function Phone({ children }) {
  return (
    <div style={{ width: 200, height: 380, borderRadius: 36, background: "var(--tx-ink)", padding: 8, boxShadow: "0 40px 70px -30px rgba(20,20,20,.5)" }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 29, background: "#fff", overflow: "hidden", display: "flex", flexDirection: "column" }}>{children}</div>
    </div>
  );
}

function AppMock() {
  return (
    <div style={{ position: "relative" }}>
      <Phone>
        <div style={{ height: 110, background: "var(--tx-accent)", padding: 16, color: "#fff", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
          <span style={{ fontWeight: 800, fontSize: 15 }}>Hello, Rahul 👋</span>
          <span style={{ fontSize: 11, opacity: 0.8 }}>2 bookings today</span>
        </div>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={`tx-si${i + 1}`} style={{ margin: "10px 12px 0", padding: 10, borderRadius: 12, background: "#F6F2F1", display: "flex", gap: 8, alignItems: "center" }}>
            <span style={{ width: 26, height: 26, borderRadius: 8, background: i === 0 ? "var(--tx-accent)" : "#E2DBD9" }} />
            <span style={{ flex: 1, display: "grid", gap: 4 }}>
              <span style={line("80%", "#D9D2CF", 6)} />
              <span style={line("50%", "#E9E6E0", 6)} />
            </span>
          </div>
        ))}
      </Phone>
      <div className="tx-si1" style={{ ...card, position: "absolute", right: -70, top: 40, padding: "10px 14px", display: "flex", alignItems: "center", gap: 10, fontSize: 12, fontWeight: 800 }}>
        <span className="tx-bounce" style={{ width: 28, height: 28, borderRadius: "50%", background: "var(--tx-accent)", color: "#fff", display: "grid", placeItems: "center" }}>
          <Bell size={14} />
        </span>
        New booking received
      </div>
    </div>
  );
}

function StoreMock() {
  return (
    <div style={{ display: "flex", gap: 16, alignItems: "flex-end", flexWrap: "wrap", justifyContent: "center" }}>
      <div style={{ ...card, width: 210, padding: 14, display: "grid", gap: 10 }}>
        <div style={{ height: 130, borderRadius: 12, background: "linear-gradient(135deg, var(--tx-accent-soft), #F6D5CF)", display: "grid", placeItems: "center" }}>
          <ShoppingBag size={42} color="var(--tx-accent)" />
        </div>
        <span style={{ fontWeight: 800, fontSize: 14 }}>Product name</span>
        <span style={{ fontWeight: 800, fontSize: 18, color: "var(--tx-accent)" }}>₹ 1,499</span>
        <span className="tx-bounce" style={{ padding: "9px 0", borderRadius: 999, background: "var(--tx-ink)", color: "#fff", fontSize: 12, fontWeight: 800, textAlign: "center" }}>
          Add to cart
        </span>
      </div>
      <div className="tx-si2" style={{ ...card, padding: "12px 16px", display: "flex", alignItems: "center", gap: 8, fontSize: 12, fontWeight: 800 }}>
        <Check size={16} color="#3BB273" /> Paid via UPI · Order placed
      </div>
    </div>
  );
}

function DashboardMock() {
  const bars = [40, 65, 50, 80, 60, 95, 75];
  return (
    <div style={{ ...card, width: 400, maxWidth: "100%", padding: 20, display: "grid", gap: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontWeight: 800 }}>Business dashboard</span>
        <span style={{ padding: "4px 10px", borderRadius: 999, background: "var(--tx-accent-soft)", color: "var(--tx-accent)", fontSize: 11, fontWeight: 800 }}>● LIVE</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
        {["Sales", "Orders", "Leads"].map((k, i) => (
          <div key={k} style={{ padding: 10, borderRadius: 12, background: "#F7F4F3" }}>
            <span style={{ fontSize: 11, color: "var(--tx-muted)", fontWeight: 700 }}>{k}</span>
            <div className="tx-tl" style={{ ...line(`${60 + i * 12}%`, i === 0 ? "var(--tx-accent)" : "var(--tx-ink)", 10), marginTop: 6 }} />
          </div>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 120 }}>
        {bars.map((h, i) => (
          <span key={i} className="tx-gbar" style={{ flex: 1, height: `${h}%`, borderRadius: 6, background: i === 5 ? "var(--tx-accent)" : "#E2DBD9", animationDelay: `${i * 0.12}s` }} />
        ))}
      </div>
    </div>
  );
}

function ChatMock() {
  const bubble = (mine) => ({
    maxWidth: "80%",
    padding: "10px 14px",
    borderRadius: 16,
    fontSize: 13,
    fontWeight: 600,
    lineHeight: 1.45,
    alignSelf: mine ? "flex-end" : "flex-start",
    background: mine ? "var(--tx-ink)" : "#F4F0EF",
    color: mine ? "#fff" : "var(--tx-ink)",
  });
  return (
    <div style={{ ...card, width: 360, maxWidth: "100%", overflow: "hidden" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 16px", background: "var(--tx-accent)", color: "#fff" }}>
        <Bot size={20} />
        <span style={{ fontWeight: 800, fontSize: 14 }}>AI Assistant</span>
        <span style={{ marginLeft: "auto", fontSize: 11, opacity: 0.85 }}>● online</span>
      </div>
      <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 10 }}>
        <span className="tx-si1" style={bubble(true)}>Do you deliver in Raipur?</span>
        <span className="tx-si2" style={bubble(false)}>Yes! Delivery in 2 days. Want me to book your order?</span>
        <span className="tx-si3" style={bubble(true)}>Yes please</span>
        <span className="tx-si4" style={bubble(false)}>Done ✓ Confirmation sent on WhatsApp.</span>
      </div>
    </div>
  );
}

function DesignMock() {
  return (
    <div style={{ position: "relative", width: 380, maxWidth: "100%", height: 300 }}>
      {["Home", "Product", "Designer"].map((label, i) => (
        <div
          key={label}
          style={{ ...card, position: "absolute", left: i * 120, top: i * 30, width: 150, height: 230, padding: 10, display: "grid", gridTemplateRows: "auto 1fr", gap: 8, transform: `rotate(${(i - 1) * 4}deg)` }}
        >
          <span style={{ fontSize: 11, fontWeight: 800, color: "var(--tx-muted)" }}>{label}</span>
          <div style={{ borderRadius: 10, background: i === 1 ? "var(--tx-accent-soft)" : "#F4F0EF", display: "grid", gap: 6, padding: 10, alignContent: "start" }}>
            <span style={line("70%", i === 1 ? "var(--tx-accent)" : "#D9D2CF", 10)} />
            <span style={line("90%", "#E9E6E0", 6)} />
            <span style={line("50%", "#E9E6E0", 6)} />
          </div>
        </div>
      ))}
      <span className="tx-cursor" style={{ position: "absolute", left: 40, top: 40, color: "var(--tx-accent)" }}>
        <MousePointer2 size={26} fill="var(--tx-accent)" />
      </span>
    </div>
  );
}

function MarketingMock() {
  return (
    <div style={{ ...card, width: 400, maxWidth: "100%", padding: 20, display: "grid", gap: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontWeight: 800 }}>Ad campaign · Leads</span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 12, fontWeight: 800, color: "#3BB273" }}>
          <TrendingUp size={14} /> growing
        </span>
      </div>
      <svg viewBox="0 0 360 140" width="100%" height="140" aria-hidden="true">
        <path className="tx-ld" d="M0 120 C 50 110, 70 90, 110 92 S 170 60, 210 64 S 280 20, 360 14" fill="none" stroke="var(--tx-accent)" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {["Meta Ads", "WhatsApp leads", "Google Profile"].map((t) => (
          <span key={t} className="tx-chip">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export const SERVICE_MOCKS = {
  website: WebsiteMock,
  app: AppMock,
  store: StoreMock,
  software: DashboardMock,
  ai: ChatMock,
  design: DesignMock,
  marketing: MarketingMock,
};

// Tinted stage the mockup sits on, with a faint X in the corner.
export function MockStage({ kind, dark = false }) {
  const Mock = SERVICE_MOCKS[kind];
  return (
    <div className="tx-mock tx-rv" aria-hidden="true" style={{ background: dark ? "var(--tx-ink)" : "var(--tx-card)", border: "1px solid var(--tx-line)" }}>
      <XMark size={320} fill={dark ? "#fff" : "var(--tx-accent)"} style={{ position: "absolute", right: -80, bottom: -80, opacity: dark ? 0.06 : 0.07 }} />
      <div style={{ position: "relative" }}>{Mock && <Mock />}</div>
    </div>
  );
}
