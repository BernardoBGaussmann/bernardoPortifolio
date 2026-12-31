import { education, experience } from "@/data/portfolio";
import { Section } from "./Section";

export function Experience() {
  return (
    <Section id="trajetoria" index="03" label="Experiência & Formação" aside="Trajetória">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_0.8fr] lg:gap-0">
        <div className="lg:pr-10">
          <h3 className="font-mono text-[10px] tracking-[0.18em] text-subtle uppercase">
            Experiência
          </h3>
          <div className="mt-5 divide-y divide-line">
            {experience.map((item) => (
              <div key={`${item.role}-${item.company}`} className="py-5 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h4 className="font-display text-[15px] font-semibold text-ink">
                    {item.role}
                  </h4>
                  <span className="font-mono text-[10px] tracking-[0.08em] text-accent/80">
                    {item.period}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[11px] text-muted">{item.company}</p>
                <p className="mt-2.5 max-w-[58ch] text-[13px] leading-relaxed text-muted">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-line pt-10 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
          <h3 className="font-mono text-[10px] tracking-[0.18em] text-subtle uppercase">
            Formação
          </h3>
          <div className="mt-5 divide-y divide-line">
            {education.map((item) => (
              <div key={item.course} className="py-5 first:pt-0 last:pb-0">
                <h4 className="font-display text-[15px] font-semibold text-ink">
                  {item.course}
                </h4>
                <p className="mt-1 font-mono text-[11px] text-muted">{item.institution}</p>
                <p className="mt-2 font-mono text-[10px] tracking-[0.08em] text-accent/80">
                  {item.period}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
