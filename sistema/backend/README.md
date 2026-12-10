# Caderneta Digital — Backend

API REST em **Node.js puro** (sem dependências) para gestão de ocorrências escolares, medidas disciplinares, acompanhamento de prazos e consulta do histórico individual dos alunos.

- Node.js **18 ou superior** · JavaScript · JSON · persistência em `data/database.json`
- **Sem `npm install`**: só módulos nativos (`http`, `crypto`, `fs`, `node:test`)
- Sessões por cookie `HttpOnly` + `SameSite=Strict`, palavras-passe com `crypto.scrypt` + salt

## Executar

```bash
cd backend
npm start          # http://127.0.0.1:3000
npm test           # testes automatizados (node --test)
```

No primeiro arranque a pasta `data/` e o ficheiro `database.json` são criados automaticamente, com as contas de demonstração e dados fictícios. Os dados sobrevivem a reinícios.

Variáveis de ambiente (todas opcionais):

| Variável | Predefinição | Descrição |
|---|---|---|
| `PORT` / `HOST` | `3000` / `127.0.0.1` | Endereço de escuta |
| `DB_PATH` | `data/database.json` | Ficheiro de persistência |
| `SEED_DEMO_DATA` | `true` | `false` = não criar dados escolares fictícios (as 3 contas iniciais são sempre criadas se não houver utilizadores) |
| `CORS_ORIGINS` | `localhost:4200, :5173, :3001` | Origens do frontend autorizadas (lista separada por vírgulas) |
| `COOKIE_SECURE` | `true` em produção | Marca a cookie como `Secure` (usar com HTTPS) |
| `APP_TIMEZONE` | `Africa/Luanda` | Fuso usado para "hoje" e prazos |
| `REMINDER_DAYS` | `3` | Dias de antecedência para lembretes de prazo |
| `DEADLINE_CHECK_MINUTES` | `60` | Intervalo da verificação automática de prazos |
| `LOG_LEVEL` / `LOG_REQUESTS` | `info` / `true` | Registo (`silent`, `error`, `info`) |

## Credenciais de demonstração

Dados **totalmente fictícios**. Alterar/desactivar antes de qualquer utilização real.

| Perfil | username | palavra-passe |
|---|---|---|
| Coordenador de Turno | `coordenador` | `Coord#2026` |
| Direcção | `direcao` | `Direcao#2026` |
| Funcionário | `funcionario` | `Func#2026` |

```bash
curl -c cj.txt -X POST localhost:3000/api/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"username":"coordenador","password":"Coord#2026"}'
curl -b cj.txt localhost:3000/api/students
```

## Estrutura

```
backend/
├── server.js                 arranque + agendador de prazos ("Tempo")
├── app.js                    composição da aplicação (testável)
├── config/                   config.js · constants.js · permissions.js (matriz de acessos)
├── db/                       database.js (JSON, transacções, escrita atómica) · collection.js
├── routes/                   um ficheiro por módulo (auth, users, shifts, … reports)
├── controllers/              tradução HTTP → serviços (sem regras de negócio)
├── services/                 regras de negócio (user, auth, academic, student, occurrence,
│                             measure, history, guardian, contact, meeting, notification,
│                             scheduler, report, seed, session, presenters)
├── middleware/               auth (autenticação/autorização) · security · requestHandler · errorHandler
├── utils/                    validators, errors, router, password, cookies, dates, http, …
├── data/database.json        criado no primeiro arranque
└── tests/                    node:test (+ helpers)
```

Fluxo de um pedido: `cabeçalhos de segurança → CORS → origem → rota → autenticação/autorização → corpo JSON → controlador → serviço → db.transaction → resposta`.

## Convenções da API

Sucesso: `{ "success": true, "message"?, "data", "meta"? }` · Erro: `{ "success": false, "message", "errors": [{ "field", "message" }] }`

| Código | Uso |
|---|---|
| 400 | Campos em falta/inválidos, datas inválidas, JSON inválido |
| 401 | Sem sessão válida / credenciais inválidas |
| 403 | Perfil sem permissão |
| 404 | Registo ou rota inexistente |
| 409 | Duplicados (username, nº de processo, …) ou conflito de estado |
| 422 | Regra de negócio violada ou referência inexistente no corpo (aluno, turma, …) |
| 429 | Demasiadas tentativas de login (bloqueio de 15 min após 5 falhas) |

Chaves JSON em ASCII: `descricao`, `numeroProcesso`, `dataNascimento`, `genero`, `ocorrenciaId`, `meioContacto`, `objectivo`, `observacoes`. Datas: `AAAA-MM-DD` (contactos e reuniões aceitam também `AAAA-MM-DDTHH:mm`). Listas aceitam `?page=&limit=` (sem eles devolvem tudo; `meta.total` sempre presente).

Valores: `role` = `coordenador | direcao | funcionario` · `gravidade` = `leve | media | grave | muito_grave` · `genero` = `masculino | feminino | outro` · aluno `estado` = `activo | inactivo | transferido` · medida `estado` = `Por cumprir | Cumprida` · reunião `estado` = `Agendada | Realizada | Cancelada` · `meioContacto` = `telefone | sms | whatsapp | email | presencial | carta | outro`.

## Endpoints

Perfis: **C** Coordenador · **D** Direcção · **F** Funcionário.

| Método e caminho | Perfis | Descrição |
|---|---|---|
| `GET /api/health` | público | Estado do servidor |
| `POST /api/auth/login` | público | Login (define a cookie de sessão) |
| `POST /api/auth/logout` | público* | Termina a sessão (idempotente) |
| `GET /api/auth/me` | C D F | Utilizador autenticado |
| `GET/POST /api/users`, `GET/PUT /api/users/:id` | C | Gestão de contas e perfis (RN04) |
| `GET /api/shifts` · `POST /api/shifts` | C D F · C | Turnos |
| `GET /api/courses` · `POST /api/courses` | C D F · C | Cursos |
| `GET /api/classes` · `POST /api/classes` | C D F · C | Classes (`?cursoId=`) |
| `GET /api/turmas`, `GET /api/turmas/:id` | C D F | Turmas (`?turnoId&cursoId&classeId&anoLectivo`) |
| `POST /api/turmas` | C F | Registar turma |
| `GET /api/students`, `GET /api/students/:id` | C D F | Alunos (`?turmaId&turnoId&estado&search`) |
| `POST /api/students`, `PUT /api/students/:id` | C F | Registar/editar aluno |
| `GET /api/students/:id/history` | C D F | Histórico individual (`?ordem=desc`) |
| `GET /api/occurrences`, `GET /api/occurrences/:id` | C D F | Ocorrências (`?alunoId&turmaId&gravidade&de&ate&search`) |
| `POST /api/occurrences`, `PUT /api/occurrences/:id` | C F | Registar/editar (RN01: ≥ 1 aluno) |
| `GET /api/measures`, `GET /api/measures/:id` | C D F | Medidas (`?estado&alunoId&ocorrenciaId&turmaId&situacao`) |
| `POST /api/measures` | C F | Aplicar medida (RN02 prazo obrigatório; RN03 estado inicial fixo) |
| `PATCH /api/measures/:id/complete` | C F | Registar cumprimento |
| `GET /api/guardians`, `GET /api/students/:id/guardians` | C D F | Encarregados |
| `POST /api/guardians`, `POST /api/students/:id/guardians` | C | Criar encarregado / associar a aluno com parentesco |
| `POST /api/contacts` | C | Registar contacto (RN07) |
| `GET /api/students/:id/contacts` | C D F | Contactos do aluno |
| `GET /api/meetings` · `POST` · `PUT /api/meetings/:id` | C D F · C · C | Reuniões |
| `GET /api/notifications` | C D F | Notificações **do próprio** utilizador (`?lida&tipo`) |
| `PATCH /api/notifications/:id/read` | C D F | Marcar como lida |
| `POST /api/notifications/check` | C | Acciona manualmente a verificação de prazos |
| `GET /api/reports/occurrences-by-class` | C D | Alunos/ocorrências por turma e classe + gravidade (`?anoLectivo&turnoId&de&ate`) |
| `GET /api/reports/measures` | C D | Medidas por cumprir/cumpridas/vencidas (`?turmaId`) |
| `GET /api/reports/summary` | C D | Indicadores gerais |

\* O logout não exige sessão para poder limpar uma cookie já expirada.

## Regras de negócio

| Regra | Implementação |
|---|---|
| RN01 | `POST/PUT /api/occurrences` exigem `alunoIds` com ≥ 1 aluno existente; ao editar não se retiram alunos que já têm medidas. |
| RN02 | `prazo` obrigatório e válido; não pode ser anterior à data da ocorrência. |
| RN03 | Medida nasce `Por cumprir`. Enviar `estado` ou `dataCumprimento` na criação devolve 422. Só `PATCH …/complete` a passa a `Cumprida` (uma única vez). |
| RN04 | `/api/users*` só para o Coordenador; nunca se remove o último Coordenador activo; alterar perfil/estado/palavra-passe termina as sessões do utilizador. |
| RN05 | A Direcção só tem `GET`. |
| RN06 | O Funcionário não acede a utilizadores nem a relatórios. |
| RN07 | Encarregados, contactos e reuniões são escritos apenas pelo Coordenador; um contacto exige encarregado associado ao aluno. |
| RN08 | `testemunhas` e `intervenientes` são texto livre (professores não têm conta). |

### Notificações e prazos

O "Tempo" (`services/scheduler.service.js`) verifica as medidas no arranque e a cada `DEADLINE_CHECK_MINUTES`.
- `Por cumprir` com `0 ≤ dias restantes ≤ REMINDER_DAYS` → `lembrete`; prazo ultrapassado → `vencida`.
- Medidas `Cumprida` são ignoradas. Há no máximo **uma** notificação por (utilizador, medida, tipo).
- Destinatários: Coordenadores activos e o utilizador que registou a medida (exceto Direcção).
- Todas ficam em `database.json`. Não há envio por SMS ou email.
- Cada medida devolve também `situacao` (`no_prazo | proxima_do_prazo | vencida | cumprida`), `vencida` e `diasRestantes` (calculados, não persistidos).

## Decisões de interpretação

- **Leitura para todos os perfis** em turnos, cursos, classes, encarregados, contactos e reuniões: são dados que já aparecem no histórico individual, que os três perfis consultam. A escrita segue as regras RN04–RN07.
- **Estrutura base** (turnos, cursos, classes) é criada só pelo Coordenador; **turmas** também pelo Funcionário (RN06).
- **Sessões em memória**: reiniciar o servidor exige novo login. Expiram ao fim de 8 h (duração máxima) ou 2 h sem actividade; os valores estão em `config/config.js`.
- O servidor deve ficar atrás de HTTPS em produção (`COOKIE_SECURE=true`).
