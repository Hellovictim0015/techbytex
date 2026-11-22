"use client";
import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, PlayCircle } from "lucide-react";

const unoptimized = (src) => typeof src === "string" && !src.startsWith("/");
const host = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
};

// Case studies with category tabs (categories come from Admin → Portfolio).
export default function WorkCases({ projects }) {
  const [filter, setFilter] = useState("All");
  const tabs = useMemo(() => {
    const cats = [...new Set(projects.map((p) => p.category).filter(Boolean))];
    return ["All", ...cats].map((label) => ({
      label,
      count: label === "All" ? projects.length : projects.filter((p) => p.category === label).length,
    }));
  }, [projects]);
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="cases" style={{ padding: "110px 0" }}>
      <div className="tx-wrap" style={{ display: "flex", flexDirection: "column", gap: 40 }}>
        <div className="tx-split">
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <span className="tx-eyebrow">Case studies</span>
            <h2 className="tx-h2">What we built, and how.</h2>
          </div>
          <div role="tablist" aria-label="Filter projects" style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "flex-start" }}>
            {tabs.map((t) => {
              const active = t.label === filter;
              return (
                <button
                  key={t.label}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(t.label)}
                  className="tx-btn"
                  style={{
                    minHeight: 44,
                    padding: "0 16px",
                    fontSize: 14,
                    gap: 8,
                    background: active ? "var(--tx-ink)" : "#fff",
                    color: active ? "#fff" : "var(--tx-ink)",
                    border: `1px solid ${active ? "var(--tx-ink)" : "var(--tx-line)"}`,
                  }}
                >
                  {t.label}
                  <span style={{ fontSize: 12, padding: "2px 8px", borderRadius: 999, background: active ? "var(--tx-accent)" : "var(--tx-accent-soft)", color: active ? "#fff" : "var(--tx-accent)" }}>
                    {t.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          {shown.map((p, i) => {
            const site = host(p.link);
            const features = (p.features || []).slice(0, 4);
            return (
              <article
                key={p.id ?? p.title}
                className="tx-split"
                style={{ gridTemplateColumns: "1.1fr 1fr", gap: 0, alignItems: "stretch", borderRadius: 28, overflow: "hidden", border: "1px solid var(--tx-line)", background: "#fff" }}
              >
                <Link
                  href={p.slug ? `/portfolio/${p.slug}` : "/portfolio"}
                  style={{ position: "relative", minHeight: 300, background: "var(--tx-card)", display: "block" }}
                  aria-label={`${p.title} case study`}
                >
                  {p.image && (
                    <Image
                      src={p.image}
                      alt={p.altText || p.title}
                      fill
                      sizes="(min-width: 980px) 640px, 100vw"
                      unoptimized={unoptimized(p.image)}
                      style={{ objectFit: "contain", padding: 20 }}
                    />
                  )}
                </Link>
                <div style={{ padding: "clamp(24px, 3vw, 40px)", display: "flex", flexDirection: "column", gap: 14 }}>
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10, fontSize: 13, fontWeight: 800 }}>
                    <span className="tx-display" style={{ color: "transparent", WebkitTextStroke: "1.5px var(--tx-accent)", fontSize: 34, lineHeight: 1 }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {p.category && <span style={{ padding: "5px 10px", borderRadius: 999, background: "var(--tx-accent-soft)", color: "var(--tx-accent)" }}>{p.category}</span>}
                    {site && <span style={{ color: "var(--tx-muted)" }}>{site}</span>}
                  </div>
                  <h3 style={{ fontSize: "clamp(26px, 3vw, 36px)", fontWeight: 800 }}>{p.title}</h3>
                  {(p.subtitle || p.description) && (
                    <p style={{ fontSize: 16, lineHeight: 1.6, color: "var(--tx-muted)" }} className="line-clamp-4">
                      {p.description || p.subtitle}
                    </p>
                  )}
                  {features.length > 0 && (
                    <>
                      <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--tx-accent)" }}>What we built</span>
                      <ul style={{ display: "grid", gap: 8, listStyle: "none", padding: 0, margin: 0 }}>
                        {features.map((f) => (
                          <li key={f} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 15, fontWeight: 700 }}>
                            <Check size={15} strokeWidth={3} color="var(--tx-accent)" /> {f}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                  {p.technologies?.length > 0 && (
                    <p style={{ fontSize: 13, fontWeight: 800, color: "var(--tx-accent)" }}>{p.technologies.slice(0, 5).join(" · ")}</p>
                  )}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: "auto", paddingTop: 8 }}>
                    {p.slug && (
                      <Link className="tx-btn tx-btn-ink" href={`/portfolio/${p.slug}`} style={{ minHeight: 46, fontSize: 15 }}>
                        Read case study
                      </Link>
                    )}
                    {p.link && (
                      <a className="tx-btn tx-btn-line" href={p.link} target="_blank" rel="noopener noreferrer" style={{ minHeight: 46, fontSize: 15 }}>
                        Visit live <ArrowUpRight size={16} />
                      </a>
                    )}
                    {p.videoUrl && (
                      <a className="tx-btn tx-btn-line" href={p.videoUrl} target="_blank" rel="noopener noreferrer" style={{ minHeight: 46, fontSize: 15 }}>
                        Watch demo <PlayCircle size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
