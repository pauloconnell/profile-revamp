import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "My Work — Paul O'Connell",
  description: "Projects and web applications built by Paul O'Connell — Senior Full Stack Developer.",
};

const knowitallsFeatures = [
  { label: "Hybrid SSR",         detail: "Refactored SPA into Nuxt 3 hybrid SSR, delivering custom SEO meta tags on dynamic routes with data from both DB and CMS." },
  { label: "Auth0 Auth",         detail: "Full authentication flow with Auth0, bearer token handling on API requests, and inline user sign-up." },
  { label: "Custom Booking",     detail: "In-house built two-sided booking calendar with click-and-drag availability setting." },
  { label: "Chat Messaging",     detail: "Authenticated chat inbox — only users with an active booking request can contact an expert." },
  { label: "Stripe Payments",    detail: "Custom Stripe integration for session payments and payouts." },
  { label: "CMS-Driven Pages",   detail: "Category pages render content from Contentful CMS based on URL, fully SSR." },
  { label: "Form Validation",    detail: "Custom reactive regex validation on live input plus VeeValidate + Yup on submit." },
  { label: "Error Monitoring",   detail: "Exceptionless for 24/7 monitoring, Notivue for SSR-friendly toast notifications." },
  { label: "Automated Testing",  detail: "Nightly and CI/CD automated tests with Testim, unit tests with Jest." },
];

const tags = ["Vue 3", "Nuxt 3", "Pinia", "TypeScript", "Auth0", "Stripe", "Azure", "Exceptionless", "Testim", "Contentful"];

const otherProjects = [
  {
    title: "Test Center",
    description: "Product knowledge app used across multiple retail store locations. Delivers item-specific information and organises similar models to increase sales conversions.",
    href: "https://pauloconnell.github.io/testCenter/",
    tags: ["React", "JavaScript"],
  },
  {
    title: "M.R. Pro Construction",
    description: "Landing page for McLaren Rouse Pro Construction — a local construction company.",
    href: "https://mrproconstruction.glitch.me/",
    tags: ["HTML", "CSS", "JavaScript"],
  },
];

export default function WorkPage() {
  return (
    <>
      {/* ── Header ── */}
      <section className="section-wrapper" style={{ paddingBottom: "2rem" }}>
        <span className="tag" style={{ marginBottom: "1rem", display: "inline-block" }}>Portfolio</span>
        <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: "1rem" }}>
          My Work
        </h1>
        <p style={{ color: "var(--muted)", maxWidth: "560px", fontSize: "1rem", lineHeight: 1.7 }}>
          Modern, responsive web applications built with today&apos;s top full-stack frameworks.
        </p>
      </section>

      {/* ── Featured: KnowItAlls ── */}
      <section style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="section-wrapper">
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "2rem" }}>
            <span className="tag">Featured Project</span>
            <span style={{ fontSize: "0.8rem", color: "var(--muted)", fontFamily: "var(--font-geist-mono)" }}>2022 – present</span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "start" }} className="work-grid">
            {/* Left: info */}
            <div>
              <h2 style={{ fontSize: "clamp(1.4rem, 3vw, 2.2rem)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: "0.75rem" }}>
                www.knowitalls.com
              </h2>
              <p style={{ color: "var(--muted)", lineHeight: 1.8, marginBottom: "1.5rem", fontSize: "0.95rem" }}>
                Peer-to-peer e-commerce platform connecting experts with learners for live video sessions.
                Responsible for all aspects of the front end — from architecture and performance to UX and deployment.
              </p>

              {/* Tech tags */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "2rem" }}>
                {tags.map(t => <span key={t} className="tag">{t}</span>)}
              </div>

              <a
                href="https://www.knowitalls.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  padding: "0.6rem 1.25rem",
                  borderRadius: "8px",
                  background: "var(--accent)",
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                }}
              >
                Visit Site →
              </a>
            </div>

            {/* Right: screenshot */}
            <div style={{ borderRadius: "12px", overflow: "hidden", border: "1px solid var(--border)", aspectRatio: "16/10", position: "relative", background: "var(--surface)" }}>
              <Image
                src="https://res.cloudinary.com/pollie/image/upload/v1726776409/homepage_flzeh0.png"
                alt="KnowItAlls homepage"
                fill
                style={{ objectFit: "cover", objectPosition: "top" }}
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </div>
          </div>

          {/* Features grid */}
          <div style={{ marginTop: "3rem", paddingTop: "2.5rem", borderTop: "1px solid var(--border)" }}>
            <h3 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "1.5rem", color: "var(--muted)", fontFamily: "var(--font-geist-mono)", letterSpacing: "0.05em", textTransform: "uppercase" }}>
              Key Features
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "1rem" }}>
              {knowitallsFeatures.map(({ label, detail }) => (
                <div
                  key={label}
                  style={{
                    padding: "1rem",
                    borderRadius: "8px",
                    border: "1px solid var(--border)",
                    background: "var(--surface)",
                  }}
                >
                  <div style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--accent)", marginBottom: "0.4rem" }}>{label}</div>
                  <div style={{ fontSize: "0.82rem", color: "var(--muted)", lineHeight: 1.6 }}>{detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Other Projects ── */}
      <section className="section-wrapper">
        <h2 style={{ fontSize: "clamp(1.2rem, 2.5vw, 1.6rem)", fontWeight: 700, marginBottom: "2rem" }}>Other Projects</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1rem" }}>
          {otherProjects.map(({ title, description, href, tags: ptags }) => (
            <a
              key={title}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "block",
                padding: "1.25rem",
                borderRadius: "10px",
                border: "1px solid var(--border)",
                background: "var(--surface)",
                textDecoration: "none",
                transition: "border-color 0.2s ease",
              }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = "var(--accent)")}
              onMouseLeave={e => (e.currentTarget.style.borderColor = "var(--border)")}
            >
              <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "var(--foreground)", marginBottom: "0.5rem" }}>{title}</h3>
              <p style={{ fontSize: "0.85rem", color: "var(--muted)", lineHeight: 1.6, marginBottom: "1rem" }}>{description}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                {ptags.map(t => <span key={t} className="tag" style={{ fontSize: "0.7rem" }}>{t}</span>)}
              </div>
            </a>
          ))}

          {/* GitHub CTA card */}
          <a
            href="https://github.com/pauloconnell"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "1.25rem",
              borderRadius: "10px",
              border: "1px dashed var(--border)",
              background: "transparent",
              textDecoration: "none",
              gap: "0.5rem",
              transition: "border-color 0.2s ease",
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = "var(--accent)")}
            onMouseLeave={e => (e.currentTarget.style.borderColor = "var(--border)")}
          >
            <span style={{ fontSize: "0.95rem", fontWeight: 600, color: "var(--foreground)" }}>More on GitHub</span>
            <span style={{ fontSize: "0.82rem", color: "var(--muted)" }}>github.com/pauloconnell →</span>
          </a>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .work-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
