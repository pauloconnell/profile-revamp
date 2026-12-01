export default function QuoteBlock() {
  return (
    <section className="section-wrapper" style={{ maxWidth: "760px" }}>
      <figure
        style={{
          borderLeft: "3px solid var(--accent)",
          paddingLeft: "1.5rem",
          margin: 0,
        }}
      >
        <blockquote
          style={{
            fontSize: "1.05rem",
            lineHeight: 1.8,
            color: "var(--foreground)",
            fontStyle: "italic",
            marginBottom: "1rem",
          }}
        >
          &ldquo;His ability to troubleshoot and problem solve were very valuable across my team.
          Paul proved himself a strong team player with a strong work ethic. I confidently recommend
          Paul for future roles where he has the opportunity and expectation of improving whatever
          he focuses on.&rdquo;
        </blockquote>
        <figcaption style={{ fontSize: "0.875rem", color: "var(--muted)" }}>
          — John, Senior Manager
        </figcaption>
      </figure>
    </section>
  );
}
