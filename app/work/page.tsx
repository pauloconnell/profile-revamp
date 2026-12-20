"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const tags = ["Vue 3", "Nuxt 3", "Pinia", "TypeScript", "Auth0", "Stripe", "Azure", "Exceptionless", "Testim", "Contentful"];

const screenshots = [
  {
    src: "/images/profile.png",
    title: "Dynamic Profile Pages",
    description: "Profile pages render expert bio, links, videos and availability from the database based on URL. SSR populates custom SEO meta tags server-side.",
  },
  {
    src: "/images/SEO.png",
    title: "Hybrid SSR & Dynamic SEO",
    description: "Refactored the SPA into a Nuxt 3 hybrid SSR app. Dynamic routes generate custom SEO meta tags with data pulled from both the database and Contentful CMS.",
  },
  {
    src: "/images/category.png",
    title: "CMS-Driven Category Pages",
    description: "Category pages render content from Contentful CMS based on the URL — fully server-side rendered for SEO and performance.",
  },
  {
    src: "/images/chatMessaging.png",
    title: "Authenticated Chat Messaging",
    description: "Custom in-house chat inbox. Only authenticated users with an active booking request can contact an expert. Manages requested and booked sessions per client.",
  },
  {
    src: "/images/booking.png",
    title: "Integrated Custom Booking Calendar",
    description: "In-house built booking interface with inline user sign-up. Users can research an expert, check availability, and book a session without leaving the page.",
  },
  {
    src: "/images/availability.png",
    title: "Availability Setting Interface",
    description: "Intuitive click-and-drag calendar for experts to set their weekly availability. Two-sided — syncs with the booking calendar in real time.",
  },
  {
    src: "/images/settings.png",
    title: "User Settings Pages",
    description: "Full settings suite: notifications, user profile, payment (credit card details via Stripe), transaction history, and Stripe payouts.",
  },
  {
    src: "/images/validation.png",
    title: "Form Validation",
    description: "Custom reactive validation using regex on live user input, combined with VeeValidate and the Yup library for schema-based validation on submit.",
  },
  {
    src: "/images/auth0SignUp.png",
    title: "Streamlined User Sign-Up",
    description: "Quick inline sign-up flow — users can browse, select an expert, and confirm availability before being prompted to register, reducing drop-off.",
  },
];

const otherProjects = [
  {
    title: "Hemlock Valley Trails",
    description: "Built for a non-profit trail association. Architected an AI pipeline so trained volunteers can prompt the AI to update site content — changes auto-deploy to the live site via GitHub Actions.",
    href: "https://hemlockvalleytrails.ca/",
    img: "/images/HemlockValley1.png",
    tags: ["Next.js", "React", "GitHub Actions", "Cloudflare", "AI"],
    externalLink: true,
  },
  {
    title: "MainTracker",
    description: "Built for multi-vehicle and fleet maintenance tracking across cars, trucks, motorcycles, and equipment. Offline-first app with searchable service histories and smart service reminders — keeping maintenance logs accessible anywhere and synced seamlessly via Vercel.",
    href: "https://maintracker.vercel.app/",
    img: "/images/maintracker1.png",
    tags: ["Next.js", "React", "MongoDB", "Auth0", "Vercel"],
    externalLink: true,
  },
  {
    title: "ChorePay",
    description: "Built to incentivize kids to earn their allowance through completing chores. Multi-child app with smart reminders, searchable activity history, and Auth0 authentication — giving kids clear visibility into how tasks translate into rewards.",
    href: "https://chorepay.vercel.app/",
    img: "/images/chorepay1.png",
    tags: ["Next.js", "React", "MongoDB", "Auth0", "Vercel"],
    externalLink: true,
  },
  {
    title: "Test Center",
    description: "Product knowledge app used across multiple retail store locations. Delivers item-specific information and organises similar models to increase sales conversions.",
    href: "https://pauloconnell.github.io/testCenter/",
    img: "/images/testCenter.png",
    tags: ["React", "JavaScript"],
  },
  {
    title: "M.R. Pro Construction",
    description: "Landing page for McLaren Rouse Pro Construction — a local construction company.",
    href: "https://mrproconstruction.glitch.me/",
    img: "/images/mrPro.png",
    tags: ["HTML", "CSS", "JavaScript"],
  },
];

function Lightbox({ src, title, onClose }: { src: string; title: string; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      style={{ animation: "fadeIn 0.2s ease" }}
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-xl border border-border shadow-2xl"
        style={{ animation: "scaleIn 0.2s ease" }}
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-[#fff] transition-colors hover:bg-black/90"
          aria-label="Close"
        >
          ✕
        </button>

        <div className="bg-surface px-4 py-2.5 text-[0.85rem] font-medium text-foreground">
          {title}
        </div>

        <div className="bg-surface-raised">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={title}
            className="w-full object-contain"
            style={{ maxHeight: "80vh" }}
          />
        </div>
      </div>

      <style>{`
        @keyframes fadeIn  { from { opacity: 0 } to { opacity: 1 } }
        @keyframes scaleIn { from { transform: scale(0.95); opacity: 0 } to { transform: scale(1); opacity: 1 } }
      `}</style>
    </div>
  );
}

export default function WorkPage() {
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);

  return (
    <>
      {/* Header */}
      <section className="section-wrapper !pb-8">
        <span className="tag mb-4 inline-block">Portfolio</span>
        <h1
          className="mb-4 font-extrabold tracking-[-0.03em]"
          style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
        >
          My Work
        </h1>
        <p className="max-w-[560px] text-[1rem] leading-[1.7] text-muted">
          Modern, responsive web applications built with today&apos;s top full-stack frameworks.
        </p>
      </section>

      {/* Featured: KnowItAlls */}
      <section className="border-t border-b border-border">
        <div className="section-wrapper">

          <div className="mb-3 flex items-center gap-3">
            <span className="tag">Featured Project</span>
            <span className="font-mono text-[0.8rem] text-muted">2021 – 2026</span>
          </div>
          <h2
            className="mb-3 font-extrabold tracking-[-0.03em]"
            style={{ fontSize: "clamp(1.4rem, 3vw, 2.2rem)" }}
          >
            K Innovations — knowitalls.com
          </h2>
          <p className="mb-4 max-w-[720px] text-[0.95rem] leading-[1.8] text-muted">
            As a Senior Software Developer I helped build a peer-to-peer e-commerce platform helping influencers monetize their audience and connecting experts with learners through live video sessions.
            Responsible for all aspects of architecture, performance, UI, UX, testing, SEO, CMS integration, Google Anaylitics, SSR refactor, and deployment across test enviroment and pushing to production.
            The startup has since wound down.
          </p>

          <div className="mb-12 flex flex-wrap gap-2">
            {tags.map(t => <span key={t} className="tag">{t}</span>)}
          </div>

          <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))" }}>
            {screenshots.map(({ src, title, description }) => (
              <div
                key={src}
                className="overflow-hidden rounded-[10px] border border-border bg-surface transition-[border-color] duration-200 hover:border-accent"
              >
                <div
                  className="group relative cursor-zoom-in overflow-hidden bg-surface-raised"
                  style={{ aspectRatio: "16/10" }}
                  onClick={() => setLightbox({ src, title })}
                >
                  <Image
                    src={src}
                    alt={title}
                    fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-200 group-hover:bg-black/20">
                    <span className="rounded-full bg-black/60 px-3 py-1 text-[0.75rem] text-[#fff] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      click to expand
                    </span>
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="mb-1 text-[0.9rem] font-semibold text-foreground">{title}</h3>
                  <p className="text-[0.82rem] leading-[1.65] text-muted">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other Projects */}
      <section className="section-wrapper">
        <h2
          className="mb-8 font-bold"
          style={{ fontSize: "clamp(1.2rem, 2.5vw, 1.6rem)" }}
        >
          Other Projects
        </h2>
        <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }}>
          {otherProjects.map(({ title, description, href, img, tags: ptags, externalLink }) => (
            <div
              key={title}
              className="overflow-hidden rounded-[10px] border border-border bg-surface transition-[border-color] duration-200 hover:border-accent"
            >
              <div
                className="group relative aspect-[16/9] bg-surface-raised overflow-hidden"
                style={{ cursor: externalLink ? "pointer" : "zoom-in" }}
                onClick={() => externalLink ? window.open(href, "_blank") : setLightbox({ src: img, title })}
              >
                <Image src={img} alt={title} fill className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]" sizes="(max-width: 768px) 100vw, 33vw" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-200 group-hover:bg-black/20">
                  <span className="rounded-full bg-black/60 px-3 py-1 text-[0.75rem] text-[#fff] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    {externalLink ? "visit site" : "click to expand"}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="mb-2 text-[1rem] font-semibold text-foreground">{title}</h3>
                <p className="mb-3 text-[0.85rem] leading-[1.6] text-muted">{description}</p>
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {ptags.map(t => <span key={t} className="tag text-[0.7rem]">{t}</span>)}
                </div>
                <a href={href} target="_blank" rel="noopener noreferrer" className="text-[0.82rem] font-medium text-accent">
                  View Project →
                </a>
              </div>
            </div>
          ))}

          <a
            href="https://github.com/pauloconnell"
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[160px] flex-col items-center justify-center gap-2 rounded-[10px] border border-dashed border-border p-5 no-underline transition-[border-color] duration-200 hover:border-accent"
          >
            <span className="text-[0.95rem] font-semibold text-foreground">More on GitHub</span>
            <span className="text-[0.82rem] text-muted">github.com/pauloconnell →</span>
          </a>
        </div>
      </section>

      {lightbox && <Lightbox src={lightbox.src} title={lightbox.title} onClose={() => setLightbox(null)} />}
    </>
  );
}
