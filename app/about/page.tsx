import type { Metadata } from "next";
import Image from "next/image";
import CertGrid from "../components/CertGrid";

export const metadata: Metadata = {
  title: "About — Paul O'Connell",
  description: "Senior Full Stack Developer. Proven track record building scalable apps with React, Next.js, Vue, Nuxt, Node.js and TypeScript.",
};

export default function AboutPage() {
  return (
    <>
      {/* ── Bio ── */}
      <section className="section-wrapper">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "4rem",
            alignItems: "center",
          }}
          className="about-grid"
        >
          {/* Text */}
          <div>
            <span className="tag" style={{ marginBottom: "1rem", display: "inline-block" }}>
              Senior Full Stack Developer
            </span>
            <h1
              style={{
                fontSize: "clamp(1.8rem, 4vw, 3rem)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                marginBottom: "1.5rem",
                lineHeight: 1.15,
              }}
            >
              Hi, I&apos;m Paul O&apos;Connell
            </h1>

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", color: "var(--muted)", fontSize: "1rem", lineHeight: 1.8 }}>
              <p>
                I&apos;m a Senior Full Stack Software Developer with a proven track record building and
                deploying scalable production applications with <strong style={{ color: "var(--foreground)" }}>React</strong>,{" "}
                <strong style={{ color: "var(--foreground)" }}>Next.js</strong>, and{" "}
                <strong style={{ color: "var(--foreground)" }}>Redux</strong> on the front end, and{" "}
                <strong style={{ color: "var(--foreground)" }}>Vue 3</strong>,{" "}
                <strong style={{ color: "var(--foreground)" }}>Nuxt 3</strong>, and{" "}
                <strong style={{ color: "var(--foreground)" }}>Pinia</strong> for hybrid SSR applications.
              </p>
              <p>
                I thrive on solving complex problems and crafting elegant, pixel-perfect interfaces for
                responsive, data-driven applications. I bring senior-level experience across the full stack —
                from UI design systems to cloud deployment on AWS and Azure.
              </p>
              <p>
                Currently focused on hybrid SSR architectures, performance optimization, and building
                maintainable, well-tested codebases that scale.
              </p>
            </div>
          </div>

          {/* Photo */}
          <div
            style={{
              borderRadius: "16px",
              overflow: "hidden",
              border: "1px solid var(--border)",
              aspectRatio: "4/3",
              position: "relative",
              background: "var(--surface)",
            }}
          >
            <Image
              src="https://res.cloudinary.com/pollie/image/upload/v1728088299/Capture_rsvvf2.png"
              alt="Paul O'Connell"
              fill
              style={{ objectFit: "cover", objectPosition: "top" }}
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
        </div>

        {/* Stats row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: "1rem",
            marginTop: "4rem",
            paddingTop: "3rem",
            borderTop: "1px solid var(--border)",
          }}
        >
          {[
            { value: "7+",    label: "Years Experience"       },
            { value: "MERN",  label: "Full Stack Certified"   },
            { value: "SSR",   label: "Hybrid Architecture"    },
            { value: "CI/CD", label: "DevOps & Automation"    },
          ].map(({ value, label }) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--accent)", letterSpacing: "-0.03em" }}>
                {value}
              </div>
              <div style={{ fontSize: "0.8rem", color: "var(--muted)", marginTop: "0.25rem", fontFamily: "var(--font-geist-mono)" }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CertGrid />

      <style>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
}
