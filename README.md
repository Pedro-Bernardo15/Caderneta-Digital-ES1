# Caderneta Digital do Coordenador de Turno

Projecto integrador de **Engenharia de Software I — Lab #02 (Métodos ágeis com Scrum, Kanban, Git e GitHub)**, ISPTEC, 2026/2027.

- **Grupo:** 06
- **Turma:** M3
- **Membros:** `Pedro Bernardo, David De Brito, Faustino Marcos, Guilherme Mota`
- **Repositório:** `https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1.git`
- **Quadro Kanban (GitHub Projects):** [Caderneta Digital — Grupo 06](https://github.com/users/Pedro-Bernardo15/projects/3)
- **Aplicação:** corre localmente a partir de `sistema/backend` (porta 3000) e `sistema/Frontend` (porta 3001); ver «Documentação técnica». Não está publicada.
- **Relatório final:** [`docs/relatorio-final.md`](docs/relatorio-final.md) · [`ES1_M3_LAB02_G06.pdf`](ES1_M3_LAB02_G06.pdf)

Este repositório contém os resultados das **actividades 1 a 14** do laboratório. As actividades 1 a 8 estão no ficheiro [`processo.md`](processo.md), conforme pedido no guia; as actividades 9 a 14 estão nas secções seguintes deste `README.md`:



- **Actividade 1 — Manifesto Ágil:** secção [“Valores do grupo”](processo.md#valores-do-grupo-actividade-1).
- **Actividade 2 — Responsabilidades no Scrum:** secção [“Equipa”](processo.md#equipa-actividade-2).
- **Actividade 3 — Eventos adaptados à sprint:** secção [“(Actividade 3)”](processo.md#actividade-3).
- **Actividade 4 — Artefactos e compromissos:** secção [“Objectivo do Produto e Definição de Pronto”](processo.md#objectivo-do-produto-e-definição-de-pronto-actividade-4).
- **Actividade 5 — Práticas do Kanban no quadro:** secção [“Regras do quadro”](processo.md#regras-do-quadro-actividade-5).
- **Actividade 6 — O que diz a investigação sobre o Kanban:** secção [“Desafio a vigiar”](processo.md#desafio-a-vigiar-actividade-6).
- **Actividade 7 — Scrum e Kanban em conjunto:** secção [“Como combinamos o Scrum e o Kanban”](processo.md#como-combinamos-o-scrum-e-o-kanban-actividade-7).
- **Actividade 8 — Verificação da inteligência artificial:** secção [“Regras de uso da IA”](processo.md#regras-de-uso-da-ia-actividade-8).

## Actividade 9 — Repositório e quadro

O repositório e o quadro estão configurados para o trabalho das cinco sprints. A tabela regista o estado de cada requisito e a ligação que o comprova.

| Requisito | Como está cumprido | Evidência |
|---|---|---|
| Repositório público | Visibilidade `public`, ramo principal `main`. | [Repositório](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1) |
| README com nome, turma, membros e links | Este ficheiro, com repositório, quadro e etiqueta da Sprint 1. | — |
| Todos os membros como colaboradores | `Pedro-Bernardo15` (administrador), `DAVID-947` e `Fmarcos2023` (escrita) e `Mota35` (convite para escrita pendente desde 27/11/2026; só conta como colaborador depois de aceite). | [Colaboradores](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/settings/access) |
| Quadro ligado ao repositório e público | Projecto `Caderneta Digital — Grupo 06`, ligado ao repositório, com as cinco colunas do fluxo: **Pendências → Pronto para iniciar → Em curso → Em revisão → Concluído**. | [Quadro](https://github.com/users/Pedro-Bernardo15/projects/3) |
| Campo de iteração com as cinco sprints e datas | Campo `Iteration` com as datas abaixo. As issues #1–#5 e #11–#15 estão na Sprint 1; as #6–#10 estão por atribuir. | [Vista «Lista do Produto»](https://github.com/users/Pedro-Bernardo15/projects/3/views/3) |
| Vista «Lista do produto» | Todas as issues ordenadas por prioridade. | [`views/3`](https://github.com/users/Pedro-Bernardo15/projects/3/views/3) |
| Vista «Sprint actual» | Filtro `Sprint:@current`, só com as issues da sprint em curso. | [Vistas do quadro](https://github.com/users/Pedro-Bernardo15/projects/3/views) |
| `judsonp` com permissão de escrita | Estado do convite por confirmar; não foi possível verificar a aceitação. | [Acesso ao projecto](https://github.com/users/Pedro-Bernardo15/projects/3/settings/access) |
| Quadro aberto em janela anónima | Verificado: o quadro abre sem sessão iniciada. | — |

### Campo de iteração

| Sprint | Datas |
|---|---|
| Sprint 1 | 24 a 27 de Novembro de 2026 |
| Sprint 2 | 28 de Novembro a 1 de Dezembro de 2026 |
| Sprint 3 | 2 a 5 de Dezembro de 2026 |
| Sprint 4 | 6 a 9 de Dezembro de 2026 |
| Sprint 5 | 10 a 13 de Dezembro de 2026 |

**Imagens para o relatório:** as capturas reais da aplicação estão em [`docs/capturas/`](docs/capturas/) e são usadas no [`docs/relatorio-final.md`](docs/relatorio-final.md).

## Actividade 10 — Lista do produto e casos de uso

- [Documento de requisitos — actores, perfis, requisitos funcionais e não funcionais](docs/requisitos.md)
- [Diagrama de casos de uso](docs/casos-de-uso.md)
- [Lista de issues](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues)
- [Issues do produto mínimo (etiqueta `MVP`)](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues?q=is%3Aissue+label%3AMVP)

As histórias de utilizador estão escritas nas issues #1–#10, com critérios de aceitação. As issues #1–#5 têm a etiqueta `MVP`; a ordem e a justificação estão no documento de requisitos.

Os requisitos, os actores e os casos de uso seguem o modelo do **Lab #03 — Requisitos e casos de uso**:

- **Requisitos funcionais (RF01–RF15)** na forma «O sistema deve permitir que…», com a coluna **«De onde veio»** a citar o enunciado do Lab #02.
- **Requisitos não funcionais (RNF01–RNF09)** classificados nas três famílias — **De produto**, **Organizacional** e **Externo** — e cada um com uma medida de verificação.
- **Regras de negócio (RN01–RN08)** numa secção própria, separadas dos requisitos não funcionais.
- **Actores com tipo** (humano, não humano e tempo); o Encarregado de Educação e o Professor são interessados, não actores, porque não têm acesso.
- **Casos de uso UC01–UC10** ao nível do objectivo do utilizador, com tabela de **expressões rejeitadas** e duas **especificações completas** (UC02 Registar ocorrência e UC03 Registar medida) pelos dez campos do Lab #03.
- **Rastreabilidade** RF → UC → RN/RNF → issue.

## Actividade 11 — Ramos, pedidos de integração e revisão de código

O grupo usou um ramo por assunto e pedidos de integração para a `main`, com `Closes #n` no corpo. Dos **18 pedidos** (#16–#33), **16 foram integrados** e **2 foram encerrados sem integração** (#26 e #28). A lista completa, com datas e comentários, está no relatório final, secção 6.3.

| Membro | Pedidos de integração |
|---|---|
| **Pedro Bernardo** (`Pedro-Bernardo15`) | #16 aplicação da Sprint 1 · #17 processo da Parte I · #18 requisitos e casos de uso · #19 modelo de dados e protótipo · #20 registo da Sprint 1 · #21 ajustes finais · #22 evidências finais · #23 README · #24 versão limpa · #27 coerência da Sprint 2 · #29 tabela da Sprint 2 · #30 registo da Sprint 3. |
| **David De Brito** (`DAVID-947`) | #25 lista do produto e casos de uso (integrado) · #26 alinhamento da Sprint 2 (encerrado sem integração) · #28 alinhamento da Sprint 2 (encerrado sem integração, redundante com o #29) · #31 capa institucional do relatório final (integrado) · #32 correcção dos 7 erros verificados no sistema (integrado) · #33 botão para remover aluno da ocorrência (integrado). |
| **Faustino Marcos** (`Fmarcos2023`) | Sem pedidos próprios; contribuiu com commits directos na Sprint 4. |
| **Guilherme Mota** (`Mota35`) | Sem pedidos próprios; a base da aplicação foi integrada por commits directos. |

**Revisões.** O #25, o #31, o #32 e o #33 têm revisão registada de outro membro (`Pedro-Bernardo15`): «Verificação feita e validada pelo grupo» (#25), «Actualização na capa do relatório» (#31), «Erros do sistema corrigidos» (#32) e aprovação sem comentário no #33; no #25, a resposta de David De Brito a explicar as correcções (`76421f7`) está registada antes dessa revisão formal. Os #16–#23 foram revistos pelo próprio autor — uma revisão fraca, sem segundo par. Os #24, #26, #27, #28, #29 e #30 não têm revisão registada. **Oito dos doze pedidos de Pedro Bernardo foram auto-revistos**, pelo que a Definição de Pronto só foi cumprida em parte.

**Classificação dos comentários.** Foram analisados os doze comentários disponíveis: nove de verificação/conformidade (incluindo os dos PRs #31 e #32), um de solução alternativa/melhoria, um de defeito/omissão, três de processo (alguns acumulados com verificação) e um de partilha de conhecimento. Não houve comentários em linha sobre código; todos foram comentários gerais no pedido. O padrão confirma a conclusão de Bacchelli e Bird (2013) de que a revisão moderna é leve e produz poucos defeitos, mas fica abaixo do estudo nos pedidos sem segundo revisor. A melhoria para o futuro é **um revisor diferente do autor em todos os pedidos**.

**Evidências:** [`pull-requests-final.png`](docs/evidencias/pull-requests-final.png) (lista no fecho), [`pr-16-revisao-recorte.png`](docs/evidencias/pr-16-revisao-recorte.png) (auto-revisão) e [`pr-25-revisao-recorte.png`](docs/evidencias/pr-25-revisao-recorte.png) (revisão por outro membro).

## Actividade 12 — Execução das sprints, incremento e produto mínimo

**O que foi entregue:** uma aplicação executável da Caderneta Digital, com backend Node.js sem dependências, frontend estático e dados fictícios.

| Elemento | Estado | Evidência |
|---|---|---|
| Produto mínimo (#1–#5) | Implementado e coberto por testes | Autenticação, turmas/alunos, ocorrências multi-aluno, medidas com prazo e histórico individual |
| Extensões (#6–#10) | Implementadas e cobertas por testes | Encarregados/contactos, reuniões, relatórios, notificações/lembretes e gestão de utilizadores |
| Backend | 45 rotas REST, 3 352 linhas de JavaScript | `sistema/backend/routes/`, `controllers/`, `services/` |
| Frontend | 15 páginas autenticadas + login, 5 525 linhas de JS/CSS/HTML | `sistema/Frontend/pages/` |
| Perfis | Coordenador, Direcção e Funcionário | `sistema/backend/config/permissions.js` |
| Base de dados | Ficheiro JSON local ou Supabase/Postgres | `sistema/backend/db/`, [`docs/modelo-de-dados.md`](docs/modelo-de-dados.md) |
| Testes | **94 testes, 94 aprovados** (`node --test`) | `sistema/backend/tests/` |
| Acessibilidade | **100 % Lighthouse** nas páginas revistas | [`docs/capturas/`](docs/capturas/), relatório final |
| Dados | Apenas fictícios (Lei n.º 22/11) | `sistema/backend/services/seed.service.js` |

**Definição de Pronto aplicada:** código integrado na `main`, testes a passar, documentação actualizada, revisão de acessibilidade e dados fictícios. As cinco issues de produto foram fechadas com comentário de evidência.

**Capturas reais da aplicação:** [`docs/capturas/`](docs/capturas/) — login, dashboard, turmas, alunos, ocorrências, medidas, relatórios, utilizadores, encarregados e notificações.

### Sprints e eventos

| Sprint | Datas | Objectivo | Issues de produto | Incremento | Revisão | Retrospectiva |
|---|---|---|---|---|---|---|
| 1 | 24–27/11/2026 | Protótipo com os cinco módulos mínimos | #1–#5 | Aplicação na etiqueta `sprint-1` | Assinalada nos PRs; sem acta no ficheiro | Reconstruída (sem acta) |
| 2 | 28/11–1/12/2026 | Encarregados, reuniões e relatórios | #6–#8 planeadas | **Nenhum** | Não | Reconstruída |
| 3 | 2–5/12/2026 | Fechar #6 e #7 | #6, #7 | **Nenhum** | Não | Reconstruída |
| 4 | 6–9/12/2026 | Iniciar a aplicação real; #8 e #9 | #8, #9 | Documentação + esqueleto de frontend | Parcial | Reconstruída |
| 5 | 10–13/12/2026 | Consolidar a aplicação e fechar #6–#10 | #6–#10 | Aplicação completa, testada e documentada | Sim (aplicação local; sem acta formal) | Reconstruída |

**Registos completos:** [`sprint-1.md`](sprints/sprint-1.md), [`sprint-2.md`](sprints/sprint-2.md), [`sprint-3.md`](sprints/sprint-3.md), [`sprint-4.md`](sprints/sprint-4.md) e [`sprint-5.md`](sprints/sprint-5.md).

### Eventos e adaptação

O grupo adaptou a duração dos eventos a quatro dias de sprint simulada: planeamento de 45 min, reunião diária escrita de 13 min, revisão de 37 min e retrospectiva de 30 min. A justificação está na Actividade 3 do [`processo.md`](processo.md).

| Evento | O que devia acontecer | O que aconteceu de facto |
|---|---|---|
| Planeamento | Escolher o objectivo e a lista da sprint | Registado nas sprints 1 a 5, com datas e issues |
| Reunião diária | Registar plano e impedimentos no próprio dia | Só a Sprint 1 tem registo em tempo real; as restantes foram reconstruídas |
| Revisão | Demonstrar o incremento ao coordenador | Sprint 5 validada na aplicação local; Sprint 1 assinalada nos PRs, sem acta; 2, 3 e 4 não tinham incremento |
| Retrospectiva | Escolher uma melhoria concreta | Só a Sprint 5 tem retrospectiva escrita; as restantes foram reconstruídas |

**Limitação assumida:** a falta de actas diárias nas sprints 2 a 4 é uma falha de processo. Ficou registada nas próprias sprints e no relatório final; não foi escondida nem inventada.

### Issues e pedidos de integração

- Issues de produto: #1–#10, todas fechadas.
- Issues de apoio: #11–#15, fechadas na Sprint 1.
- Pedidos de integração: #16–#33; o #28 ficou aberto e redundante, sendo encerrado no fecho (ver Actividade 14).
- Etiquetas Git: `sprint-1` (histórica), `sprint-4` em `83642f7` e `sprint-5` no commit final.
- As etiquetas `sprint-2` e `sprint-3` não chegaram a ser criadas. Fica registado como lacuna; os commits dessas sprints estão identificados por data nos respectivos ficheiros.

## Actividade 13 — Medidas de fluxo

As medidas foram calculadas a partir das datas reais dos commits e das issues, não por estimativa.

### Débito por sprint

| Sprint | Issues de produto fechadas | Issues de apoio fechadas | Commits | Dias com commits |
|---|---|---|---|---|
| 1 | 5 (#1–#5) | 5 (#11–#15) | 24 | — |
| 2 | 0 | 0 | 21 | — |
| 3 | 0 | 0 | 13 | 3 |
| 4 | 0 | 0 | 8 | 2 |
| 5 | 5 (#6–#10) | 0 | 9 | 3 |
| **Total** | **10** | **5** | **75** | — |

**Leitura:** o débito não é uniforme. As sprints 2, 3 e 4 produziram documentação e estrutura, mas nenhuma issue de produto fechada. A Sprint 5 concentra metade do produto porque acumulou a dívida das três sprints anteriores.

*Nota: a coluna «Commits» conta todos os commits do intervalo, incluindo os commits de integração (merge) dos PRs. Os 75 commits são os do trabalho das sprints (até `77163d9`); os commits de fecho, só de documentação e capturas, não entram nesta contagem.*

### Tempo de ciclo e lead time

| Issues | Criação | Fecho | Tempo de ciclo | Observação |
|---|---|---|---|---|
| #1–#5 | 27/11/2026, 20:52–20:53 | 27/11/2026, 20:54–20:56 | **< 1 dia** | As issues foram criadas e fechadas no mesmo intervalo; o valor não reflecte o trabalho real, que já estava feito. |
| #6–#10 | 27/11/2026, 20:52–20:53 | 12/12/2026 | **15 dias** | Valor real: as cinco atravessaram as sprints 2, 3 e 4 em aberto. |

**Lead time** é igual ao tempo de ciclo nesta versão, porque não houve uma coluna de espera separada do início do trabalho.

### Trabalho em curso (WIP) e limite

| Sprint | Issues abertas no fim | Limite definido | Cumprido? |
|---|---|---|---|
| 1 | 0 (produto) | 2 | Sim (WIP máximo 2) |
| 2 | 5 (#6–#10) | 2 | Não |
| 3 | 5 (#6–#10) | 2 | Não |
| 4 | 5 (#6–#10) | 2 | Não |
| 5 | 0 | 2 | Sim (fecho em bloco) |

**Leitura:** o limite de 2 só foi respeitado quando o trabalho estava a terminar. Nas sprints 2 a 4, a equipa manteve cinco itens abertos e avançou em documentação, o que explica a idade elevada dos itens.

### Idade do item mais antigo

| Data | Item mais antigo | Idade |
|---|---|---|
| 1/12/2026 (fim da S2) | #6–#10 | 4 dias |
| 5/12/2026 (fim da S3) | #6–#10 | 8 dias |
| 9/12/2026 (fim da S4) | #6–#10 | 12 dias |
| 12/12/2026 (fecho) | #6–#10 | 15 dias |

**Leitura:** a idade cresceu de forma monótona durante três sprints. É o indicador mais claro de que o trabalho de produto não estava a ser puxado; só a decisão de consolidar a aplicação na Sprint 5 travou a tendência.

### Interpretação para a retrospectiva

- **O que o fluxo mostra:** a equipa fechou muito trabalho documental, mas manteve o produto parado. O WIP acima do limite e a idade crescente explicam o atraso.
- **O que mudou na Sprint 5:** uma única aplicação, cinco issues fechadas em bloco, testes a passar e uma revisão de acessibilidade. O débito subiu de 0 para 5.
- **O que fica como melhoria:** limitar o trabalho a duas issues em curso e fechar antes de abrir novas; manter o registo diário no próprio dia.

## Actividade 14 — Fecho, rastreabilidade e reflexão final

### Rastreabilidade

A cadeia completa está documentada em [`docs/requisitos.md`](docs/requisitos.md) e [`docs/casos-de-uso.md`](docs/casos-de-uso.md):

`RF` → `UC` → `RN/RNF` → `issue` → `commit` → `teste`

Exemplo: **RF05/RF06** → **UC02 Registar ocorrência** → **RN01, RNF01–RNF04** → **issue #3** → rotas `POST /api/occurrences` → `tests/occurrences.test.js`.

| RF | Caso de uso | Issue | Implementação | Teste |
|---|---|---|---|---|
| RF01, RF02 | Pré-condição | #1 | `routes/auth.routes.js`, `services/auth.service.js` | `auth.test.js` |
| RF03, RF04 | UC01 | #2 | `academic.service.js`, `student.service.js` | `academic.test.js` |
| RF05, RF06 | UC02 | #3 | `occurrence.service.js` | `occurrences.test.js` |
| RF07, RF08 | UC03, UC04 | #4 | `measure.service.js` | `measures.test.js` |
| RF09 | UC05 | #5 | `history.service.js` | `history.test.js` |
| RF10, RF11 | UC06 | #6 | `guardian.service.js`, `contact.service.js` | `guardians.test.js` |
| RF12 | UC07 | #7 | `meeting.service.js` | `guardians.test.js` |
| RF13 | UC09 | #9 | `notification.service.js`, `scheduler.service.js` | `notifications.test.js` |
| RF14 | UC08 | #8 | `report.service.js` | `reports.test.js` |
| RF15 | UC10 | #10 | `user.service.js` | `users.test.js` |

### Fecho do repositório e do quadro

| Item | Estado |
|---|---|
| `main` | Todos os commits integrados; árvore limpa no fecho |
| Issues #1–#15 | Fechadas |
| Issues #6–#10 | Fechadas em 12/12 com comentário de evidência (#9 com ressalva do canal externo) |
| PR #28 | Encerrado por redundância (o #29 já integrou a correcção) |
| Etiquetas `sprint-4` e `sprint-5` | Criadas e publicadas |
| Etiquetas `sprint-2` e `sprint-3` | **Não criadas** — lacuna assumida |
| Cartões do GitHub Projects | **Não actualizados** — a API não tem âmbito `project`; fica como lacuna |

### Reflexão final

O plano da Sprint 1 era um protótipo com os cinco módulos mínimos; a entrega da Sprint 5 tem esses cinco módulos e mais cinco extensões, 45 rotas, 15 páginas autenticadas, três perfis e 94 testes aprovados. O que mudou não foi o âmbito, foi o **momento** em que o produto foi construído: as sprints 2, 3 e 4 produziram documentação e estrutura, mas nenhuma issue de produto fechada, e a aplicação final só apareceu quando o grupo consolidou uma única base.

O Scrum deu cadência e um momento para decidir; o Kanban mostrou, com números, o que estava a travar. O WIP de 5 contra um limite de 2 e a idade crescente das issues foram o sinal mais claro de que o trabalho não estava a ser puxado. As sprints 2 a 4 não produziram incremento, as dailies foram reconstruídas e as etiquetas `sprint-2` e `sprint-3` nunca foram criadas. A revisão de código também ficou aquém: oito dos doze pedidos de Pedro Bernardo foram auto-revistos.

A lição mais concreta é **menos trabalho em curso, mais trabalho terminado**. Para o futuro, o grupo deve planear pela capacidade real, limitar a duas issues em curso, fechar antes de abrir e garantir um revisor diferente do autor em todos os pedidos. A inteligência artificial ajudou a redigir, a rever e a sugerir testes, mas foi tratada como ferramenta: todas as afirmações foram confirmadas nas fontes e o código foi lido, executado e revisto antes da integração. A responsabilidade final é humana.

### Relatório final

- Markdown: [`docs/relatorio-final.md`](docs/relatorio-final.md)
- PDF: [`ES1_M3_LAB02_G06.pdf`](ES1_M3_LAB02_G06.pdf)
- Entrega: até **13/12/2026, 23h59**, para `judson.paiva@isptec.co.ao`, com o assunto `[ES1][M3][LAB02] Relatório - Caderneta Digital`.

As limitações completas estão na secção 10 do [relatório final](docs/relatorio-final.md#101-limitações-assumidas) e no [Anexo A](docs/processo-e-evidencias.md#10-limitações-e-lacunas).

## Registos das sprints

- [Sprint 1 — 24 a 27 de Novembro de 2026](sprints/sprint-1.md)
- [Sprint 2 — 28 de Novembro a 1 de Dezembro de 2026](sprints/sprint-2.md)
- [Sprint 3 — 2 a 5 de Dezembro de 2026](sprints/sprint-3.md)
- [Sprint 4 — 6 a 9 de Dezembro de 2026](sprints/sprint-4.md)
- [Sprint 5 — 10 a 13 de Dezembro de 2026](sprints/sprint-5.md)

## Entrega

- [Relatório final](docs/relatorio-final.md) · [`ES1_M3_LAB02_G06.pdf`](ES1_M3_LAB02_G06.pdf)
- [Anexo A — Evidências: repositório, commits, issues, PRs, etiquetas e testes](docs/processo-e-evidencias.md)
- [Capturas da aplicação](docs/capturas/)

## Documentação técnica

**Pré-requisitos:** Node.js 18 ou superior (testado com Node.js 24). O projecto não tem dependências externas, por isso **não é necessário `npm install`**.

1. **Backend** (API REST na porta 3000):

   ```bash
   cd sistema/backend
   npm start          # http://127.0.0.1:3000
   ```

   No primeiro arranque é criado `data/database.json` com as contas de demonstração e dados escolares fictícios. Para arrancar sem esses dados, usar `SEED_DEMO_DATA=false` (num servidor publicado esses dados fictícios não são criados). As variáveis de ambiente opcionais estão em [`sistema/backend/.env.example`](sistema/backend/.env.example); a publicação online está descrita em [`sistema/backend/DEPLOY.md`](sistema/backend/DEPLOY.md).

2. **Frontend** (servidor estático na porta 3001), noutro terminal:

   ```bash
   cd sistema/Frontend
   node serve.mjs     # http://localhost:3001
   ```

   O CORS do backend já autoriza `localhost:3001` por predefinição. Abrir `http://localhost:3001` no navegador.

3. **Contas de demonstração** (dados fictícios):

   | Perfil | Utilizador | Palavra-passe |
   |---|---|---|
   | Coordenador de Turno | `coordenador` | `Coord#2026` |
   | Direcção | `direcao` | `Direcao#2026` |
   | Funcionário | `funcionario` | `Func#2026` |

4. **Testes automatizados:**

   ```bash
   cd sistema/backend
   npm test           # ou: node --test
   ```

5. **Estrutura e modelo de dados:** a organização do backend está em [`sistema/backend/README.md`](sistema/backend/README.md); o modelo de dados (colecções, campos e relações) está em [`docs/modelo-de-dados.md`](docs/modelo-de-dados.md).

## Manual do utilizador

A aplicação abre no ecrã de início de sessão. Depois de autenticado, o menu lateral mostra apenas as secções permitidas ao perfil; a sessão dura 8 horas e termina com «Terminar sessão».

| Perfil | Pode fazer |
|---|---|
| **Coordenador de Turno** | Tudo: estrutura académica, turmas, alunos, ocorrências, medidas, encarregados, contactos, reuniões, notificações, relatórios e utilizadores. |
| **Direcção** | Consultar todos os dados, históricos e relatórios; não cria nem altera registos e não gere utilizadores. |
| **Funcionário** | Consultar turmas, alunos, o histórico operacional (ocorrências e medidas) e as suas notificações; registar e acompanhar ocorrências e medidas. Não cria nem altera turmas/alunos, não acede a utilizadores, relatórios, encarregados, contactos ou reuniões. |

Fluxos principais:

1. **Turmas e estrutura** — em «Turmas», criar turnos, cursos, classes e turmas; consultar a composição de cada turma.
2. **Alunos** — em «Alunos», registar um aluno (nome, processo, nascimento, género, turma) ou usar «Editar» para alterar os dados; a ficha do aluno reúne ocorrências e medidas e, para o Coordenador e a Direcção, também encarregados, contactos e reuniões.
3. **Ocorrências** — em «Ocorrências», registar o título, a data, a gravidade, a descrição e **vários alunos activos** (alunos inactivos ou transferidos mantêm o histórico, mas não podem receber novas ocorrências); indicar testemunhas e intervenientes em texto livre.
4. **Medidas** — na ocorrência, aplicar uma medida a um aluno com prazo; em «Medidas», marcar «Cumprida» quando for cumprida. As medidas por cumprir, próximas do prazo e vencidas aparecem no dashboard.
5. **Encarregados, contactos e reuniões** — o Coordenador cria um encarregado e associa-o ao aluno com parentesco, registra contactos e agenda/actualiza reuniões; o Coordenador e a Direcção consultam estes dados, que não são mostrados ao Funcionário.
6. **Notificações e relatórios** — o sino mostra as notificações não lidas; «Relatórios» apresenta ocorrências por turma/gravidade e o estado das medidas (Coordenador e Direcção).
7. **Utilizadores** — o Coordenador cria contas, altera perfil/estado e repõe palavras-passe (por segurança, não pode desactivar nem alterar o perfil da sua própria conta).

A interface foi verificada com teclado, etiquetas em todos os campos, mensagens de erro que explicam o que corrigir e contraste suficiente; inclui regras responsivas para ecrãs de computador e telemóvel (360 px a 1366 px).

## Relatório de testes

**Testes automatizados do backend** — `cd sistema/backend && npm test` (ou `node --test`). Última execução: **13/12/2026, 94 testes, 94 aprovados, 0 falhas, 11,7 s**, em 13 ficheiros de teste. Cobrem:

- autenticação, sessões por cookie, logout e bloqueio após tentativas falhadas;
- palavras-passe (`scrypt` com salt) e validação de datas;
- matriz de acessos: Coordenador, Direcção (só leitura) e Funcionário (RN04–RN07);
- CRUD e validação de utilizadores, alunos, turmas, ocorrências, medidas, encarregados, contactos, reuniões e notificações;
- regras de negócio RN01–RN08, incluindo ocorrências multi-aluno, prazos e transição única da medida;
- relatórios e indicadores, paginação, router, cookies e erros HTTP.

**Testes manuais no navegador** — fluxos executados com dados fictícios: criar turma; criar e editar aluno (Coordenador); registar ocorrência com vários alunos, testemunhas e intervenientes; aplicar medida e marcá-la como cumprida; criar encarregado e associá-lo; registar contacto; agendar reunião; criar/editar utilizador; marcar notificação como lida. Foram também validados os três perfis (navegação, acções permitidas e redireccionamentos) e a paginação das listas, incluindo a confirmação de que o Funcionário só consulta turmas/alunos, regista ocorrências/medidas e não vê encarregados, contactos ou reuniões.

**Acessibilidade** — auditoria Lighthouse (WCAG 2.2) às 16 páginas da aplicação (início de sessão + 15 páginas autenticadas): **100 % de acessibilidade em todas**, sem falhas de contraste, etiquetas, nomes acessíveis, cabeçalhos de tabela, ordem de títulos ou landmark principal. Os diálogos têm foco inicial, foco contido e devolvem o foco ao elemento que os abriu.

**Limitações conhecidas** — não há testes E2E automatizados do frontend (a validação é manual e com Lighthouse); a persistência local é um ficheiro JSON; as notificações são apenas dentro da aplicação (o grupo rejeitou SMS/e-mail, com justificação no `processo.md`); não há edição/eliminação de turnos, cursos, classes ou turmas (RF03 pede criar/listar/consultar); os encarregados não têm conta de acesso; o bloqueio de tentativas de login fica em memória por instância em ambiente serverless.

## Fontes consultadas

- BECK, K. et al. *Manifesto for Agile Software Development* e *Principles behind the Agile Manifesto* (2001). agilemanifesto.org.
- SCHWABER, K.; SUTHERLAND, J. *The Scrum Guide* (2020), secções “Scrum Team”, “Scrum Events” e “Scrum Artifacts”. scrumguides.org.
- *The Kanban Guide for Scrum Teams* (Scrum.org) e *The Kanban Guide* (2025.5), secções “Kanban Practices” e “Flow Metrics”. kanbanguides.org.
- GitHub Docs: “Customizing the board layout”, “About iteration fields”, “Managing your views” e “Managing access to your projects”. docs.github.com.
- AHMAD, M. O.; MARKKULA, J.; OIVO, M. “Kanban in software development: A systematic literature review”. In: *39th Euromicro Conference on Software Engineering and Advanced Applications (SEAA)*, 2013, pp. 9–16. DOI: 10.1109/SEAA.2013.28.
- SOMMERVILLE, I. *Software Engineering*. 10.ª ed. Harlow: Pearson, 2016.
- PRESSMAN, R. S.; MAXIM, B. R. *Software Engineering: A Practitioner's Approach*. 9.ª ed. Nova Iorque: McGraw-Hill Education, 2020.
- WIEGERS, K.; BEATTY, J. *Software Requirements*. 3.ª ed. Redmond: Microsoft Press, 2013.
- COCKBURN, A. *Writing Effective Use Cases*. Boston: Addison-Wesley, 2001.
- LARMAN, C. *Applying UML and Patterns*. 3.ª ed. Upper Saddle River: Prentice Hall, 2004.
- OMG. *Unified Modeling Language (UML), version 2.5.1*. Object Management Group, 2017.
- ANGOLA. Lei n.º 22/11, de 17 de Junho: Lei da Protecção de Dados Pessoais.
- NIELSEN, J. *10 Usability Heuristics for User Interface Design*. nngroup.com. W3C. *Web Content Accessibility Guidelines (WCAG) 2.2*. w3.org/TR/WCAG22.
