import { ReactNode, CSSProperties } from "react";

type CardVariant = "default" | "accent" | "stat";

interface CardProps {
  title?: string;
  children: ReactNode;
  variant?: CardVariant;
  className?: string;
  style?: CSSProperties;
}

export function Card({ title, children, variant = "default", className = "", style }: CardProps) {
  const cls = variant === "accent" ? "card-accent" : variant === "stat" ? "card-stat" : "card";

  return (
    <section className={`${cls} ${className}`} style={style}>
      {title && (
        <h3 style={{
          fontFamily: "var(--font-syne)",
          fontWeight: 700,
          fontSize: "0.9375rem",
          color: "var(--text)",
          marginBottom: "1.25rem",
          letterSpacing: "-0.01em",
        }}>
          {title}
        </h3>
      )}
      {children}
    </section>
  );
}
