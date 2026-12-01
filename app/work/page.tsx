"use client";

import Image from "next/image";
import { useState } from "react";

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

export default function WorkPage() {
  const [activeCard, setActiveCard] = useState<string | null>(null);

  const handleCardClick = (src: string) => {
    setActiveCard(prev => prev === src ? null : src);
  };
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

          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
            <span className="tag">Featured Project</span>
            <span style={{ fontSize: "0.8rem", color: "var(--muted)", fontFamily: "var(--font-geist-mono)" }}>2022 – 2024</span>
          </div>
          <h2 style={{ fontSize: "clamp(1.4rem, 3vw, 2.2rem)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: "0.75rem" }}>
            K Innovations — knowitalls.com
          </h2>
          <p style={{ color: "var(--muted)", lineHeight: 1.8, marginBottom: "1rem", fontSize: "0.95rem", maxWidth: "720px" }}>
            Peer-to-peer e-commerce platform connecting experts with learners for live video sessions.
            Responsible for all aspects of the front end — architecture, performance, UX, SSR refactor, and deployment.
            The startup has since wound down.
          </p>

          {/* Tech tags */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "3rem" }}>
            {tags.map(t => <span key={t} className="tag">{t}</span>)}
          </div>

          {/* Screenshot + description cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1.25rem" }}>
            {screenshots.map(({ src, title, description }) => {
              const isActive = activeCard === src;
              return (
                <div
                  key={src}
                  onClick={() => handleCardClick(src)}
                  style={{
                    borderRadius: "10px",
                    border: `1px solid ${isActive ? "var(--accent)" : "var(--border)"}`,
                    background: "var(--surface)",
                    overflow: "hidden",
                    cursor: "pointer",
                    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
                    boxShadow: isActive ? "0 0 0 3px color-mix(in srgb, var(--accent) 20%, transparent)" : "none",
                  }}
                >
                  <div style={{
                    position: "relative",
                    background: "var(--surface-raised)",
                    overflow: "hidden",
                    aspectRatio: isActive ? "auto" : "16/10",
                    height: isActive ? "420px" : undefined,
                    transition: "height 0.4s ease",
                  }}>
                    <Image
                      src={src}
                      alt={title}
                      fill
                      style={{
                        objectFit: isActive ? "contain" : "cover",
                        objectPosition: "top",
                        transition: "transform 0.4s ease, object-fit 0.4s ease",
                        transform: isActive ? "scale(1)" : "scale(1)",
                      }}
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div style={{ padding: "1rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.4rem" }}>
                      <h3 style={{ fontSize: "0.9rem", fontWeight: 600, color: isActive ? "var(--accent)" : "var(--foreground)" }}>
                        {title}
                      </h3>
                      <span style={{ fontSize: "0.75rem", color: "var(--muted)", fontFamily: "var(--font-geist-mono)" }}>
                        {isActive ? "click to close" : "click to expand"}
                      </span>
                    </div>
                    <p style={{ fontSize: "0.82rem", color: "var(--muted)", lineHeight: 1.65 }}>
                      {description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Other Projects ── */}
      <section className="section-wrapper">
        <h2 style={{ fontSize: "clamp(1.2rem, 2.5vw, 1.6rem)", fontWeight: 700, marginBottom: "2rem" }}>Other Projects</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1rem" }}>
          {otherProjects.map(({ title, description, href, img, tags: ptags }) => (
            <a
              key={title}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "block",
                borderRadius: "10px",
                border: "1px solid var(--border)",
                background: "var(--surface)",
                textDecoration: "none",
                overflow: "hidden",
                transition: "border-color 0.2s ease",
              }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = "var(--accent)")}
              onMouseLeave={e => (e.currentTarget.style.borderColor = "var(--border)")}
            >
              <div style={{ aspectRatio: "16/9", position: "relative", background: "var(--surface-raised)" }}>
                <Image src={img} alt={title} fill style={{ objectFit: "cover", objectPosition: "top" }} sizes="(max-width: 768px) 100vw, 33vw" />
              </div>
              <div style={{ padding: "1.25rem" }}>
                <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "var(--foreground)", marginBottom: "0.5rem" }}>{title}</h3>
                <p style={{ fontSize: "0.85rem", color: "var(--muted)", lineHeight: 1.6, marginBottom: "1rem" }}>{description}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                  {ptags.map(t => <span key={t} className="tag" style={{ fontSize: "0.7rem" }}>{t}</span>)}
                </div>
              </div>
            </a>
          ))}

          {/* GitHub CTA */}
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
              textDecoration: "none",
              gap: "0.5rem",
              transition: "border-color 0.2s ease",
              minHeight: "160px",
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = "var(--accent)")}
            onMouseLeave={e => (e.currentTarget.style.borderColor = "var(--border)")}
          >
            <span style={{ fontSize: "0.95rem", fontWeight: 600, color: "var(--foreground)" }}>More on GitHub</span>
            <span style={{ fontSize: "0.82rem", color: "var(--muted)" }}>github.com/pauloconnell →</span>
          </a>
        </div>
      </section>
    </>
  );
}
