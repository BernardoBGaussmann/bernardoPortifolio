import type { GitHubActivityData } from "@/data/portfolio";
import { Section } from "./Section";

const MONTHS = [
  "Jan",
  "Fev",
  "Mar",
  "Abr",
  "Mai",
  "Jun",
  "Jul",
  "Ago",
  "Set",
  "Out",
  "Nov",
  "Dez",
];

const LEVEL_COLORS = [
  "#16191d",
  "#24301c",
  "#3c5429",
  "#618a38",
  "#c8f57d",
];

export function GitHubActivity({ activity }: { activity: GitHubActivityData }) {
  const weeks = activity.weeks;
  const allDays = weeks.flat();
  const endYear = Number(
    allDays[allDays.length - 1]?.date.slice(0, 4) ??
      new Date().getUTCFullYear()
  );

  const monthMarkers = weeks
    .map((week, index) => {
      const midweek = week[Math.min(3, week.length - 1)]?.date;
      if (!midweek) return null;
      return {
        index,
        year: Number(midweek.slice(0, 4)),
        month: Number(midweek.slice(5, 7)) - 1,
      };
    })
    .filter((marker): marker is { index: number; year: number; month: number } =>
      marker !== null
    )
    .filter(({ year }) => year === endYear)
    .filter(({ index, month }, i, all) => i === 0 || month !== all[i - 1].month)
    .map(({ index, month }) => ({ index, label: MONTHS[month] }));

  const stats = [
    {
      value: new Intl.NumberFormat("pt-BR").format(activity.contributions),
      label: "contribuições nos últimos 6 meses",
    },
    {
      value: String(activity.publicRepos),
      label: "Repositórios Públicos",
    },
  ];

  return (
    <Section
      id="github"
      index="01"
      label="Atividade no GitHub"
      aside={
        <span className="flex items-center gap-3">
          {activity.isMock ? (
            <span className="rounded-[2px] border border-line-strong px-1.5 py-0.5 text-[9px] tracking-[0.12em] text-subtle uppercase">
              mock
            </span>
          ) : null}
          {activity.handle}
        </span>
      }
    >
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-10">
        <div className="lg:pr-2">
          <p className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.18em] text-accent uppercase">
            <span
              className="h-1.5 w-1.5 rounded-full bg-accent"
              aria-hidden="true"
            />
            Últimos 6 meses
          </p>
          <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-[28px]">
            {activity.title}
          </h3>
          <p className="mt-3 max-w-[42ch] text-[13px] leading-[1.75] text-muted">
            {activity.description}
          </p>

          <div className="mt-6 flex items-center gap-2 font-mono text-[10px] text-subtle">
            <span className="mr-1 tracking-[0.1em] uppercase">Menos</span>
            {LEVEL_COLORS.map((color) => (
              <span
                key={color}
                className="h-2.5 w-2.5 rounded-[2px]"
                style={{ backgroundColor: color }}
                aria-hidden="true"
              />
            ))}
            <span className="ml-1 tracking-[0.1em] uppercase">Mais</span>
          </div>

          <p className="mt-5 font-mono text-[10px] tracking-[0.14em] text-subtle uppercase">
            Principais linguagens
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {activity.topLanguages.map((language) => (
              <span
                key={language}
                className="rounded-[2px] border border-line-strong px-2 py-1 font-mono text-[10px] text-muted"
              >
                {language}
              </span>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-[3px] border border-line bg-surface/40">
          <div className="overflow-x-auto px-5 py-6">
            <div className="mx-auto w-max min-w-[430px]">
              <div className="relative mb-2 ml-8 h-4">
                {monthMarkers.map(({ index, label }) => (
                  <span
                    key={`${label}-${index}`}
                    className="absolute top-0 font-mono text-[10px] text-subtle"
                    style={{ left: `${index * 15}px` }}
                  >
                    {label}
                  </span>
                ))}
              </div>
              <div className="flex gap-[3px]">
                <div className="mr-2 flex w-6 flex-col justify-between py-[1px] font-mono text-[9px] text-subtle">
                  <span />
                  <span>Seg</span>
                  <span />
                  <span>Qua</span>
                  <span />
                  <span>Sex</span>
                  <span />
                </div>
                <div
                  className="flex gap-[3px]"
                  role="img"
                  aria-label={`Mapa de contribuições do GitHub nos últimos 6 meses: ${activity.contributions} contribuições`}
                >
                  {weeks.map((week, w) => (
                    <div key={w} className="flex flex-col gap-[3px]">
                      {week.map((day) => (
                        <span
                          key={day.date}
                          title={`${day.count} contribuições em ${day.date}`}
                          aria-hidden="true"
                          className="h-3 w-3 rounded-[2px] transition-transform hover:scale-125"
                          style={{ backgroundColor: LEVEL_COLORS[day.level] }}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid divide-y divide-line border-t border-line sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            {stats.map((stat) => (
              <div key={stat.label} className="px-5 py-4">
                <span className="font-display text-lg font-semibold text-ink">
                  {stat.value}
                </span>
                <span className="ml-2 text-[12px] text-muted">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
