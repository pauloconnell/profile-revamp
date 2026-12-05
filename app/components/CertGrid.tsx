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
    <section id="certifications" className="border-t border-border">
      <div className="section-wrapper">
        <span className="tag mb-4 inline-block">freeCodeCamp · OpenJS · Linux Foundation</span>
        <h2 className="mb-2" style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)" }}>Certifications</h2>
        <p className="mb-12 max-w-[600px] text-[0.95rem] text-muted">
          Full Stack M.E.R.N. certification — 1800 hours across 6 disciplines — plus an OpenJS Node.js certification from the Linux Foundation.
        </p>

        <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }}>
          {certs.map(({ title, detail, href, extra, highlight }) => (
            <div
              key={title}
              className="flex flex-col gap-2 rounded-[10px] p-5"
              style={{
                border:     `1px solid ${highlight ? "var(--accent)" : "var(--border)"}`,
                background: highlight ? "color-mix(in srgb, var(--accent) 6%, var(--surface))" : "var(--surface)",
              }}
            >
              <h3 className={`text-[0.95rem] font-semibold ${highlight ? "text-accent" : "text-foreground"}`}>
                {title}
              </h3>
              <p className="flex-1 text-[0.85rem] leading-[1.6] text-muted">{detail}</p>
              <div className="mt-2 flex flex-col gap-1">
                <a href={href} target="_blank" rel="noopener noreferrer" className="font-mono text-[0.8rem] text-accent">
                  View Certificate →
                </a>
                {extra && (
                  <a href={extra.href} target="_blank" rel="noopener noreferrer" className="font-mono text-[0.8rem] text-muted">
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
