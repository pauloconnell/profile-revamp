import type { Metadata } from "next";
import Image from "next/image";
import CertGrid from "../components/CertGrid";

export const metadata: Metadata = {
  title: "About — Paul O'Connell",
  description: "Senior Full Stack Developer. Proven track record building scalable apps with React, Next.js, Vue, Nuxt, Node.js and TypeScript.",
};

const stats = [
  { value: "7+",    label: "Years Experience"    },
  { value: "MERN",  label: "Full Stack Certified" },
  { value: "SSR",   label: "Hybrid Architecture"  },
  { value: "CI/CD", label: "DevOps & Automation"  },
];

export default function AboutPage() {
  return (
    <>
      <section className="section-wrapper">
        {/* Bio grid */}
        <div className="grid grid-cols-1 items-center gap-16 md:grid-cols-2">

          {/* Text */}
          <div>
            <span className="tag mb-4 inline-block">Senior Full Stack Developer</span>
            <h1
              className="mb-6 font-extrabold leading-[1.15] tracking-[-0.03em]"
              style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
            >
              Hi, I&apos;m Paul O&apos;Connell
            </h1>

            <div className="flex flex-col gap-4 text-[1rem] leading-[1.8] text-muted">
              <p>
                I&apos;m a Senior Full Stack Software Developer with a proven track record building and
                deploying scalable production applications with <strong className="text-foreground">React</strong>,{" "}
                <strong className="text-foreground">Next.js</strong>, and{" "}
                <strong className="text-foreground">Redux</strong> on the front end, and{" "}
                <strong className="text-foreground">Vue 3</strong>,{" "}
                <strong className="text-foreground">Nuxt 3</strong>, and{" "}
                <strong className="text-foreground">Pinia</strong> for hybrid SSR applications.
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
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-surface">
            <Image
              src="https://res.cloudinary.com/pollie/image/upload/v1728088299/Capture_rsvvf2.png"
              alt="Paul O'Connell"
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-2 gap-4 border-t border-border pt-12 sm:grid-cols-4">
          {stats.map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="text-[1.75rem] font-extrabold tracking-[-0.03em] text-accent">{value}</div>
              <div className="mt-1 font-mono text-[0.8rem] text-muted">{label}</div>
            </div>
          ))}
        </div>
      </section>

      <CertGrid />
    </>
  );
}
