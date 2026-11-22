import { BUSINESS_FACTS as F } from "../../data/business";
import XMark from "./XMark";
import GemCards from "./GemCards";

const WORK = ["Website redesign", "Department portals", "Mobile apps", "Software & dashboards", "Maintenance contracts"];

// Red "Government & PSU projects" band. Shown only when the business is a
// GeM seller; the credential cards (GemCards) drop in with a bounce.
export default function GemSection() {
  if (!F.gemSeller) return null;
  const msme = F.udyamRegistered ? " and a Udyam-registered MSME" : "";

  return (
    <section id="gem" style={{ padding: "110px 0", background: "var(--tx-accent)", color: "#fff", position: "relative", overflow: "hidden" }}>
      <XMark size={760} stroke="#fff" strokeWidth={1} bg="var(--tx-accent)" className="tx-dialspin" style={{ position: "absolute", right: -200, top: -160, opacity: 0.1 }} />
      <div className="tx-wrap tx-split" style={{ position: "relative", gridTemplateColumns: "1.1fr 1fr", gap: 56, alignItems: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <span className="tx-rv" style={{ fontSize: 14, fontWeight: 800, letterSpacing: ".12em", textTransform: "uppercase", color: "rgba(255,255,255,.85)" }}>
            Government &amp; PSU projects
          </span>
          <h2 className="tx-rv tx-h2">We also work on GeM tenders.</h2>
          <p className="tx-rv" style={{ fontSize: 18, lineHeight: 1.65, color: "rgba(255,255,255,.88)", maxWidth: 560 }}>
            TechByteX is a GeM-registered seller{msme}. We bid for and deliver websites, portals, mobile apps and software for
            government departments, PSUs, universities and institutions.
          </p>
          <div className="tx-rv" style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {WORK.map((w) => (
              <span key={w} style={{ padding: "9px 15px", borderRadius: 999, border: "1px solid rgba(255,255,255,.4)", fontSize: 14, fontWeight: 700 }}>
                {w}
              </span>
            ))}
          </div>
        </div>
        <GemCards />
      </div>
    </section>
  );
}
