"use client";

import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative flex min-h-[92vh] flex-col items-center justify-center px-6 pb-24 pt-16 text-center">

      <span className="tag mb-6">Available for new opportunities</span>

      <h1
        className="mb-4 font-extrabold leading-[1.1] tracking-[-0.04em] text-foreground"
        style={{ fontSize: "clamp(2.4rem, 6vw, 4.5rem)" }}
      >
        Paul O&apos;Connell
      </h1>

      <h2
        className="mb-6 font-medium tracking-[-0.02em] text-accent"
        style={{ fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)" }}
      >
        Senior Full Stack Software Developer
      </h2>

      <p className="mb-10 max-w-[600px] text-[1.05rem] leading-[1.7] text-muted">
        Building scalable, tested systems with React, Next.js, Vue&nbsp;&amp;&nbsp;Nuxt.
        Node.js, TypeScript, and cloud infrastructure.
      </p>

      <div className="flex flex-wrap justify-center gap-4">
        <Link
          href="/work"
          className="rounded-lg bg-accent px-6 py-2.5 text-[0.95rem] font-semibold text-[#fff] transition-colors duration-200 hover:bg-accent-hover"
        >
          View My Work
        </Link>
        <Link
          href="/contact"
          className="rounded-lg border border-border bg-surface-raised px-6 py-2.5 text-[0.95rem] font-medium text-foreground transition-colors duration-200 hover:border-muted"
        >
          Contact Me
        </Link>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-muted">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="5" x2="12" y2="19" />
          <polyline points="19 12 12 19 5 12" />
        </svg>
      </div>
    </section>
  );
}
