# Bernardo Gaussmann · Portfólio

Versão visual inicial do portfólio, construída com Next.js (App Router), TypeScript e Tailwind CSS v4.

> **Atenção:** todo o conteúdo em `src/data/portfolio.ts` é mockado (nome, bio, projetos, experiência, métricas e links). Substitua pelos dados reais antes de publicar.

## Rodar localmente

```bash
npm install
npm run dev
```

Acesse http://localhost:3000.

## Build de produção

```bash
npm run build
npm run start
```

## Estrutura

- `src/data/portfolio.ts` — conteúdo tipado e gerador determinístico do heatmap de contribuições (mock).
- `src/components/` — `Header`, `Hero`, `Projects`, `Experience`, `GitHubActivity`, `Contact`, `Footer` e o primitive `Section`.
- `src/app/globals.css` — tokens de cor, fontes, grade de fundo, brilhos e utilitários.

## Próximos passos

1. Substituir os mocks em `src/data/portfolio.ts` pelos dados reais.
2. Conectar a seção de atividade do GitHub à API (REST pública para repositórios/linguagens; GraphQL com `GITHUB_TOKEN` para o heatmap de contribuições), com fallback caso o token não esteja disponível.
3. Ajustar tipografia, cores e hierarquia a partir da versão visual.
