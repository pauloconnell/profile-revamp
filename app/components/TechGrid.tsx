const icons = [
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original-wordmark.svg",           title: "React" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original-wordmark.svg",         title: "Next.js",  invert: true },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original-wordmark.svg",           title: "Vue 3" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nuxtjs/nuxtjs-original-wordmark.svg",         title: "Nuxt 3" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",          title: "TypeScript" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",          title: "JavaScript" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original-wordmark.svg",         title: "Node.js" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg",                title: "Express.js", invert: true },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original-wordmark.svg",       title: "MongoDB" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original.svg", title: "AWS" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original-wordmark.svg",           title: "Azure" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-plain-wordmark.svg",                  title: "Git" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jest/jest-plain.svg",                         title: "Jest" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/playwright/playwright-original.svg",          title: "Playwright" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sass/sass-original.svg",                      title: "Sass" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg",                    title: "Figma" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/d3js/d3js-original.svg",                      title: "D3.js" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original-wordmark.svg",       title: "Postman" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuetify/vuetify-original.svg",                title: "Vuetify" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg",                  title: "C#" },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg",                  title: "Vercel",    invert: true },
  { src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",                  title: "GitHub",    invert: true },
];

export default function TechGrid() {
  return (
    <section className="border-t border-b border-border">
      <div className="section-wrapper !py-14">
        <p className="mb-8 text-center font-mono text-[0.75rem] uppercase tracking-[0.12em] text-muted">
          Technologies &amp; Tools
        </p>

        <div className="flex flex-wrap justify-center gap-5">
          {icons.map(({ src, title, invert }) => (
            <div
              key={title}
              title={title}
              className="flex h-[80px] w-[80px] items-center justify-center rounded-[10px] border border-border bg-surface p-2 transition-[border-color,transform] duration-200 hover:border-muted hover:-translate-y-0.5"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={title} className={`h-full w-full object-contain${invert ? " dark:invert" : ""}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
