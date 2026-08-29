# Site Cinematográfico — Vercel

Projeto Next.js preparado para deploy na Vercel, incluindo a experiência WebGL/3D controlada pelo scroll.

## Deploy recomendado

### Opção 1 — GitHub + Vercel

1. Crie um repositório no GitHub.
2. Extraia este ZIP e envie **todo o conteúdo** para o repositório.
3. Na Vercel, escolha **Add New → Project** e importe o repositório.
4. Framework: **Next.js** (detecção automática).
5. Root Directory: `./`
6. Build Command: `next build` (automático).
7. Output Directory: `.next` (automático).
8. Clique em **Deploy**.

### Opção 2 — Vercel CLI

Na pasta do projeto:

```bash
corepack enable
corepack prepare pnpm@10.15.0 --activate
pnpm install
pnpm build
pnpm dlx vercel --prod
```

## Desenvolvimento local

```bash
corepack enable
corepack prepare pnpm@10.15.0 --activate
pnpm install
pnpm dev
```

Abra `http://localhost:3000`.

## Estrutura importante

- `app/` — rotas Next.js
- `components/store/` — interface da loja e experiência cinematográfica
- `components/store/webgl-scroll-stage.tsx` — cena WebGL controlada pelo scroll
- `public/products/` — imagens dos produtos
- `lib/products.ts` — catálogo
- `vercel.json` — configuração mínima para Vercel

## Observação

O projeto não precisa de variáveis de ambiente para o catálogo atual. Se forem adicionadas APIs, analytics ou serviços externos no futuro, configure as variáveis em **Vercel → Project Settings → Environment Variables**.
