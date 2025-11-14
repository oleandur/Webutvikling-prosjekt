// components/ui/Spinner.tsx
import React from "react";

type Props = {
  label?: string;          // Skjermleser-tekst (default "Laster…")
  size?: number;           // px, default 20
  stroke?: number;         // strokeWidth, default 2
  className?: string;      // ekstra klasser
  inline?: boolean;        // om den skal følge teksten
};

export default function Spinner({
  label = "Laster…",
  size = 20,
  stroke = 2,
  className,
  inline,
}: Props) {
  const boxStyle: React.CSSProperties = inline
    ? { display: "inline-flex", verticalAlign: "middle" }
    : { display: "inline-flex" };

  return (
    <span
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={className}
      style={boxStyle}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        aria-hidden="true"
        style={{
          transformOrigin: "center",
          animation: "spin 0.9s linear infinite",
        }}
      >
        <circle
          cx="12"
          cy="12"
          r={10 - stroke / 2}
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.25"
          strokeWidth={stroke}
        />
        <path
          d="M22 12a10 10 0 0 1-10 10"
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
        />
      </svg>
      <span className="sr-only">{label}</span>
      {/* Animasjons-keyframes inline – kan flyttes til CSS */}
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          svg { animation: none !important; }
        }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </span>
  );
}

/** Praktisk wrapper for hele innholdsområder */
export function LoadingState({
  label = "Laster…",
  children,
}: { label?: string; children?: React.ReactNode }) {
  return (
    <span
      role="status"
      aria-live="polite"
      style={{ display: "grid", placeItems: "center", minHeight: "6rem", gap: ".5rem" }}
    >
      <Spinner size={24} />
      <span style={{ color: "var(--muted, #555)" }}>{label}</span>
      {children}
    </span>
  );
}
