import { trustLines } from "../../data/business";

// "Verified business" pill whose last line rolls through the registrations.
export default function TrustBadge({ className = "" }) {
  const lines = trustLines();
  if (lines.length === 0) return null;
  // The roll animation expects four rows: repeat the first at the end so it loops seamlessly.
  const rows = [...lines, ...lines, ...lines].slice(0, 3).concat(lines[0]);
  // Screen readers get the plain list (sr-only) instead of the animation.
  return (
    <div
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        padding: "7px 20px 7px 7px",
        borderRadius: 999,
        background: "#fff",
        border: "1px solid var(--tx-line)",
        boxShadow: "0 14px 30px -20px rgba(20,20,20,.35)",
        maxWidth: "100%",
      }}
    >
      <span style={{ width: 36, height: 36, flex: "none", borderRadius: "50%", background: "var(--tx-accent)", display: "grid", placeItems: "center" }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />
          <path className="tx-chk" d="M8.5 12l2.5 2.5 4.5-5" />
        </svg>
      </span>
      <span className="tx-hide-sm" style={{ fontSize: 12, fontWeight: 800, letterSpacing: ".1em", color: "var(--tx-accent)", textTransform: "uppercase", whiteSpace: "nowrap" }}>
        Verified business
      </span>
      <span aria-hidden="true" className="tx-hide-sm" style={{ width: 1, height: 18, background: "var(--tx-line)" }} />
      <span style={{ display: "inline-block", height: "1.4em", overflow: "hidden", fontSize: 15, fontWeight: 800, lineHeight: "1.4em", minWidth: 0 }}>
        <span aria-hidden="true" className={lines.length > 1 ? "tx-trust-roll" : undefined} style={{ display: "flex", flexDirection: "column" }}>
          {(lines.length > 1 ? rows : lines).map((line, i) => (
            <span key={i} style={{ whiteSpace: "nowrap" }}>
              {line}
            </span>
          ))}
        </span>
      </span>
      <span className="sr-only">{lines.join(", ")}</span>
    </div>
  );
}
