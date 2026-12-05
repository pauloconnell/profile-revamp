"use client";

import { useEffect, useState } from "react";
import { startTransition } from "react";

export default function Footer() {
  const [year, setYear] = useState<number>(2026);

  useEffect(() => {
    startTransition(() => {
      setYear(new Date().getFullYear());
    });
  }, []);

  return (
    <footer className="above-grid mt-auto border-t border-border">
      <div className="section-wrapper flex flex-wrap items-center justify-between gap-4 !py-8">
        <span className="text-[0.85rem] text-muted">
          © {year} Paul O&apos;Connell
        </span>

        <div className="flex gap-6">
          <a
            href="https://github.com/pauloconnell"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[0.85rem] text-muted transition-colors duration-200 hover:text-foreground"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/paul-o-connell-604"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[0.85rem] text-muted transition-colors duration-200 hover:text-foreground"
          >
            LinkedIn
          </a>
        </div>

        <span className="font-mono text-[0.8rem] text-muted">
          Built with Next.js · TypeScript · Tailwind
        </span>
      </div>
    </footer>
  );
}
