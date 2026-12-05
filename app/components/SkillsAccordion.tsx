"use client";

import Link from "next/link";
import { useState } from "react";

const feSkills = {
  "React, Redux & Next.js": "React, Next.js & Modern Architecture - Specializing in full-stack React and Next.js App Router applications using Server Components, Server Actions, SSR, SSG, and Suspense streaming. Experienced with modern caching and revalidation strategies, Redux, Context API, custom hooks, and edge middleware.",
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
  "Deployment & Hosting": "Deployed production applications across AWS (EC2, S3), Azure, Vercel, and GitHub Pages. Experienced with CI/CD pipelines, environment configuration, and optimising builds for performance and reliability.",
  "Node.js": "Built scalable network applications with Node.js, leveraging its event-driven model to efficiently handle high concurrency and deliver responsive server performance.",
  "MongoDB & Mongoose": "Implemented flexible data solutions with MongoDB and schema-based models with Mongoose to ensure efficient, maintainable data management.",
  "AWS — MongoDB & EC2": "Deployed and managed MongoDB databases on AWS using EC2 and S3, configuring secure cloud environments for production data storage and scalable backend infrastructure.",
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
    <div className="border-b border-border">
      <button
        onClick={() => setOpen(o => !o)}
        className="flex w-full cursor-pointer items-center justify-between gap-4 bg-transparent py-[0.85rem] text-left text-[0.95rem] font-medium text-foreground"
      >
        <span>{label}</span>
        <span
          className="shrink-0 text-[1.1rem] leading-none text-accent transition-transform duration-200"
          style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}
        >
          +
        </span>
      </button>
      {open && (
        <p className="pb-4 text-[0.9rem] leading-[1.7] text-muted">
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
      <div className="mx-auto max-w-[720px]">

        <h2 className="mb-2" style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)" }}>Tech Stack</h2>
        <p className="mb-8 text-[0.95rem] text-muted">
          {summary}{" "}
          <Link href="/about#certifications" className="text-accent">View certifications →</Link>
        </p>

        {/* Tab switcher */}
        <div className="mb-6 inline-flex rounded-lg border border-border bg-surface p-[3px]">
          {(["fe", "be"] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="cursor-pointer rounded-md border-none px-5 py-[0.4rem] text-[0.875rem] font-medium transition-[background,color] duration-200"
              style={{
                background: tab === t ? "var(--accent)" : "transparent",
                color:      tab === t ? "#fff" : "var(--muted)",
              }}
            >
              {t === "fe" ? "Front End" : "Back End"}
            </button>
          ))}
        </div>

        <div>
          {Object.entries(skills).map(([label, detail]) => (
            <AccordionItem key={label} label={label} detail={detail} />
          ))}
        </div>
      </div>
    </section>
  );
}
