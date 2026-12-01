# Guia de Deploy na Vercel (NoobToDev)

Este guia descreve como publicar o **backend (NestJS + Prisma)** e o **frontend (Angular)** do NoobToDev na **Vercel**, conectando-os a um **banco PostgreSQL já hospedado**.

---

## Visão geral da arquitetura na Vercel

O repositório é um monorepo com dois projetos independentes (`backend/` e `frontend/`). Na Vercel, a forma mais limpa é criar **dois projetos** conectados ao mesmo repositório Git:

1. **Projeto Backend** (`Root Directory`: `backend`) — executa a API NestJS como Serverless Function via `backend/api/index.js` -> `dist/vercel.js`, usando `backend/vercel.json`.
2. **Projeto Frontend** (`Root Directory`: `frontend`) — gera os arquivos estáticos do Angular em `dist/frontend/browser`, injeta `API_URL` em `env.js` no build e faz fallback de SPA para `index.html` via `frontend/vercel.json`.

---

## Pré-requisitos

- Conta na [Vercel](https://vercel.com/) conectada ao repositório Git do projeto.
- Banco PostgreSQL já hospedado (ex.: Neon, Supabase, Railway, RDS) com a string de conexão (`DATABASE_URL`) em mãos.
- Node.js `22.x` (já declarado em `engines` de `backend/package.json` e `frontend/package.json`).

---

## 1. Preparar o banco de dados hospedado

Antes do primeiro acesso em produção, garanta que as migrações do Prisma (e o seed inicial, se a base estiver vazia) já foram aplicadas no banco hospedado.

No seu terminal local, dentro da pasta `backend/`:

```bash
cd backend
npm install
```

Configure `DATABASE_URL` no ambiente (ou em `backend/.env`) apontando para o banco hospedado e execute as migrações de produção:

```bash
npm run db:migrate:deploy
```

> Use **`db:migrate:deploy`** (`prisma migrate deploy`) em produção — **nunca** `prisma migrate dev`.

Se o banco ainda não possuir as trilhas, módulos, lições e desafios iniciais, execute o seed uma única vez:

```bash
npm run db:seed
```

*(Opcional)* Para criar também um usuário administrador inicial durante o seed, defina `SEED_ADMIN_EMAIL` e `SEED_ADMIN_SENHA` antes de rodar `npm run db:seed`.

---

## 2. Deploy do Backend (`backend/`)

1. No painel da Vercel, clique em **Add New... -> Project** e selecione este repositório.
2. Em **Root Directory**, clique em **Edit** e escolha **`backend`**.
3. Em **Framework Preset**, mantenha **`Other`** (os comandos já estão configurados em `backend/vercel.json` e `backend/package.json`: `npm run vercel-build` roda `prisma generate && nest build`).
4. Em **Environment Variables**, adicione:

| Variável | Obrigatória | Exemplo / Descrição |
| --- | --- | --- |
| `DATABASE_URL` | Sim | `postgresql://usuario:senha@host/banco?sslmode=require` |
| `JWT_SECRET` | Sim | Segredo forte e aleatório (ex.: saída de `openssl rand -base64 32`) |
| `FRONTEND_ORIGIN` | Sim | `https://seu-frontend.vercel.app` (temporariamente pode usar `http://localhost:4200` e atualizar após o passo 3) |
| `DATABASE_ADAPTER` | Não | Omita para usar `@prisma/adapter-neon` automaticamente em hosts remotos. Defina `pg` apenas se o banco hospedado for PostgreSQL tradicional **sem** suporte ao proxy WebSocket do Neon. |

5. Clique em **Deploy**.
6. Ao finalizar, copie a URL gerada para a API (exemplo: `https://noobtodev-api.vercel.app`).

---

## 3. Deploy do Frontend (`frontend/`)

1. No painel da Vercel, clique novamente em **Add New... -> Project** e importe o **mesmo repositório**.
2. Em **Root Directory**, clique em **Edit** e escolha **`frontend`**.
3. Em **Framework Preset**, selecione **`Angular`** (o arquivo `frontend/vercel.json` já define `buildCommand: "npm run vercel-build"`, `outputDirectory: "dist/frontend/browser"` e o fallback de rotas SPA para `/index.html`).
4. Em **Environment Variables**, adicione:

| Variável | Obrigatória | Exemplo / Descrição |
| --- | --- | --- |
| `API_URL` | Sim | `https://noobtodev-api.vercel.app` (URL pública do backend implantado no passo 2, **sem barra `/` no final**) |

5. Clique em **Deploy**.
6. Ao finalizar, copie a URL gerada para o frontend (exemplo: `https://noobtodev.vercel.app`).

> **Como funciona:** durante o build na Vercel, `npm run vercel-build` executa `ng build && node scripts/set-api-url.mjs`, gravando `API_URL` em `dist/frontend/browser/env.js`. Em desenvolvimento local (`npm start`), `env.js` permanece vazio e o frontend continua usando `/api` via `frontend/proxy.conf.json`.

---

## 4. Atualizar CORS no Backend e reimplantar

Com a URL real do frontend em mãos:

1. Abra o projeto do **Backend** na Vercel -> **Settings -> Environment Variables**.
2. Atualize `FRONTEND_ORIGIN` para a URL exata do frontend em produção (sem barra no final):
   ```text
   https://noobtodev.vercel.app
   ```
   *(Se quiser permitir mais de uma origem — por exemplo, produção e domínio customizado — separe por vírgula: `https://noobtodev.vercel.app,https://app.seudominio.com`.)*
3. Vá em **Deployments**, abra o menu (`...`) do último deployment do backend e clique em **Redeploy** para que a nova variável entre em vigor.

---

## 5. Verificação pós-deploy

1. Acesse a URL do frontend na Vercel (`https://noobtodev.vercel.app`).
2. Cadastre uma conta ou faça login (`/register` ou `/login`).
3. Navegue até `/trilha`, abra uma lição (`/licao/:id`) e recarregue a página (`F5`) para confirmar que o rewrite SPA do `frontend/vercel.json` está funcionando.
4. Envie uma resposta de desafio e acesse `/perfil` para validar leitura e gravação no banco hospedado.

---

## Solução de problemas comuns

- **Erro de CORS no navegador (`Access-Control-Allow-Origin`)**
  - Confira se `FRONTEND_ORIGIN` no backend corresponde exatamente ao protocolo + domínio do frontend (sem `/` no final) e se foi feito **Redeploy** após alterar a variável.
- **Frontend chamando `/api/...` em produção em vez do backend**
  - Verifique se a variável `API_URL` foi cadastrada no projeto **Frontend** da Vercel e se o **Build Command** está usando `npm run vercel-build`. Inspecione `https://seu-frontend.vercel.app/env.js` no navegador para confirmar o valor injetado.
- **Erro de conexão com o banco (`WebSocket` / `ECONNREFUSED` / TLS)**
  - Se o banco hospedado for **Neon**, mantenha `sslmode=require` na `DATABASE_URL` e não defina `DATABASE_ADAPTER` (ou use `neon`).
  - Se o banco hospedado for **Supabase, Railway, Render ou PostgreSQL padrão** (sem WebSocket proxy do Neon), adicione `DATABASE_ADAPTER=pg` nas variáveis do backend na Vercel.
- **Erro 404 ao recarregar rotas como `/trilha` ou `/licao/1`**
  - Confirme que `Root Directory` do projeto frontend está como `frontend` e que `frontend/vercel.json` está no repositório.
- **Erro no Prisma Client durante o build ou execução**
  - Verifique se o projeto backend na Vercel usa **Node.js 22.x** (`Settings -> General -> Node.js Version`) e está executando `npm run vercel-build`.
