import { site } from "@/data/portfolio";

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.01c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
      <path d="M20.45 2H3.55C2.69 2 2 2.69 2 3.55v16.9c0 .86.69 1.55 1.55 1.55h16.9c.86 0 1.55-.69 1.55-1.55V3.55c0-.86-.69-1.55-1.55-1.55ZM8.06 18.34H5.2V9.66h2.86v8.68ZM6.63 8.44a1.66 1.66 0 1 1 0-3.32 1.66 1.66 0 0 1 0 3.32Zm11.71 9.9h-2.85v-4.22c0-1.01-.02-2.3-1.4-2.3-1.4 0-1.62 1.1-1.62 2.23v4.29H9.62V9.66h2.74v1.18h.04c.38-.72 1.31-1.48 2.7-1.48 2.89 0 3.24 1.9 3.24 4.37v4.61Z" />
    </svg>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-[1160px] items-center justify-between gap-4 hairline-x px-5 sm:px-10">
        <a href="#top" className="group flex items-center gap-3">
          <span className="font-display text-xs font-bold tracking-[0.12em] text-ink uppercase sm:text-[13px]">
            {site.name}
          </span>
          <span className="text-line-strong" aria-hidden="true">
            •
          </span>
          <span className="hidden font-mono text-[10px] tracking-[0.18em] text-muted uppercase sm:inline">
            Portfólio
          </span>
        </a>

        <div className="flex items-center gap-4 sm:gap-6">
          <span className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.14em] text-muted uppercase sm:text-[11px]">
            <span
              className="animate-status h-1.5 w-1.5 rounded-full bg-accent"
              aria-hidden="true"
            />
            <span className="hidden sm:inline">{site.availability}</span>
            <span className="sm:hidden">Disponível</span>
          </span>

          <nav aria-label="Redes sociais" className="flex items-center gap-4">
            <a
              href={site.githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub"
              className="text-muted transition-colors hover:text-ink"
            >
              <GitHubIcon />
            </a>
            <a
              href={site.linkedinUrl}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn"
              className="text-muted transition-colors hover:text-ink"
            >
              <LinkedInIcon />
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
