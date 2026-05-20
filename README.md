# Márcia Contadora Landing

Landing page estática em `Vite + React`, pronta para publicação no GitHub e compatível com GitHub Pages.

## Stack

- React 19
- Vite 7
- Tailwind CSS 4
- TypeScript

## Rodar localmente

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
```

O build sai em `dist/`.

## Personalização obrigatória antes de publicar

Atualize pelo menos estes dados:

1. `VITE_WHATSAPP_NUMBER`
2. `VITE_INSTAGRAM_URL`
3. `VITE_LINKEDIN_URL`

Você pode configurar isso de duas formas:

### Opção 1. Arquivo `.env`

```bash
VITE_WHATSAPP_NUMBER=5511999999999
VITE_INSTAGRAM_URL=https://instagram.com/seuusuario
VITE_LINKEDIN_URL=https://linkedin.com/in/seuusuario
```

### Opção 2. Editando o arquivo de conteúdo

Altere os valores padrão em `src/content/site.ts`.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub.
2. Envie este projeto para o repositório.
3. No GitHub, ative `Settings > Pages > Build and deployment > GitHub Actions`.
4. O workflow em `.github/workflows/deploy.yml` fará o deploy automático a cada push na branch `main`.

## Avaliação técnica do estado anterior

- A base antiga usava `TanStack Start` com SSR, mas não gerava `index.html`, então não estava pronta para GitHub Pages.
- Havia textos com encoding quebrado, metadados genéricos e links placeholder.
- O projeto tinha posicionamento visual razoável, mas ainda faltava consistência de copy e preparo de publicação.
- A nova versão foi simplificada para hosting estático, mantendo o visual e aumentando a clareza de conversão.
