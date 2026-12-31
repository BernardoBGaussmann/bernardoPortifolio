import { site } from "@/data/portfolio";
import { Section } from "./Section";

const displayUrl = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const links = [
  {
    label: "E-mail",
    value: site.email,
    href: `mailto:${site.email}`,
    external: false,
  },
  {
    label: "GitHub",
    value: displayUrl(site.githubUrl),
    href: site.githubUrl,
    external: true,
  },
  {
    label: "LinkedIn",
    value: displayUrl(site.linkedinUrl),
    href: site.linkedinUrl,
    external: true,
  },
];

export function Contact() {
  return (
    <Section id="contato" index="04" label="Contato & Links" aside="Vamos conversar">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            {...(link.external
              ? { target: "_blank", rel: "noreferrer noopener" }
              : {})}
            className="group flex flex-col gap-2 border-line transition-colors hover:text-accent lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0"
          >
            <span className="font-mono text-[10px] tracking-[0.18em] text-subtle uppercase">
              {link.label}
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[12px] text-ink transition-colors group-hover:text-accent">
              {link.value}
              <svg
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
                className="h-3 w-3 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
              >
                <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
              </svg>
            </span>
          </a>
        ))}

        <div className="flex flex-col gap-2 lg:pl-6">
          <span className="font-mono text-[10px] tracking-[0.18em] text-subtle uppercase">
            Localização
          </span>
          <span className="font-mono text-[12px] text-ink">{site.location}</span>
        </div>
      </div>
    </Section>
  );
}
