"use client";

import { useState } from "react";

const experiences = [
  { label: "Software Development", detail: "Proficient in developing responsive, pixel-perfect, user-friendly websites and web applications using HTML, CSS, JavaScript, Vue 3 w/ Nuxt, React w/ Next, as well as server-side development with Node.js and Express.js." },
  { label: "Version Control & Git Branching", detail: "Proficient in feature branching, hotfixes, release branches, managing pull requests, conducting code reviews, and deploying changes in production environments using Git, GitHub, and Azure." },
  { label: "Azure DevOps", detail: "Extensive experience with Azure DevOps for sprint planning, facilitating daily standups, and leveraging Azure Kanban boards to track and manage workflow efficiently." },
  { label: "API Integration", detail: "Delivering data-rich content with reactive data, collaborating effectively with backend teams, and utilizing Postman and Swagger to develop and test robust API connections." },
  { label: "Design Collaboration", detail: "Developing pixel-perfect code from wireframes and collaborating closely with design teams using Sketch and Figma to ensure a seamless, visually appealing user experience." },
  { label: "SEO, GTM & Google Analytics", detail: "Setting up Google Tag Manager and interfacing with Google Analytics, implementing dynamic SEO tags, and monitoring traffic and A/B testing results." },
  { label: "Performance Optimization", detail: "Optimizing website performance using code splitting, image optimization, caching, CDN, lazy hydration, dynamic imports, build tools, and hybrid SSR." },
  { label: "Hybrid SSR", detail: "Lightning fast — Next.js Full-Stack Hybrid RSC— Interweaves zero-bundle Server Components and Server Functions with interactive client islands for instant server loads, streaming UI, and persistent SPA state.  NUXT: select public pages initially render on the server, then the rest of the app seamlessly loads, shares state, and runs as a normal SPA. The best of both worlds." },
  { label: "CMS Integration", detail: "Implemented and improved an in-house CMS, and ultimately personally integrated Contentful headless CMS into our codebase, trained marketing team and stakeholders how to use it, enabling them to make content changes independently without development team involvement." },
  { label: "Testing & Monitoring", detail: "Utilizing TDD with Jest unit tests, implementing automated nightly and CI/CD testing using Testim, and integrating Exceptionless for comprehensive monitoring and alerting." },
  { label: "Marketing Collaboration", detail: "Assisting the Marketing team with A/B testing by personally setting up GTM, Google Analytics and using it to optimize campaign performance and enhance user engagement." },
  { label: "Agile / Scrum", detail: "Championing the Kanban board and backlog, contributing to daily standups, weekly meetings with development, design, management, C-suite, and clients with insightful feedback and solutions." },
];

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

export default function ExperienceAccordion() {
  return (
    <section className="border-t border-border bg-surface">
      <div className="section-wrapper mx-auto max-w-[720px]">
        <h2 className="mb-2" style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)" }}>Experience</h2>
        <p className="mb-8 text-[0.95rem] text-muted">
          Senior-level experience across the full stack, from pixel-perfect UI to cloud deployment.
        </p>
        {experiences.map(({ label, detail }) => (
          <AccordionItem key={label} label={label} detail={detail} />
        ))}
      </div>
    </section>
  );
}
