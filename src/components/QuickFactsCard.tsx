import { education, experience, site } from "@/data/portfolio";

export function QuickFactsCard() {
  const formation = education[0];
  const role = experience[0];

  return (
    <aside className="flex flex-col rounded-lg border border-line-strong/80 bg-surface/90 p-3.5 sm:p-4">
      <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-accent uppercase">
        <span
          className="h-1.5 w-1.5 rounded-full bg-accent"
          aria-hidden="true"
        />
        Formação e atuação
      </p>

      <div className="mt-4 divide-y divide-line">
        <div>
          <p className="font-mono text-[9px] tracking-[0.14em] text-subtle uppercase">
            Formação
          </p>
          <p className="mt-1 font-display text-[12px] leading-snug font-semibold text-ink sm:text-[13px]">
            {formation.course}
          </p>
          <p className="mt-0.5 font-mono text-[10px] text-muted">
            {formation.institution} · {formation.period}
          </p>
        </div>

        <div className="pt-3">
          <p className="font-mono text-[9px] tracking-[0.14em] text-subtle uppercase">
            Atuação
          </p>
          <p className="mt-1 font-display text-[12px] leading-snug font-semibold text-ink sm:text-[13px]">
            {role.role}
          </p>
          <p className="mt-0.5 font-mono text-[10px] text-muted">{role.period}</p>
        </div>

        <div className="pt-3">
          <p className="font-mono text-[9px] tracking-[0.14em] text-subtle uppercase">
            Foco
          </p>
          <p className="mt-1 font-mono text-[10px] text-muted">{site.hero.focus}</p>
        </div>

        <div className="pt-3">
          <p className="font-mono text-[9px] tracking-[0.14em] text-subtle uppercase">
            Status
          </p>
          <p className="mt-1 font-mono text-[10px] text-ink">{site.status}</p>
        </div>
      </div>
    </aside>
  );
}
