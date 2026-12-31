import {
  githubActivityCopy,
  type ContributionDay,
  type GitHubActivityData,
} from "@/data/portfolio";

const REVALIDATE_SECONDS = 3600;
const WEEK_COUNT = 26;
const SIX_MONTHS_MS = 6 * 30 * 24 * 60 * 60 * 1000;

const QUERY = `
  query ($login: String!, $from: DateTime!) {
    user(login: $login) {
      contributionsCollection(from: $from) {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
            }
          }
        }
      }
      repositories(
        first: 100
        privacy: PUBLIC
        ownerAffiliations: OWNER
        orderBy: { field: UPDATED_AT, direction: DESC }
      ) {
        totalCount
        nodes {
          primaryLanguage {
            name
          }
        }
      }
    }
  }
`;

type GitHubResponse = {
  data?: {
    user?: {
      contributionsCollection?: {
        contributionCalendar?: {
          totalContributions: number;
          weeks: {
            contributionDays: {
              date: string;
              contributionCount: number;
            }[];
          }[];
        };
      };
      repositories?: {
        totalCount: number;
        nodes: { primaryLanguage: { name: string } | null }[];
      };
    };
  };
};

function toLevel(count: number): ContributionDay["level"] {
  if (count === 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
}

/**
 * Fetches real GitHub activity for the last 6 months.
 * Returns null when GITHUB_TOKEN is absent or the API fails, so the page
 * can fall back to mock data without breaking the build.
 */
export async function getGitHubActivity(): Promise<GitHubActivityData | null> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return null;

  const login = process.env.GITHUB_LOGIN || "BernardoBGaussmann";
  const from = new Date(Date.now() - SIX_MONTHS_MS).toISOString();

  try {
    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query: QUERY, variables: { login, from } }),
      next: { revalidate: REVALIDATE_SECONDS },
    });

    if (!response.ok) return null;

    const payload = (await response.json()) as GitHubResponse;
    const user = payload.data?.user;
    const calendar = user?.contributionsCollection?.contributionCalendar;
    if (!calendar) return null;

    // GitHub returns a 1-year window starting at `from`, so the months we
    // want are at the beginning; trailing days beyond today are still empty.
    const today = new Date().toISOString().slice(0, 10);
    const weeks: ContributionDay[][] = calendar.weeks
      .slice(0, WEEK_COUNT)
      .map((week) =>
        week.contributionDays
          .filter((day) => day.date <= today)
          .map((day) => ({
            date: day.date,
            count: day.contributionCount,
            level: toLevel(day.contributionCount),
          }))
      )
      .filter((week) => week.length > 0);

    if (weeks.length === 0) return null;

    const languageCounts = new Map<string, number>();
    for (const repo of user?.repositories?.nodes ?? []) {
      const language = repo.primaryLanguage?.name;
      if (language) {
        languageCounts.set(language, (languageCounts.get(language) ?? 0) + 1);
      }
    }

    const topLanguages = [...languageCounts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([language]) => language);

    return {
      ...githubActivityCopy,
      handle: `@${login}`,
      weeks,
      contributions: calendar.totalContributions,
      publicRepos: user?.repositories?.totalCount ?? 0,
      topLanguages,
      isMock: false,
    };
  } catch {
    return null;
  }
}
