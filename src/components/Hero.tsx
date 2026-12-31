import { site } from "@/data/portfolio";

function ArrowUpRight({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      className={className}
    >
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
    </svg>
  );
}

function TerminalShowcase() {
  return (
    <div className="relative flex h-64 items-center justify-center p-6 sm:p-10 lg:h-full lg:min-h-[520px]">
      <div className="pointer-events-none absolute inset-0 grid-backdrop opacity-70" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg/40" />

      <div className="relative flex w-full max-w-[360px] flex-col">
        <div className="overflow-hidden rounded-lg border border-line-strong/80 bg-surface/90 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.9),0_0_50px_-30px_color-mix(in_srgb,var(--color-accent)_35%,transparent)] backdrop-blur-sm">
          <div className="flex items-center justify-between border-b border-line px-3.5 py-2.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-line-strong" />
              <span className="h-2 w-2 rounded-full bg-line-strong" />
              <span className="h-2 w-2 rounded-full bg-line-strong" />
            </div>
            <span className="font-mono text-[10px] text-subtle">~/portfolio — zsh</span>
          </div>

          <div className="space-y-3 px-4 py-4 font-mono text-[11px] leading-relaxed">
            <div>
              <span className="text-accent">$</span>{" "}
              <span className="text-ink">whoami</span>
              <p className="mt-1 text-muted">bernardo · full stack developer</p>
            </div>
            <div>
              <span className="text-accent">$</span>{" "}
              <span className="text-ink">ls ./projects</span>
              <p className="mt-1 text-muted">watchmods-ecommerce/</p>
              <p className="text-muted">NetPulse/</p>
              <p className="text-muted">inventoryManagementSystem/</p>
            </div>
            <div>
              <span className="text-accent">$</span>{" "}
              <span className="text-ink">cat stack.json</span>
              <p className="mt-1 text-muted">{"{ TypeScript, React, Node.js }"}</p>
            </div>
            <div className="flex items-center text-accent">
              <span>$</span>
              <span className="animate-caret ml-1 inline-block h-3.5 w-1.5 bg-accent" />
            </div>
          </div>
        </div>

        <div className="-mt-3 ml-auto hidden w-44 rounded-md border border-line-strong/70 bg-elevated/95 p-3 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.9)] backdrop-blur-sm sm:block">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] tracking-[0.14em] text-muted uppercase">
              status
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          </div>
          <p className="mt-2 font-mono text-[11px] text-ink">open to work</p>
          <div className="mt-2.5 flex items-end gap-1" aria-hidden="true">
            {[35, 55, 42, 70, 48, 85, 62].map((height, i) => (
              <span
                key={i}
                className="w-3 rounded-[1px] bg-line-strong"
                style={{ height: `${height * 0.32}px` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const { hero } = site;

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 hero-glow" />
      <div className="relative mx-auto w-full max-w-[1160px] hairline-x">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col justify-center px-5 py-16 sm:px-10 lg:py-24">
            <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
              {hero.greeting}
            </p>
            <h1 className="mt-5 font-display text-[clamp(2.6rem,5.4vw,4.4rem)] leading-[1.02] font-bold tracking-[-0.045em]">
              <span className="text-gradient">{hero.headline}</span>
            </h1>
            <p className="mt-5 font-mono text-xs tracking-[0.05em] text-muted sm:text-[13px]">
              {hero.subtitle}
            </p>
            <p className="mt-6 max-w-[48ch] text-sm leading-[1.75] text-muted sm:text-[15px]">
              {hero.description}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#projetos"
                className="group inline-flex items-center gap-2 rounded-[3px] bg-ink px-5 py-2.5 text-[13px] font-medium text-bg transition-all hover:bg-white hover:shadow-[0_0_24px_-6px_color-mix(in_srgb,var(--color-accent)_55%,transparent)]"
              >
                Ver Projetos
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#contato"
                className="inline-flex items-center rounded-[3px] border border-line-strong px-5 py-2.5 text-[13px] font-medium text-ink transition-colors hover:border-accent/60 hover:bg-elevated"
              >
                Falar Comigo
              </a>
              <div className="ml-1 flex items-center gap-2">
                <a
                  href={site.githubUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub"
                  className="flex h-10 w-10 items-center justify-center rounded-[3px] border border-line-strong text-muted transition-colors hover:border-accent/60 hover:text-ink"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
                    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.01c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                  </svg>
                </a>
                <a
                  href={site.linkedinUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-[3px] border border-line-strong text-muted transition-colors hover:border-accent/60 hover:text-ink"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
                    <path d="M20.45 2H3.55C2.69 2 2 2.69 2 3.55v16.9c0 .86.69 1.55 1.55 1.55h16.9c.86 0 1.55-.69 1.55-1.55V3.55c0-.86-.69-1.55-1.55-1.55ZM8.06 18.34H5.2V9.66h2.86v8.68ZM6.63 8.44a1.66 1.66 0 1 1 0-3.32 1.66 1.66 0 0 1 0 3.32Zm11.71 9.9h-2.85v-4.22c0-1.01-.02-2.3-1.4-2.3-1.4 0-1.62 1.1-1.62 2.23v4.29H9.62V9.66h2.74v1.18h.04c.38-.72 1.31-1.48 2.7-1.48 2.89 0 3.24 1.9 3.24 4.37v4.61Z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-line lg:border-t-0 lg:border-l">
            <TerminalShowcase />
          </div>
        </div>
      </div>
    </section>
  );
}
