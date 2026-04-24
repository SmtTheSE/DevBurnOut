"use client";

import Link from "next/link";
import { ArrowRight, Activity, Brain, FileText } from "lucide-react";

export default function Home() {
  return (
    <main style={{ background: "var(--bg)", minHeight: "100vh" }}>

      {/* ── Minimal top nav ── */}
      <header style={{
        position: "sticky", top: 0, zIndex: 50,
        borderBottom: "1px solid var(--border)",
        background: "rgba(12,12,14,0.85)",
        backdropFilter: "blur(12px)",
      }}>
        <div className="container-shell" style={{ 
          display: "flex", 
          alignItems: "center", 
          justifyContent: "center", 
          paddingTop: "0.875rem",
          paddingBottom: "0.875rem",
          gap: "1.5rem",
        }}>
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
          </Link>
        </div>
      </header>

      {/* ── Hero ── */}
      <section style={{ position: "relative", overflow: "hidden", padding: "6rem 0 5rem" }}>

        {/* Background glow orbs */}
        <div style={{
          position: "absolute", top: "-10%", left: "50%", transform: "translateX(-50%)",
          width: "700px", height: "400px",
          background: "radial-gradient(ellipse at center, rgba(255,107,53,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div className="animate-pulse-slow" style={{
          position: "absolute", top: "20%", right: "10%",
          width: "300px", height: "300px",
          background: "radial-gradient(ellipse at center, rgba(255,107,53,0.05) 0%, transparent 70%)",
          pointerEvents: "none", borderRadius: "50%",
        }} />

        <div className="container-shell" style={{ maxWidth: "900px", textAlign: "center", position: "relative" }}>

          {/* Badge removed as per requirements */}

          <h1 className="animate-fade-up-delay-1" style={{
            fontFamily: "'Space Grotesk', system-ui, sans-serif",
            fontWeight: 800,
            fontSize: "clamp(2.5rem, 7vw, 5rem)",
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            background: "linear-gradient(to right, #FF6B35, #FFFFFF)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            marginBottom: "1.5rem",
          }}>
            Developer Burn Out Analysis and Prediction mini project
          </h1>

          <p className="animate-fade-up-delay-2" style={{
            fontFamily: "'Space Grotesk', system-ui, sans-serif",
            fontSize: "1.0625rem",
            color: "var(--text-muted)",
            maxWidth: "560px",
            margin: "0 auto 2.5rem",
            lineHeight: 1.7,
          }}>
            
          </p>

          <div className="animate-fade-up-delay-3" style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link 
              href="/app/overview" 
              style={{
                fontFamily: "'Space Grotesk', system-ui, sans-serif",
                textDecoration: "none",
                color: "#FFFFFF",                 
                fontWeight: 600,
                fontSize: "1rem",
                padding: "0.25rem 0.5rem",
                background: "transparent",
                border: "none",
                cursor: "pointer",
                transition: "all 150ms ease"
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.textDecoration = "underline";
                (e.target as HTMLElement).style.textUnderlineOffset = "3px";
                (e.target as HTMLElement).style.textDecorationColor = "rgb(255, 107, 53)";  // Orange color
                (e.target as HTMLElement).style.textDecorationThickness = "2px";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.textDecoration = "none";
              }}
            >
              Explore Dashboard
            </Link>
            <Link 
              href="/app/predictor" 
              style={{
                fontFamily: "'Space Grotesk', system-ui, sans-serif",
                textDecoration: "none",
                color: "#FFFFFF",                 
                fontWeight: 600,
                fontSize: "1rem",
                padding: "0.25rem 0.5rem",
                background: "transparent",
                border: "none",
                cursor: "pointer",
                transition: "all 150ms ease"
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.textDecoration = "underline";
                (e.target as HTMLElement).style.textUnderlineOffset = "3px";
                (e.target as HTMLElement).style.textDecorationColor = "rgb(255, 107, 53)";  // Orange color
                (e.target as HTMLElement).style.textDecorationThickness = "2px";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.textDecoration = "none";
              }}
            >
              Try the Predictor
            </Link>
          </div>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <section style={{
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
        background: "var(--surface)",
        padding: "2rem 0",
      }}>
        <div className="container-shell">
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: "0",
            textAlign: "center",
          }}>
            {[
              { value: "7,000+", label: "Developer Records" },
              { value: "11", label: "Behavioral Features" },
              { value: "3", label: "Risk Classifications" },
              { value: "~2%", label: "Missing Data Rate" },
            ].map((stat, i) => (
              <div key={i} style={{
                padding: "1rem 1.5rem",
                borderRight: i < 3 ? "1px solid var(--border)" : "none",
              }}>
                <div className="mono animate-fade-up" style={{
                  fontSize: "1.75rem",
                  fontWeight: 600,
                  color: "var(--text)",
                  lineHeight: 1.1,
                  animationDelay: `${i * 0.1}s`,
                }}>
                  {stat.value}
                </div>
                <div style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.75rem",
                  color: "var(--text-muted)",
                  marginTop: "0.25rem",
                  letterSpacing: "0.02em",
                }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Feature grid ── */}
      <section style={{ padding: "5rem 0" }}>
        <div className="container-shell">

          <div style={{ marginBottom: "3rem", textAlign: "center" }}>
            <h2 style={{
              fontFamily: "var(--font-syne)",
              fontWeight: 700,
              fontSize: "clamp(1.5rem, 4vw, 2.25rem)",
              color: "var(--text)",
              marginBottom: "0.75rem",
            }}>
              Everything you need to act on burnout risk
            </h2>
            <p style={{ color: "var(--text-muted)", maxWidth: "480px", margin: "0 auto", fontSize: "0.9375rem" }}>
              From raw data to clear intervention — the full picture in one place.
            </p>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1rem",
          }}>
            {[
              {
                icon: <Activity size={20} style={{ color: "var(--accent)" }} />,
                title: "Predict Risk",
                desc: "Input developer metrics and get an instant burnout probability across three severity levels with confidence scores.",
                href: "/app/predictor",
                badge: "Interactive",
              },
              {
                icon: <Brain size={20} style={{ color: "var(--medium)" }} />,
                title: "Explain Drivers",
                desc: "Understand which factors — stress, hours, sleep — most influence risk with feature importance and correlation analysis.",
                href: "/app/explainability",
                badge: "Explainable AI",
              },
              {
                icon: <FileText size={20} style={{ color: "var(--low)" }} />,
                title: "Get Recommendations",
                desc: "Receive tiered, prioritized interventions calibrated to the predicted risk level — immediate, short-term, and long-term.",
                href: "/app/recommendations",
                badge: "Actionable",
              },
            ].map((feat, i) => (
              <Link key={i} href={feat.href} style={{ display: "block", textDecoration: "none" }}>
                <div className="card animate-fade-up" style={{
                  height: "100%",
                  animationDelay: `${0.2 + i * 0.1}s`,
                  transition: "border-color 200ms ease, transform 200ms ease",
                  cursor: "pointer",
                }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = "var(--surface-3)";
                    (e.currentTarget as HTMLDivElement).style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)";
                    (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
                    <div style={{
                      width: "40px", height: "40px",
                      background: "var(--surface)",
                      borderRadius: "10px",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      border: "1px solid var(--border)",
                    }}>
                      {feat.icon}
                    </div>
                    <span className="badge badge-accent" style={{ fontSize: "0.625rem" }}>{feat.badge}</span>
                  </div>
                  <h3 style={{
                    fontFamily: "var(--font-syne)",
                    fontWeight: 700,
                    fontSize: "1.0625rem",
                    color: "var(--text)",
                    marginBottom: "0.5rem",
                  }}>
                    {feat.title}
                  </h3>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.875rem", lineHeight: 1.6 }}>
                    {feat.desc}
                  </p>
                  <div style={{
                    marginTop: "1.25rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.35rem",
                    color: "var(--accent)",
                    fontFamily: "var(--font-body)",
                    fontWeight: 600,
                    fontSize: "0.8125rem",
                  }}>
                    Open <ArrowRight size={13} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Burnout levels legend ── */}
      <section style={{
        borderTop: "1px solid var(--border)",
        padding: "3.5rem 0",
        background: "var(--surface)",
      }}>
        <div className="container-shell" style={{ textAlign: "center" }}>
          <p style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.6875rem",
            fontWeight: 600,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--text-muted)",
            marginBottom: "1.5rem",
          }}>
            Risk Classification System
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
            {[
              { level: "Low", color: "var(--low)", soft: "var(--low-soft)", desc: "Sustainable pace, healthy indicators" },
              { level: "Medium", color: "var(--medium)", soft: "var(--medium-soft)", desc: "Early warning signals present" },
              { level: "High", color: "var(--high)", soft: "var(--high-soft)", desc: "Immediate intervention required" },
            ].map(({ level, color, soft, desc }) => (
              <div key={level} style={{
                background: soft,
                border: `1px solid ${color}30`,
                borderRadius: "var(--radius-lg)",
                padding: "1rem 1.5rem",
                minWidth: "200px",
              }}>
                <div className="badge" style={{
                  background: "transparent",
                  color,
                  border: "none",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  marginBottom: "0.35rem",
                  display: "block",
                  textAlign: "center",
                }}>
                  {level.toUpperCase()}
                </div>
                <p style={{ color: "var(--text-muted)", fontSize: "0.8125rem", lineHeight: 1.5 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Creator attribution ── */}
      <section style={{ padding: "4rem 0 5rem" }}>
        <div className="container-shell" style={{ maxWidth: "680px" }}>
          <div style={{
            background: "var(--surface-2)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-xl)",
            padding: "2rem 2.5rem",
          }}>
            <div style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.6875rem",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--accent)",
              marginBottom: "1rem",
            }}>
              About This Project
            </div>
            <blockquote style={{
              fontFamily: "var(--font-body)",
              fontSize: "1rem",
              color: "var(--text)",
              lineHeight: 1.75,
              fontWeight: 300,
              fontStyle: "normal",
              margin: 0,
            }}>
              &ldquo;Built to give engineering leaders real visibility into developer wellbeing.
              The platform combines behavioral indicators with performance metrics to surface
              burnout risk before it damages teams and productivity.&rdquo;
            </blockquote>
            <div style={{ marginTop: "1.5rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <div style={{
                width: "36px", height: "36px",
                background: "var(--accent-soft)",
                border: "1px solid rgba(255,107,53,0.2)",
                borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "var(--font-syne)",
                fontWeight: 700,
                fontSize: "0.875rem",
                color: "var(--accent)",
              }}>
                S
              </div>
              <div>
                <div style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: "0.875rem", color: "var(--text)" }}>
                  Sitt Min Thar
                </div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-muted)" }}>
                  Creator
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{
        borderTop: "1px solid var(--border)",
        padding: "1.5rem 0",
        background: "var(--surface)",
      }}>
        <div className="container-shell" style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.75rem",
        }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--text-muted)" }}>
            © {new Date().getFullYear()} DevBurnout
          </span>
          <nav style={{ display: "flex", gap: "1.5rem" }}>
            {[
              { label: "Dataset", href: "/about-dataset" },
              { label: "Methodology", href: "/methodology" },
              { label: "Dashboard", href: "/app/overview" },
            ].map(({ label, href }) => (
              <Link key={label} href={href} style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.8125rem",
                color: "var(--text-muted)",
                transition: "color 150ms ease",
              }}
                onMouseEnter={e => ((e.target as HTMLAnchorElement).style.color = "var(--text)")}
                onMouseLeave={e => ((e.target as HTMLAnchorElement).style.color = "var(--text-muted)")}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </footer>

    </main>
  );
}
