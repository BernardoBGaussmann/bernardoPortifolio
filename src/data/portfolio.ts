/**
 * Portfolio content.
 * Personal details, location, education and links are real;
 * projects and preview images are still placeholders.
 */

export const site = {
  name: "Bernardo Gaussmann",
  role: "Desenvolvedor Full Stack",
  domain: "bernardogaussmann.com.br",
  location: "Vargem Grande, Florianópolis, SC",
  status: "Em busca de oportunidade",
  email: "bernardogaussmann@gmail.com",
  photo: "/profile.jpg",
  // International format, digits only: 55 + DDD 48 + 99109-3355.
  whatsapp: "5548991093355",
  defaultContactMessage:
    "Olá Bernardo, vi seu portfólio e gostei do seu trabalho. Gostaria de conversar!",
  githubHandle: "@BernardoBGaussmann",
  githubUrl: "https://github.com/BernardoBGaussmann",
  linkedinUrl: "https://www.linkedin.com/in/bernardo-gaussmann-52725526a/",
  hero: {
    greeting: "Olá, eu sou",
    headline: "Bernardo Gaussmann",
    subtitle: "Desenvolvedor Full Stack · Ciência da Computação",
    focus: "Web · arquitetura · performance",
    photoLabel: "Esse sou eu",
    photoCaption:
      "Recém-formado em Ciência da Computação pela UNISUL, construindo aplicações web e em busca da primeira oportunidade.",
    description:
      "Desenvolvendo aplicações web performantes, escaláveis e focadas em arquitetura sólida. Focado no ecossistema JavaScript/TypeScript, Node.js, React e infraestrutura.",
  },
} as const;

export type Project = {
  name: string;
  description: string;
  stack: string[];
  url: string;
  urlLabel: string;
  previewImages?: string[];
  previewText?: string;
  repoUrl?: string;
};

export const projects: Project[] = [
  {
    name: "watchmods-ecommerce",
    description:
      "E-commerce educacional de relógios: catálogo, carrinho e checkout com painel administrativo.",
    stack: ["React 19", "Vite", "Fastify", "Supabase", "PostgreSQL"],
    url: "https://watchmodsbr.bernardogaussmann.com.br",
    urlLabel: "Acessar e-commerce",
    previewImages: [
      "/projects/watchmods-ecommerce.webp",
      "/projects/watchmods-checkout.webp",
    ],
    repoUrl: "https://github.com/BernardoBGaussmann/watchmods-ecommerce",
  },
  {
    name: "NetPulse",
    description:
      "Monitor de disponibilidade de sites e APIs direto no navegador, sem dependências.",
    stack: ["HTML5", "CSS3", "JavaScript", "ES Modules"],
    url: "https://github.com/BernardoBGaussmann/Net-Status",
    urlLabel: "GitHub",
    previewText:
      "Cadastre serviços e acompanhe o status em tempo real com o tempo de resposta em milissegundos. As checagens rodam automaticamente a cada 30 segundos, com contagem regressiva, pausa/retomada, atualização manual e fallback no-cors para sites que bloqueiam CORS. Os serviços ficam salvos no localStorage, sem build nem bibliotecas externas.",
    repoUrl: "https://github.com/BernardoBGaussmann/Net-Status",
  },
  {
    name: "inventoryManagementSystem",
    description:
      "Aplicação web para cadastro, busca e controle de estoque de produtos.",
    stack: ["HTML5", "CSS3", "JavaScript", "ES Modules"],
    url: "https://github.com/BernardoBGaussmann/inventoryManagementSystem",
    urlLabel: "GitHub",
    previewText:
      "Cadastre produtos com nome, preço, quantidade e ID único automático, com prevenção de duplicatas e remoção por ID. O estoque recalcula subtotais em tempo real numa interface responsiva, organizada em módulos ES nativos sem frameworks.",
    repoUrl: "https://github.com/BernardoBGaussmann/inventoryManagementSystem",
  },
];

export type Experience = {
  role: string;
  company: string;
  period: string;
  summary: string;
};

export const experience: Experience[] = [
  {
    role: "Desenvolvedor Autônomo",
    company: "Projetos independentes",
    period: "2026 — Atual",
    summary:
      "Desenvolvimento de aplicações web e projetos próprios de forma independente, com foco em arquitetura, APIs e interfaces.",
  },
];

export type Education = {
  course: string;
  institution: string;
  period: string;
};

export const education: Education[] = [
  {
    course: "Ciência da Computação",
    institution: "UNISUL",
    period: "2023 — 2026",
  },
];

export type ContributionDay = {
  date: string;
  level: 0 | 1 | 2 | 3 | 4;
  count: number;
};

export type GitHubActivityData = {
  handle: string;
  title: string;
  description: string;
  weeks: ContributionDay[][];
  contributions: number;
  publicRepos: number;
  topLanguages: string[];
  isMock: boolean;
};

export const githubActivityCopy = {
  handle: "@BernardoBGaussmann",
  title: "Código em movimento.",
  description:
    "Um registro dos últimos 6 meses de contribuições: commits, revisões e experimentos. Mais do que números, um retrato do ritmo de quem gosta de construir e melhorar todo dia.",
};

// Deterministic mock heatmap: 53 weeks x 7 days, seeded so the layout is stable.
function getMockContributionWeeks(weekCount = 26): ContributionDay[][] {
  let seed = 2026;
  const next = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  // 53 Sunday-start weeks covering the whole year of 2026.
  const start = new Date(Date.UTC(2026, 0, 1));
  start.setUTCDate(start.getUTCDate() - start.getUTCDay());

  const weeks: ContributionDay[][] = [];
  for (let w = 0; w < 53; w++) {
    const week: ContributionDay[] = [];
    for (let d = 0; d < 7; d++) {
      const date = new Date(start);
      date.setUTCDate(start.getUTCDate() + w * 7 + d);

      const r = next();
      const level: ContributionDay["level"] =
        r > 0.93 ? 4 : r > 0.75 ? 3 : r > 0.52 ? 2 : r > 0.28 ? 1 : 0;
      week.push({
        date: date.toISOString().slice(0, 10),
        level,
        count: level === 0 ? 0 : level * 3 + Math.floor(next() * 3),
      });
    }
    weeks.push(week);
  }
  return weeks.slice(-weekCount);
}

export function getMockGitHubActivity(): GitHubActivityData {
  const weeks = getMockContributionWeeks();
  return {
    ...githubActivityCopy,
    weeks,
    contributions: weeks.flat().reduce((total, day) => total + day.count, 0),
    publicRepos: 16,
    topLanguages: ["TypeScript", "JavaScript", "Rust", "Node.js"],
    isMock: true,
  };
}
