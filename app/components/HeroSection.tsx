"use client";
"use client";

import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      style={{
        minHeight: "92vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "4rem 1.5rem 6rem",
        position: "relative",
      }}
    >
      {/* Eyebrow tag */}
      <span className="tag" style={{ marginBottom: "1.5rem" }}>
        Available for new opportunities
      </span>

      {/* Name */}
      <h1
        style={{
          fontSize: "clamp(2.4rem, 6vw, 4.5rem)",
          fontWeight: 800,
          letterSpacing: "-0.04em",
          lineHeight: 1.1,
          marginBottom: "1rem",
          color: "var(--foreground)",
        }}
      >
        Paul O&apos;Connell
      </h1>

      {/* Title */}
      <h2
        style={{
          fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)",
          fontWeight: 500,
          color: "var(--accent)",
          letterSpacing: "-0.02em",
          marginBottom: "1.5rem",
        }}
      >
        Senior Full Stack Software Developer
      </h2>

      {/* Tagline */}
      <p
        style={{
          maxWidth: "600px",
          color: "var(--muted)",
          fontSize: "1.05rem",
          lineHeight: 1.7,
          marginBottom: "2.5rem",
        }}
      >
        Building scalable, tested systems with React, Next.js, Vue&nbsp;&amp;&nbsp;Nuxt.
        Node.js, TypeScript, and cloud infrastructure.
      </p>

      {/* CTAs */}
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
        <Link
          href="/work"
          style={{
            padding: "0.65rem 1.5rem",
            borderRadius: "8px",
            background: "var(--accent)",
            color: "#fff",
            fontWeight: 600,
            fontSize: "0.95rem",
            transition: "background 0.2s ease, transform 0.2s ease",
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "var(--accent-hover)"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "var(--accent)"; }}
        >
          View My Work
        </Link>
        <Link
          href="/contact"
          style={{
            padding: "0.65rem 1.5rem",
            borderRadius: "8px",
            border: "1px solid var(--border)",
            background: "var(--surface-raised)",
            color: "var(--foreground)",
            fontWeight: 500,
            fontSize: "0.95rem",
            transition: "border-color 0.2s ease, background 0.2s ease",
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--muted)"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; }}
        >
          Contact Me
        </Link>
      </div>

      {/* Scroll arrow */}
      <div
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          animation: "bounce 2s ease-in-out infinite",
          color: "var(--muted)",
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="5" x2="12" y2="19" />
          <polyline points="19 12 12 19 5 12" />
        </svg>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50%       { transform: translateX(-50%) translateY(8px); }
        }
      `}</style>
    </section>
  );
}
