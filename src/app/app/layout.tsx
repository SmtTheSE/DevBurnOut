"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { name: "Overview",        path: "overview" },
  { name: "EDA",             path: "eda" },
  { name: "Modeling",        path: "modeling" },
  { name: "Explainability",  path: "explainability" },
  { name: "Predictor",       path: "predictor" },
  { name: "Recommendations", path: "recommendations" },
  { name: "Report",          path: "report" },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "var(--bg)" }}>

      {/* ── Header ── */}
      <header style={{
        position: "sticky", top: 0, zIndex: 50,
        borderBottom: "1px solid var(--border)",
        background: "rgba(12,12,14,0.9)",
        backdropFilter: "blur(12px)",
      }}>
        <div className="container-shell" style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingTop: "0.875rem",
          paddingBottom: "0.875rem",
          gap: "1.5rem",
        }}>

          {/* Logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.5rem", textDecoration: "none", flexShrink: 0 }}>
            <span style={{
              fontFamily: "var(--font-syne)",
              fontWeight: 800,
              fontSize: "0.9375rem",
              letterSpacing: "0.06em",
              color: "var(--text)",
            }}>
              DEVBURNOUT
            </span>
            {/* Removed PRO badge */}
          </Link>

          {/* Desktop nav */}
          <nav style={{ display: "flex", gap: "1.5rem", alignItems: "center", overflowX: "auto" }}
            className="hidden-mobile">
            {links.map((link) => {
              const active = pathname === `/app/${link.path}`;
              return (
                <Link
                  key={link.path}
                  href={`/app/${link.path}`}
                  className={`nav-link${active ? " nav-link-active" : ""}`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              display: "none",
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "8px",
              padding: "0.375rem",
              color: "var(--text-muted)",
              cursor: "pointer",
              flexShrink: 0,
            }}
            className="show-mobile"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div style={{
            borderTop: "1px solid var(--border)",
            background: "var(--surface)",
            padding: "0.75rem 1.5rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.125rem",
          }}>
            {links.map((link) => {
              const active = pathname === `/app/${link.path}`;
              return (
                <Link
                  key={link.path}
                  href={`/app/${link.path}`}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 500,
                    fontSize: "0.875rem",
                    padding: "0.625rem 0.75rem",
                    borderRadius: "8px",
                    color: active ? "var(--text)" : "var(--text-muted)",
                    background: active ? "var(--surface-2)" : "transparent",
                    borderLeft: active ? "2px solid var(--accent)" : "2px solid transparent",
                    transition: "all 150ms ease",
                    textDecoration: "none",
                    display: "block",
                  }}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
        )}
      </header>

      {/* ── Main ── */}
      <main style={{ flexGrow: 1, padding: "2.5rem 0" }}>
        <div className="container-shell">
          {children}
        </div>
      </main>

      {/* ── Footer ── */}
      <footer style={{
        borderTop: "1px solid var(--border)",
        padding: "1.25rem 0",
        background: "var(--surface)",
      }}>
        <div className="container-shell" style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.5rem",
        }}>
          <span style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.7rem",
            color: "var(--text-muted)",
            letterSpacing: "0.02em",
          }}>
            © {new Date().getFullYear()} DevBurnout — by Sitt Min Thar
          </span>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            {[
              { label: "Methodology", href: "/methodology" },
              { label: "Dataset", href: "/about-dataset" },
              { label: "Home", href: "/" },
            ].map(({ label, href }) => (
              <Link key={label} href={href} style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.75rem",
                color: "var(--text-muted)",
                transition: "color 150ms ease",
                textDecoration: "none",
              }}
                onMouseEnter={e => ((e.target as HTMLAnchorElement).style.color = "var(--text)")}
                onMouseLeave={e => ((e.target as HTMLAnchorElement).style.color = "var(--text-muted)")}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </footer>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile   { display: flex !important; }
        }
        @media (min-width: 769px) {
          .hidden-mobile { display: flex !important; }
          .show-mobile   { display: none !important; }
        }
      `}</style>
    </div>
  );
}
