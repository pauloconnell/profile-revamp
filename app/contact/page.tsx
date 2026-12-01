import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Paul O'Connell",
  description: "Get in touch with Paul O'Connell — Senior Full Stack Developer.",
};

const contacts = [
  {
    label: "LinkedIn",
    handle: "paul-o-connell-604",
    href: "https://www.linkedin.com/in/paul-o-connell-604",
    description: "Connect with me professionally",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    label: "GitHub",
    handle: "pauloconnell",
    href: "https://github.com/pauloconnell",
    description: "Browse my repositories",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
      </svg>
    ),
  },
  {
    label: "Email",
    handle: "p_ollie@hotmail.com",
    href: "mailto:p_ollie@hotmail.com?Subject=Contact%20from%20Profile&body=Hello%20Paul,%0D%0A%0D%0AI%20am%20reaching%20out%20regarding...",
    description: "Send me a message directly",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    ),
  },
];

export default function ContactPage() {
  return (
    <section className="section-wrapper">
      <div style={{ maxWidth: "640px", margin: "0 auto", textAlign: "center" }}>

        <span className="tag" style={{ marginBottom: "1.5rem", display: "inline-block" }}>
          Open to opportunities
        </span>

        <h1
          style={{
            fontSize: "clamp(1.8rem, 4vw, 3rem)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            marginBottom: "1rem",
          }}
        >
          Get in Touch
        </h1>

        <p style={{ color: "var(--muted)", fontSize: "1rem", lineHeight: 1.8, marginBottom: "3rem" }}>
          I&apos;m currently open to new senior full-stack roles. Whether you have a position in mind,
          want to collaborate, or just want to connect — feel free to reach out.
        </p>

        {/* Contact cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {contacts.map(({ label, handle, href, description, icon }) => (
            <a
              key={label}
              href={href}
              target={label !== "Email" ? "_blank" : undefined}
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1.25rem",
                padding: "1.25rem 1.5rem",
                borderRadius: "12px",
                border: "1px solid var(--border)",
                background: "var(--surface)",
                textDecoration: "none",
                transition: "border-color 0.2s ease, background 0.2s ease",
                textAlign: "left",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
                (e.currentTarget as HTMLElement).style.background = "color-mix(in srgb, var(--accent) 5%, var(--surface))";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                (e.currentTarget as HTMLElement).style.background = "var(--surface)";
              }}
            >
              {/* Icon */}
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "10px",
                  border: "1px solid var(--border)",
                  background: "var(--surface-raised)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--accent)",
                  flexShrink: 0,
                }}
              >
                {icon}
              </div>

              {/* Text */}
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: "0.95rem", color: "var(--foreground)", marginBottom: "0.2rem" }}>
                  {label}
                </div>
                <div style={{ fontSize: "0.82rem", color: "var(--muted)" }}>{description}</div>
              </div>

              {/* Handle */}
              <div style={{ fontSize: "0.8rem", color: "var(--accent)", fontFamily: "var(--font-geist-mono)", flexShrink: 0 }}>
                {handle}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
