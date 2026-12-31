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

## Atualizar o heatmap do GitHub

A seção de atividade lê dados reais do GitHub em `src/lib/github.ts` (GraphQL, numa única consulta: contribuições dos últimos 6 meses, total de repositórios públicos e linguagens mais usadas). O resultado fica em cache por 1 hora (`revalidate: 3600`) e é atualizado automaticamente em produção.

Para ativar:

1. Crie um token em **GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)** com o escopo `read:user` (somente leitura; não marque escopos de escrita).
2. Localmente, crie `.env.local` na raiz com `GITHUB_TOKEN=seu_token` (e opcionalmente `GITHUB_LOGIN=seu_usuario`), depois reinicie o servidor.
3. Na Vercel, adicione `GITHUB_TOKEN` em **Project Settings → Environment Variables** e faça um redeploy.

Sem `GITHUB_TOKEN`, ou se a API falhar, a página continua funcionando com os dados mockados e o selo `MOCK` — nunca quebra o build. O token nunca é enviado ao browser (a busca acontece num Server Component).

## Botão "Falar Comigo"

Abre um modal com campo de mensagem e dois atalhos: `mailto:` para e-mail e `wa.me` para WhatsApp (com DDI + DDD + número em `site.whatsapp` em `src/data/portfolio.ts`). Se o campo estiver vazio, ambos usam `site.defaultContactMessage`.

## Card animado do hero

O card à direita alterna a cada 20 segundos entre a ficha técnica e um card com foto + texto ("Esse sou eu"), com uma transição de chuva de caracteres estilo Matrix (`src/components/HeroCard.tsx`). É possível clicar no card para alternar na hora; quem prefere movimento reduzido vê apenas o crossfade. Para usar sua foto, coloque o arquivo em `public/` e atualize `site.photo` em `src/data/portfolio.ts`.

## Gaveta dos projetos

Cada projeto em `src/data/portfolio.ts` pode usar `previewImage` (captura em `public/projects/`) ou `previewText` (resumo exibido com a grade do site) na gaveta que abre ao passar o mouse.

## Próximos passos

1. Adicionar capturas de tela ou links de demo aos projetos que ainda só têm resumo de README.
2. Ajustar tipografia, cores e hierarquia a partir da versão visual.
