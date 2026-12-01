const certs = [
  {
    title: "Responsive Web Design",
    detail: "HTML5, CSS, Applied Visual Design, Accessibility, Flexbox, CSS Grid, and e-forms.",
    href: "https://www.freecodecamp.org/certification/fccd9e19c59/responsive-web-design",
    extra: { label: "Legacy Front End Certificate", href: "https://www.freecodecamp.org/certification/fccd9e19c59/legacy-front-end" },
  },
  {
    title: "JavaScript Algorithms & Data Structures",
    detail: "Data structures, algorithms, string manipulation, OOP and functional programming.",
    href: "https://www.freecodecamp.org/certification/fccd9e19c59/javascript-algorithms-and-data-structures",
  },
  {
    title: "Front End Development Libraries",
    detail: "Bootstrap, jQuery, Sass, React and Redux — building modern responsive component-based apps.",
    href: "https://www.freecodecamp.org/certification/fccd9e19c59/front-end-libraries",
  },
  {
    title: "Data Visualization with D3",
    detail: "Charts, graphs, hover elements, and dynamic data visualizations using D3.js.",
    href: "https://www.freecodecamp.org/certification/fccd9e19c59/data-visualization",
  },
  {
    title: "Back End Development & APIs",
    detail: "Node.js, npm, Express framework, RESTful APIs, MongoDB, and Mongoose.",
    href: "https://www.freecodecamp.org/certification/fccd9e19c59/apis-and-microservices",
  },
  {
    title: "Quality Assurance",
    detail: "Advanced Node.js, Passport authentication, OAuth, Pug templating, and testing with Chai.",
    href: "https://www.freecodecamp.org/certification/fccd9e19c59/quality-assurance-v7",
    extra: { label: "Legacy InfoSec & QA Certificate", href: "https://www.freecodecamp.org/certification/fccd9e19c59/information-security-and-quality-assurance" },
  },
  {
    title: "Full Stack M.E.R.N.",
    detail: "MongoDB · Express.js · React · Node.js — awarded on completion of all 6 certifications above. 1800 hours total.",
    href: "https://www.freecodecamp.org/certification/fccd9e19c59/full-stack",
    highlight: true,
  },
];

export default function CertGrid() {
  return (
    <section id="certifications" style={{ borderTop: "1px solid var(--border)" }}>
      <div className="section-wrapper">
        <span className="tag" style={{ marginBottom: "1rem", display: "inline-block" }}>freeCodeCamp · OpenJS · Linux Foundation</span>
        <h2 style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)", marginBottom: "0.5rem" }}>Certifications</h2>
        <p style={{ color: "var(--muted)", marginBottom: "3rem", fontSize: "0.95rem", maxWidth: "600px" }}>
          Full Stack M.E.R.N. certification — 1800 hours across 6 disciplines — plus an OpenJS Node.js certification from the Linux Foundation.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "1rem",
          }}
        >
          {certs.map(({ title, detail, href, extra, highlight }) => (
            <div
              key={title}
              style={{
                borderRadius: "10px",
                border: `1px solid ${highlight ? "var(--accent)" : "var(--border)"}`,
                background: highlight ? "color-mix(in srgb, var(--accent) 6%, var(--surface))" : "var(--surface)",
                padding: "1.25rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem",
              }}
            >
              <h3 style={{ fontSize: "0.95rem", fontWeight: 600, color: highlight ? "var(--accent)" : "var(--foreground)" }}>
                {title}
              </h3>
              <p style={{ fontSize: "0.85rem", color: "var(--muted)", lineHeight: 1.6, flex: 1 }}>{detail}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem", marginTop: "0.5rem" }}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: "0.8rem", color: "var(--accent)", fontFamily: "var(--font-geist-mono)" }}
                >
                  View Certificate →
                </a>
                {extra && (
                  <a
                    href={extra.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontSize: "0.8rem", color: "var(--muted)", fontFamily: "var(--font-geist-mono)" }}
                  >
                    {extra.label} →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
