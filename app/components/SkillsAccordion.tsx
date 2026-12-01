"use client";

import Link from "next/link";
import { useState } from "react";

type SkillKey = keyof typeof feSkills | keyof typeof beSkills;

const feSkills = {
  "React, Redux & Next.js": "Expert in building dynamic, responsive, data-rich applications using React, Next.js, and Redux for state management as well as the Context API. Proficient with React hooks, custom hooks, and middleware implementations.",
  "Vue 3, Pinia & Nuxt 3": "Expert in building scalable applications with Vue 3 and Nuxt 3, leveraging Pinia for state management. Skilled in composables, dynamic routing, and SSR/CSR hybrids to deliver fast, SEO-friendly experiences.",
  "HTML & CSS": "Expert in semantic, accessible HTML and responsive layouts with Tailwind, Bootstrap, and Sass. Proficient in modular CSS architecture, responsive grid systems, and accessibility standards.",
  "JavaScript (ES6+)": "Expert in modern JavaScript with deep experience in functional programming, OOP, and modular architecture. Proficient in closures, async/await, and event-driven programming.",
  "TypeScript": "Implemented robust, type-safe applications with TypeScript in live production environments. Skilled at leveraging generics, interfaces, and advanced types to enforce defensive programming practices.",
  "Node.js & NPM": "Experienced building scalable front-end architectures with Node.js tooling for dependency management, versioning, and streamlined workflows including SPA and hybrid SSR/CSR solutions.",
  "TDD — Jest & Mocha": "Implemented TDD practices using Jest and Mocha to write and maintain comprehensive unit and integration tests across front-end and back-end codebases.",
  "Automated Testing — Playwright & Testim": "Developed and executed automated end-to-end tests with Playwright and Testim, ensuring thorough coverage and robust application performance.",
  ".NET / Razor Pages": "Experience building front-end for an e-commerce platform using Razor Pages, Razor Components, and C# within the .NET ecosystem.",
};

const beSkills = {
  "Node.js": "Built scalable network applications with Node.js, leveraging its event-driven model to efficiently handle high concurrency and deliver responsive server performance.",
  "MongoDB & Mongoose": "Implemented flexible data solutions with MongoDB and schema-based models with Mongoose to ensure efficient, maintainable data management.",
  "AWS Deployment": "Deployed applications on AWS using EC2 and S3, creating robust, scalable server environments with reliable cloud infrastructure.",
  "Express.js": "Built servers and RESTful APIs with Express.js, implementing secure routing and middleware to deliver efficient request processing.",
  "D3.js": "Created interactive data visualizations with D3.js, transforming complex datasets into insightful, dynamic representations.",
  "Auth0 & OAuth": "Configured Auth0 authentication flows in production, integrating bearer token handling to protect API requests and enforce security standards.",
  "Passport.js": "Implemented Passport.js with OAuth strategies for third-party logins including Facebook and GitHub, with secure token exchange and session management.",
  "Nuxt 3 Hybrid SSR": "Architected and refactored pages to run server-side with Nuxt 3 and Vue 3, implementing hybrid SSR/CSR architectures that enhanced performance, SEO, and maintainability.",
  "Jest, Mocha, Chai": "Ensured code reliability with unit and integration testing using Jest, Mocha, and Chai alongside automated CI/CD testing with Testim.",
};

function AccordionItem({ label, detail }: { label: string; detail: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid var(--border)" }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0.85rem 0",
          background: "none",
          border: "none",
          cursor: "pointer",
          color: "var(--foreground)",
          fontSize: "0.95rem",
          fontWeight: 500,
          textAlign: "left",
          gap: "1rem",
        }}
      >
        <span>{label}</span>
        <span
          style={{
            color: "var(--accent)",
            fontSize: "1.1rem",
            lineHeight: 1,
            transition: "transform 0.2s ease",
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
            flexShrink: 0,
          }}
        >
          +
        </span>
      </button>
      {open && (
        <p
          style={{
            padding: "0 0 1rem",
            color: "var(--muted)",
            fontSize: "0.9rem",
            lineHeight: 1.7,
          }}
        >
          {detail}
        </p>
      )}
    </div>
  );
}

export default function SkillsAccordion() {
  const [tab, setTab] = useState<"fe" | "be">("fe");
  const skills = tab === "fe" ? feSkills : beSkills;
  const summary = tab === "fe"
    ? "Expert in modern web development with React, Vue 3, Nuxt 3, HTML, CSS, and TypeScript, delivering dynamic and responsive user experiences."
    : "Seasoned backend developer proficient in Node.js, Express, MongoDB, AWS, and automated testing, delivering robust, scalable, and secure server-side solutions.";

  return (
    <section className="section-wrapper">
      <div style={{ maxWidth: "720px", margin: "0 auto" }}>

        <h2 style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)", marginBottom: "0.5rem" }}>Tech Stack</h2>
        <p style={{ color: "var(--muted)", marginBottom: "2rem", fontSize: "0.95rem" }}>
          {summary}{" "}
          <Link href="/about#certifications" style={{ color: "var(--accent)" }}>View certifications →</Link>
        </p>

        {/* Tab switcher */}
        <div
          style={{
            display: "inline-flex",
            borderRadius: "8px",
            border: "1px solid var(--border)",
            background: "var(--surface)",
            padding: "3px",
            marginBottom: "1.5rem",
          }}
        >
          {(["fe", "be"] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                padding: "0.4rem 1.2rem",
                borderRadius: "6px",
                border: "none",
                cursor: "pointer",
                fontSize: "0.875rem",
                fontWeight: 500,
                transition: "background 0.2s ease, color 0.2s ease",
                background: tab === t ? "var(--accent)" : "transparent",
                color: tab === t ? "#fff" : "var(--muted)",
              }}
            >
              {t === "fe" ? "Front End" : "Back End"}
            </button>
          ))}
        </div>

        {/* Accordion */}
        <div>
          {Object.entries(skills).map(([label, detail]) => (
            <AccordionItem key={label} label={label} detail={detail} />
          ))}
        </div>
      </div>
    </section>
  );
}
