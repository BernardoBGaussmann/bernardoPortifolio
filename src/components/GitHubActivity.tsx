import { getMockContributionWeeks, githubActivity } from "@/data/portfolio";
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

export function GitHubActivity() {
  const weeks = getMockContributionWeeks();

  const monthMarkers = weeks
    .map((week, index) => {
      const midweek = week[3].date;
      return {
        index,
        year: Number(midweek.slice(0, 4)),
        month: Number(midweek.slice(5, 7)) - 1,
      };
    })
    .filter(({ year }) => year === 2026)
    .filter(({ index, month }, i, all) => i === 0 || month !== all[i - 1].month)
    .map(({ index, month }) => ({ index, label: MONTHS[month] }));

  const stats = [
    {
      value: new Intl.NumberFormat("pt-BR").format(
        githubActivity.contributionsLastYear
      ),
      label: "contribuições no último ano",
    },
    {
      value: String(githubActivity.publicRepos),
      label: "Repositórios Públicos",
    },
  ];

  return (
    <Section
      id="github"
      index="01"
      label="Atividade no GitHub"
      compact
      aside={
        <span className="flex items-center gap-3">
          <span className="rounded-[2px] border border-line-strong px-1.5 py-0.5 text-[9px] tracking-[0.12em] text-subtle uppercase">
            mock
          </span>
          {githubActivity.handle}
        </span>
      }
    >
      <div className="overflow-hidden rounded-[3px] border border-line bg-surface/40">
        <div className="overflow-x-auto px-4 py-3.5 sm:px-5">
          <div className="mx-auto w-max min-w-[560px]">
            <div className="relative mb-1.5 ml-7 h-3.5">
              {monthMarkers.map(({ index, label }) => (
                <span
                  key={`${label}-${index}`}
                  className="absolute top-0 font-mono text-[9px] text-subtle"
                  style={{ left: `${index * 10}px` }}
                >
                  {label}
                </span>
              ))}
            </div>
            <div className="flex gap-[2px]">
              <div className="mr-2 flex w-5 flex-col justify-between py-[1px] font-mono text-[8px] text-subtle">
                <span />
                <span>Seg</span>
                <span />
                <span>Qua</span>
                <span />
                <span>Sex</span>
                <span />
              </div>
              <div
                className="flex gap-[2px]"
                role="img"
                aria-label={`Mapa de contribuições do GitHub: ${githubActivity.contributionsLastYear} contribuições no último ano`}
              >
                {weeks.map((week, w) => (
                  <div key={w} className="flex flex-col gap-[2px]">
                    {week.map((day) => (
                      <span
                        key={day.date}
                        title={`${day.count} contribuições em ${day.date}`}
                        aria-hidden="true"
                        className="h-[8px] w-[8px] rounded-[1px] transition-transform hover:scale-125"
                        style={{ backgroundColor: LEVEL_COLORS[day.level] }}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid divide-y divide-line border-t border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {stats.map((stat) => (
            <div key={stat.label} className="px-4 py-3 sm:px-5">
              <span className="font-display text-base font-semibold text-ink">
                {stat.value}
              </span>
              <span className="ml-2 text-[11px] text-muted">{stat.label}</span>
            </div>
          ))}
          <div className="px-4 py-3 sm:px-5">
            <span className="font-mono text-[10px] text-muted">
              Top:{" "}
              <span className="text-ink">
                {githubActivity.topLanguages.join(", ")}
              </span>
            </span>
          </div>
        </div>
      </div>
    </Section>
  );
}
