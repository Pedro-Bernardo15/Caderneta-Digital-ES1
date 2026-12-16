# Colocar a Caderneta Digital online (Supabase + Vercel)

Guia para quem nunca publicou nada. Vais usar **3 serviços gratuitos**:

| O quê | Onde | Para quê |
|---|---|---|
| Código | **GitHub** | A Vercel vai buscar o código aqui |
| Base de dados | **Supabase** | Guarda alunos, ocorrências, medidas, utilizadores… |
| Backend (esta API) | **Vercel** (projecto 1) | Corre o servidor |
| Frontend (o site) | **Vercel** (projecto 2) | Mostra as páginas |

Se o backend e o frontend estiverem na mesma pasta do repositório (ex.: `sistema/backend` e `sistema/frontend`), é o **mesmo repositório** usado em **dois projectos Vercel**, cada um a apontar para a sua pasta.

> Tempo estimado: 30 a 45 minutos. Faz os passos pela ordem.

---

## Passo 1 — Supabase (a base de dados)

1. Vai a [supabase.com](https://supabase.com), cria conta (podes entrar com o GitHub) e clica **New project**.
2. Dá um nome (ex.: `caderneta`), escolhe uma **palavra-passe da base de dados** (guarda-a) e a região **mais próxima da Vercel** (ex.: *West EU / Frankfurt*). Espera 1 a 2 minutos.
3. No menu da esquerda abre **SQL Editor** → **New query**.
4. Abre o ficheiro `supabase/schema.sql` deste projecto, copia **tudo**, cola no editor e clica **Run**. Deve aparecer *Success. No rows returned*.
5. Confirma em **Table Editor**: devem existir 14 tabelas (`users`, `students`, `occurrences`, `measures`, …).
6. Copia duas coisas (vais precisar delas no Passo 3):
   - **Project URL**: *Project Settings → Data API* (ou *API*), algo como `https://abcd1234.supabase.co`.
   - **Chave secreta do servidor**: *Project Settings → API Keys*. Usa a chave **`secret`** (começa por `sb_secret_…`) ou, se só vires as chaves antigas, a **`service_role`**.
     **Nunca** uses a chave `anon`/`publishable` aqui, e **nunca** coloques a chave secreta no frontend nem no GitHub.

## Passo 2 — GitHub

Se o projecto ainda não está no GitHub: cria um repositório (pode ser **privado**) e envia o código. Confirma que **não** vão `node_modules` nem `data/` (o `.gitignore` já os exclui).

## Passo 3 — Vercel: o backend

1. Vai a [vercel.com](https://vercel.com), entra com o GitHub e clica **Add New… → Project**. Escolhe o repositório.
2. Em **Root Directory** escolhe a pasta do backend (a que tem o `package.json` e o `vercel.json`).
3. **Framework Preset**: *Other*. Não mexas em *Build Command* nem *Output Directory*.
4. Abre **Environment Variables** e adiciona (um a um):

| Nome | Valor |
|---|---|
| `SUPABASE_URL` | o Project URL do Passo 1 |
| `SUPABASE_SERVICE_KEY` | a chave secreta do Passo 1 |
| `ADMIN_USERNAME` | o teu utilizador, ex.: `coordenador` |
| `ADMIN_PASSWORD` | uma palavra-passe forte (8+ caracteres, letras e números) |
| `ADMIN_NAME` | o teu nome, ex.: `Guilherme` |
| `CRON_SECRET` | uma sequência longa e aleatória (ex.: 40 letras e números) |
| `CORS_ORIGINS` | *(preenches no Passo 5; por agora deixa em branco ou põe `http://localhost:4200`)* |
| `SEED_DEMO_DATA` | Opcional. Num servidor publicado os dados de exemplo **não** são criados; põe `true` só se quiseres alunos/ocorrências fictícios para a apresentação |

5. Clica **Deploy**. No fim a Vercel mostra o endereço, ex.: `https://caderneta-api.vercel.app`.
6. **Testa**: abre `https://O-TEU-BACKEND.vercel.app/api/health`. Deve aparecer `{"success":true,"data":{"status":"ok"}}`.
   Se aparecer erro, vê **Deployments → (o último) → Logs** e consulta a secção *Problemas comuns* no fim.

O primeiro pedido à API cria o teu Coordenador. Os dados de exemplo (alunos, ocorrências, medidas) só são criados se puseres `SEED_DEMO_DATA=true`. Pode demorar alguns segundos.

## Passo 4 — Vercel: o frontend

1. **Add New… → Project**, o **mesmo repositório**, mas agora **Root Directory** = a pasta do frontend.
2. Deixa a Vercel detectar o framework (Angular, React, …) e faz **Deploy**.
3. Antes de publicar, no código do frontend, **todos os pedidos à API têm de usar caminhos relativos**: `/api/students`, `/api/auth/login`… (e **não** `http://localhost:3000/api/...`).
   Se o frontend tem o endereço do backend escrito num ficheiro (ex.: `environment.ts`), muda-o para `''` (vazio) ou `/api` conforme a forma como as chamadas estão escritas.
4. Na raiz da pasta do frontend cria um `vercel.json` com este conteúdo (troca o endereço pelo do teu backend do Passo 3):

```json
{
  "rewrites": [
    { "source": "/api/:path*", "destination": "https://O-TEU-BACKEND.vercel.app/api/:path*" },
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

   **Porquê?** Assim o browser só fala com o teu site (`…front.vercel.app`) e a Vercel encaminha `/api/...` para o backend. Desta forma o login por cookie funciona sem problemas de segurança entre domínios. A segunda regra faz as páginas internas (ex.: `/alunos`) funcionarem ao recarregar.
5. Faz commit e push; a Vercel volta a publicar sozinha.

## Passo 5 — Ligar os dois

1. Copia o endereço do **frontend** (ex.: `https://caderneta-front.vercel.app`, sem `/` no fim).
2. No projecto do **backend** → **Settings → Environment Variables** → edita `CORS_ORIGINS` para esse endereço.
3. **Deployments** → no último → **⋯ → Redeploy** (as variáveis só aplicam após novo deploy).
4. Abre o frontend e faz login com `ADMIN_USERNAME` / `ADMIN_PASSWORD`.

## Passo 6 — Depois de estar online

- Entra como Coordenador e cria as contas da **Direcção** e dos **Funcionários** (só tu podes criar contas — é a regra RN04). Ninguém se pode registar sozinho.
- Os **prazos das medidas** são verificados **uma vez por dia** (07:00 UTC = 08:00 em Angola) pelo *Vercel Cron*. Como o `vercel.json` já traz isso, só precisas do `CRON_SECRET` definido. No plano gratuito é o máximo permitido (1×/dia).
- Para ver os dados: Supabase → **Table Editor**.
- **Backups**: Supabase → *Database → Backups* (no plano gratuito não há backups automáticos descarregáveis; se os dados forem importantes, exporta de vez em quando).

---

## Correr localmente com o Supabase (opcional)

```bash
# Windows PowerShell
$env:SUPABASE_URL="https://abcd1234.supabase.co"
$env:SUPABASE_SERVICE_KEY="sb_secret_..."
$env:ADMIN_USERNAME="coordenador"; $env:ADMIN_PASSWORD="Segura#2026"
npm start
```

Sem essas variáveis, `npm start` usa o ficheiro `data/database.json`, como antes.

## Problemas comuns

| Sintoma | Causa provável |
|---|---|
| `{"message":"Erro de configuração do servidor."}` | Falta/errada alguma variável. Vê os **Logs** do deploy. |
| `503 … Defina ADMIN_USERNAME e ADMIN_PASSWORD` | Faltam essas duas variáveis (obrigatórias em produção). |
| `503 … ADMIN_PASSWORD inválida` | Mínimo 8 caracteres, com letras **e** números. |
| `500 Erro interno do servidor` em tudo | Chave do Supabase errada, URL errado, ou o `schema.sql` não foi executado. Os Logs mostram `Supabase caderneta_load falhou (HTTP …)`. |
| Login funciona mas fica sempre deslogado | O frontend está a chamar o backend directamente (outro domínio) em vez de `/api/...` relativo; ver Passo 4.3. |
| `403 Origem do pedido não autorizada` ao gravar | `CORS_ORIGINS` não é exactamente o endereço do frontend (confere `https`, sem `/` final) ou faltou o *Redeploy*. |
| Páginas do frontend dão 404 ao recarregar | Falta a regra `"/(.*)" → "/index.html"` no `vercel.json` do frontend. |
| Tudo lento no primeiro pedido | Normal (arranque a frio). Mantém a região da Vercel e do Supabase próximas. |

## Limitações a conhecer

- Cada pedido carrega os dados todos da base de dados. Com centenas de alunos funciona bem; com muitos milhares seria preciso passar a consultas SQL.
- O bloqueio de tentativas de login falhadas é por instância, por isso protege menos em serverless.
- Foi testado com um Supabase simulado e com o SQL num Postgres real, mas não numa conta Vercel/Supabase verdadeira. Se algo falhar no primeiro deploy, copia a mensagem dos **Logs** e diz-me.
