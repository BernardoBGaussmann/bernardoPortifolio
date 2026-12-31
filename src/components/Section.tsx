import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  index: string;
  label: string;
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
  compact?: boolean;
};

export function Section({
  id,
  index,
  label,
  aside,
  children,
  className = "",
  compact = false,
}: SectionProps) {
  return (
    <section id={id} className={`border-t border-line scroll-mt-16 ${className}`}>
      <div className="mx-auto w-full max-w-[1160px] hairline-x">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line px-5 py-4 sm:px-10">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em]">
            <span className="text-accent">{index}</span>
            <span className="text-line-strong" aria-hidden="true">
              /
            </span>
            <h2 className="font-medium text-ink">{label}</h2>
          </div>
          {aside ? (
            <div className="font-mono text-[11px] text-muted">{aside}</div>
          ) : null}
        </div>
        <div
          className={
            compact
              ? "px-5 py-5 sm:px-10 sm:py-6"
              : "px-5 py-8 sm:px-10 sm:py-10"
          }
        >
          {children}
        </div>
      </div>
    </section>
  );
}
