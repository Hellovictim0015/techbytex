"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X, Phone, MessageCircle } from "lucide-react";
import XMark from "../components/redesign/XMark";
import { BUSINESS_FACTS as F } from "../data/business";

const NAV = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Work", path: "/portfolio" },
  { name: "About", path: "/about" },
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/contact" },
];

const isActive = (pathname, path) =>
  path === "/" ? pathname === "/" : pathname?.startsWith(path);

// Sticky white header from the White & Red redesign, with a scroll progress
// bar and a slide-over menu on small screens.
const Navbar = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  // Admin and team-member pages have their own layout.
  if (pathname?.startsWith("/admin") || pathname?.startsWith("/team/"))
    return null;

  return (
    <>
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "rgba(255,255,255,.88)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          borderBottom: "1px solid var(--tx-line)",
        }}
      >
        <div
          className="tx-wrap"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
            height: 74,
          }}
        >
          <Link
            href="/"
            aria-label="TechByteX home"
            className="tx-display"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              fontWeight: 800,
              fontSize: 24,
              letterSpacing: "-0.035em",
              color: "var(--tx-ink)",
            }}
          >
            TechByte
            <XMark size={22} />
          </Link>

          <nav
            aria-label="Main"
            className="hidden lg:flex"
            style={{
              alignItems: "center",
              gap: 34,
              fontSize: 15,
              fontWeight: 700,
              color: "var(--tx-muted)",
            }}
          >
            {NAV.map(({ name, path }) => {
              const active = isActive(pathname, path);
              return (
                <Link
                  key={path}
                  href={path}
                  className="tx-navlink"
                  aria-current={active ? "page" : undefined}
                  style={{ color: active ? "var(--tx-ink)" : undefined }}
                >
                  {name}
                  {active && (
                    <span
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        left: "50%",
                        bottom: -10,
                        width: 6,
                        height: 6,
                        marginLeft: -3,
                        borderRadius: "50%",
                        background: "var(--tx-accent)",
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Link
              href="/contact"
              className="tx-btn tx-btn-red hidden sm:inline-flex"
              style={{
                minHeight: 46,
                padding: "0 22px",
                fontSize: 15,
                boxShadow: "none",
              }}
            >
              Get a free quote <ArrowRight size={16} />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="grid place-items-center lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                border: "1px solid var(--tx-line)",
                color: "var(--tx-ink)",
              }}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        <div
          className="tx-progress"
          aria-hidden="true"
          style={{
            height: 3,
            background: "var(--tx-accent)",
            transform: "scaleX(0)",
          }}
        />
      </header>

      {/* Mobile slide-over — outside <header>, whose backdrop blur would trap position: fixed */}
      <div
        className={`lg:hidden fixed inset-0 z-[60] ${open ? "visible" : "invisible"}`}
        style={{ top: 0 }}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
          style={{ background: "rgba(20,20,20,.35)" }}
        />
        <div
          className={`absolute right-0 top-0 h-full w-[85%] max-w-sm transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
          style={{
            background: "#fff",
            display: "flex",
            flexDirection: "column",
            boxShadow: "-20px 0 60px -30px rgba(0,0,0,.4)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              height: 74,
              padding: "0 20px",
              borderBottom: "1px solid var(--tx-line)",
            }}
          >
            <span
              className="tx-display"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                fontWeight: 800,
                fontSize: 22,
              }}
            >
              TechByte <XMark size={18} />
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              style={{
                width: 44,
                height: 44,
                display: "grid",
                placeItems: "center",
              }}
            >
              <X size={22} />
            </button>
          </div>
          <nav
            aria-label="Mobile"
            style={{
              display: "flex",
              flexDirection: "column",
              padding: "12px 20px",
              gap: 4,
            }}
          >
            {NAV.map(({ name, path }) => {
              const active = isActive(pathname, path);
              return (
                <Link
                  key={path}
                  href={path}
                  aria-current={active ? "page" : undefined}
                  className="tx-display"
                  style={{
                    padding: "14px 4px",
                    fontSize: 24,
                    fontWeight: 800,
                    borderBottom: "1px solid var(--tx-line)",
                    color: active ? "var(--tx-accent)" : "var(--tx-ink)",
                  }}
                >
                  {name}
                </Link>
              );
            })}
          </nav>
          <div
            style={{ marginTop: "auto", padding: 20, display: "grid", gap: 10 }}
          >
            <Link href="/contact" className="tx-btn tx-btn-red">
              Get a free quote <ArrowRight size={18} />
            </Link>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 10,
              }}
            >
              <a
                href={F.phoneHref}
                className="tx-btn tx-btn-line"
                style={{ fontSize: 15, padding: "0 12px" }}
              >
                <Phone size={16} /> Call
              </a>
              <a
                href={F.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="tx-btn tx-btn-line"
                style={{ fontSize: 15, padding: "0 12px" }}
              >
                <MessageCircle size={16} /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
