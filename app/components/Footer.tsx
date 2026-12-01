"use client";

export default function Footer() {

  const year = new Date().getFullYear();

  return (
    <footer
      className="above-grid mt-auto"
      style={{ borderTop: "1px solid var(--border)" }}
    >
      <div
        className="section-wrapper"
        style={{ paddingBlock: "2rem", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}
      >
        <span style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
          © {year} Paul O&apos;Connell
        </span>

        <div style={{ display: "flex", gap: "1.5rem" }}>
          <a
            href="https://github.com/pauloconnell"
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: "0.85rem", color: "var(--muted)", transition: "color 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--foreground)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/paul-o-connell-604"
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: "0.85rem", color: "var(--muted)", transition: "color 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--foreground)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}
          >
            LinkedIn
          </a>
        </div>

        <span style={{ fontSize: "0.8rem", color: "var(--muted)", fontFamily: "var(--font-geist-mono)" }}>
          Built with Next.js · TypeScript · Tailwind
        </span>
      </div>
    </footer>
  );
}
