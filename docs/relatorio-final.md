# Caderneta Digital do Coordenador de Turno

## Relatório final — Lab #02

**Engenharia de Software I · Turma M3 · Grupo S/N**

**Membros:** Pedro Bernardo · David De Brito · Faustino Marcos · Guilherme Mota

**Repositório:** <https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1>

**Quadro Kanban:** <https://github.com/users/Pedro-Bernardo15/projects/3>

**Data:** 12 de Dezembro de 2026

**Entrega:** `ES1_M3_LAB02_Grupo.pdf` — até 13/12/2026, 23h59, para `judson.paiva@isptec.co.ao`, assunto `[ES1][M3][LAB02] Relatório - Caderneta Digital`.

---

## Resumo executivo

A Caderneta Digital é uma aplicação web para o coordenador de turno registar ocorrências escolares, aplicar medidas com prazo, acompanhar o seu cumprimento e consultar o histórico individual dos alunos. O trabalho seguiu Scrum para dar cadência às sprints e Kanban para tornar visível o fluxo de trabalho, com um quadro de cinco colunas e um limite de duas issues em curso.

O produto final tem **45 rotas REST**, **15 páginas autenticadas** e **três perfis** (Coordenador, Direcção e Funcionário), com **92 testes automatizados aprovados**, autenticação por cookie `HttpOnly`, palavras-passe com `scrypt` e salt, dados fictícios e uma auditoria de acessibilidade Lighthouse de **100 %** nas páginas revistas. As dez issues de produto (#1–#10) estão fechadas e as cinco de produto que faltavam (#6–#10) foram entregues na Sprint 5.

O processo teve uma falha clara: as sprints 2, 3 e 4 não produziram incremento de produto. As cinco issues de produto estiveram abertas **15 dias** e o WIP real esteve quase sempre em 5, contra um limite de 2. O relatório não esconde essa lacuna; mostra-a com os dados do repositório e explica a decisão que a resolveu — consolidar uma única aplicação na Sprint 5 e fechar as cinco issues em bloco.

---

## 1. Introdução

### 1.1 Contexto

O coordenador de turno de uma escola acompanha situações disciplinares que envolvem vários alunos, aplica medidas com prazo e precisa de justificar o seguimento ao longo do tempo. Quando o registo está disperso por papéis, perde-se o histórico e não se sabe se uma medida foi cumprida.

O enunciado do Lab #02 pede uma aplicação que resolva esse problema e, ao mesmo tempo, um processo de engenharia de software baseado em métodos ágeis. Este relatório cobre as duas dimensões: o produto e o processo.

### 1.2 Objectivo

Entregar uma aplicação executável que permita:

1. autenticar utilizadores e distinguir perfis;
2. gerir turnos, cursos, classes, turmas e alunos;
3. registar ocorrências com vários alunos, testemunhas e intervenientes;
4. aplicar medidas com prazo e marcar o cumprimento;
5. consultar o histórico individual do aluno;
6. registar encarregados, contactos e reuniões;
7. consultar relatórios e notificações;
8. gerir utilizadores e perfis.

### 1.3 Âmbito e decisões

- A aplicação desenvolvida na Sprint 5 é a base da entrega. A versão da etiqueta `sprint-1` e o esqueleto de 9 de Dezembro ficam como evidência histórica.
- O perfil **Funcionário** é uma decisão do grupo, não uma exigência literal do enunciado. Representa quem apoia o registo diário: lê turmas e alunos e registra ocorrências e medidas, mas não cria nem edita turmas/alunos.
- Os dados são todos fictícios, em cumprimento da Lei n.º 22/11.
- O envio de notificações por SMS ou correio foi rejeitado por falta de credenciais; ficaram as notificações dentro da aplicação.

---

## 2. Método de trabalho

### 2.1 Scrum e Kanban em conjunto

O Scrum deu a cadência: cinco sprints de quatro dias simulados, com planeamento, reunião diária, revisão e retrospectiva. O Kanban deu visibilidade: cinco colunas (**Pendências → Pronto para iniciar → Em curso → Em revisão → Concluído**), políticas explícitas e um limite de **2 itens em «Em curso»**.

O quadro está ligado ao repositório e tem duas vistas: a lista do produto, ordenada por prioridade, e a sprint actual, filtrada por `Iteration`.

### 2.2 Responsabilidades

| Membro | Responsabilidade |
|---|---|
| Pedro Bernardo | Product Owner — prioriza a lista do produto e representa o coordenador de turno |
| David De Brito | Scrum Master — garante os eventos, remove impedimentos e acompanha o fluxo |
| Guilherme Mota | Developer — aplicação, backend e frontend |
| Faustino Marcos | Developer — requisitos, frontend e verificação |

### 2.3 Eventos adaptados

Planeamento de 45 min, reunião diária escrita de 13 min, revisão de 37 min e retrospectiva de 30 min. A adaptação está justificada na Actividade 3 do [`processo.md`](../processo.md).

### 2.4 Artefactos e Definição de Pronto

- **Lista do produto:** issues #1–#10, ordenadas por prioridade.
- **Lista da sprint:** issues escolhidas em cada planeamento.
- **Incremento:** aplicação integrada na `main`, com testes a passar.
- **Definição de Pronto:** código integrado, testes aprovados, documentação actualizada, revisão de acessibilidade e dados fictícios.

### 2.5 Uso de inteligência artificial

A IA foi usada como apoio, nunca como fonte. As regras estão na Actividade 8 do [`processo.md`](../processo.md): verificar toda a afirmação numa fonte oficial, registar ferramenta/data/pergunta, compreender o código integrado, não executar acções no GitHub em nome de outra pessoa e manter dados pessoais fora das ferramentas.

Uma experiência concreta foi registada: a resposta de uma ferramenta de IA sobre Scrum continha um termo desactualizado («papéis»), uma regra de duração que o Guia não estabelece (2–4 semanas), a omissão do Product Goal e a apresentação da Sprint como evento isolado. A divergência foi corrigida com o Scrum Guide 2020, o que confirma a regra: a fonte prevalece.

---

## 3. Requisitos e casos de uso

### 3.1 Actores

| Actor | Tipo | Acesso |
|---|---|---|
| Coordenador de Turno | Humano | Completo |
| Direcção | Humano | Só leitura, incluindo relatórios |
| Funcionário | Humano | Lê turmas/alunos e o histórico operacional; registra ocorrências e medidas; não lê encarregados, contactos ou reuniões |
| Tempo | Não humano | Acciona prazos e geração de lembretes |

O Encarregado de Educação e o Professor são **interessados**, não actores: não têm acesso ao sistema nesta versão.

### 3.2 Requisitos

- **15 requisitos funcionais (RF01–RF15)**, escritos na forma «O sistema deve permitir que…», com a origem.
- **9 requisitos não funcionais (RNF01–RNF09)**, classificados em De produto, Organizacional e Externo, cada um com medida de verificação.
- **8 regras de negócio (RN01–RN08)**, separadas dos requisitos não funcionais.
- **10 casos de uso (UC01–UC10)**, ao nível do objectivo do utilizador, com duas especificações completas (UC02 Registar ocorrência e UC03 Registar medida).

A documentação completa está em [`docs/requisitos.md`](requisitos.md) e [`docs/casos-de-uso.md`](casos-de-uso.md); o diagrama em [`docs/casos-de-uso.svg`](casos-de-uso.svg).

### 3.3 Rastreabilidade

Cada requisito liga a um caso de uso, a regras e a uma issue. Exemplo: **RF05/RF06 → UC02 → RN01 + RNF01–RNF04 → #3 → `POST /api/occurrences` → `occurrences.test.js`**. A tabela completa está na secção 9 e em [`docs/requisitos.md`](requisitos.md) §8.

---

## 4. O produto

### 4.1 Arquitectura

```text
sistema/
├── backend/   Node.js puro (http, crypto, fs, node:test) — 45 rotas REST
│   ├── routes/ controllers/ services/ middleware/ db/ utils/ tests/
│   └── data/database.json (local) ou Supabase/Postgres (online)
└── Frontend/  HTML, CSS e JavaScript sem build — 15 páginas + login
    ├── pages/ js/ css/ serve.mjs
```

O backend não tem dependências externas: usa apenas módulos nativos do Node.js. O frontend é servido por um pequeno servidor estático em `serve.mjs`. A comunicação é feita por `fetch` com cookies de sessão.

### 4.2 Modelo de dados

As colecções principais são: utilizadores, turnos, cursos, classes, turmas, alunos, ocorrências, medidas, encarregados, contactos, reuniões e notificações. As relações e as regras de integridade estão em [`docs/modelo-de-dados.md`](modelo-de-dados.md).

Regras centrais: uma ocorrência tem pelo menos um aluno (RN01); cada medida tem prazo (RN02); o estado da medida passa de «Por cumprir» para «Cumprida» uma única vez (RN03).

### 4.3 Segurança e permissões

- Sessões por cookie `HttpOnly` e `SameSite=Strict`.
- Palavras-passe guardadas com `crypto.scrypt` + salt.
- Bloqueio após tentativas de autenticação falhadas.
- Matriz única de acessos em `config/permissions.js`; todas as rotas protegidas a consultam.
- O histórico do aluno é filtrado pelo perfil: o Funcionário recebe ocorrências e medidas, mas não encarregados, contactos, reuniões nem os respectivos eventos de cronologia.

| Operação | Coordenador | Direcção | Funcionário |
|---|---|---|---|
| Ler dados escolares | Sim | Sim | Sim |
| Criar/editar turmas e alunos | Sim | Não | Não |
| Registar ocorrências e medidas | Sim | Não | Sim |
| Ler encarregados, contactos e reuniões | Sim | Sim | Não |
| Gerir encarregados, contactos e reuniões | Sim | Não | Não |
| Relatórios | Sim | Sim | Não |
| Utilizadores e perfis | Sim | Não | Não |

### 4.4 Interface e acessibilidade

A interface tem 15 páginas autenticadas e um ecrã de início de sessão. O menu lateral mostra apenas as secções permitidas ao perfil. Os formulários têm etiquetas em todos os campos, mensagens de erro que indicam o campo e a correcção, foco contido nos diálogos e navegação por teclado.

A auditoria Lighthouse às páginas revistas (turmas, alunos, ficha do aluno, ocorrências e medidas) deu **100 % de acessibilidade**. O layout foi verificado de 360 px a 1366 px.

### 4.5 Capturas

| | |
|---|---|
| ![Início de sessão](capturas/login.png) | ![Painel](capturas/dashboard.png) |
| Início de sessão | Painel |
| ![Turmas](capturas/turmas.png) | ![Alunos](capturas/alunos.png) |
| Turmas | Alunos |
| ![Ocorrências](capturas/ocorrencias.png) | ![Medidas](capturas/medidas.png) |
| Ocorrências | Medidas |
| ![Relatórios](capturas/relatorios.png) | ![Utilizadores](capturas/utilizadores.png) |
| Relatórios | Utilizadores |

---

## 5. Execução das sprints

### 5.1 Visão geral

| Sprint | Datas | Objectivo | Issues | Incremento | Estado |
|---|---|---|---|---|---|
| 1 | 24–27/11 | Protótipo com os cinco módulos mínimos | #1–#5 | Aplicação na etiqueta `sprint-1` | Concluída |
| 2 | 28/11–1/12 | Encarregados, reuniões e relatórios | #6–#8 | Nenhum | Sem incremento |
| 3 | 2–5/12 | Fechar #6 e #7 | #6, #7 | Nenhum | Sem incremento |
| 4 | 6–9/12 | Iniciar a aplicação real; #8 e #9 | #8, #9 | Documentação + esqueleto | Parcial |
| 5 | 10–13/12 | Consolidar a aplicação e fechar #6–#10 | #6–#10 | Aplicação completa | Concluída |

### 5.2 Sprint 1 — 24 a 27 de Novembro

Objectivo: protótipo com autenticação, turnos/turmas/alunos, ocorrências multi-aluno, medidas e histórico. As cinco issues de produto e as cinco de apoio foram fechadas. A versão executável ficou na etiqueta `sprint-1` (`0c754a5`).

A sprint cumpriu o objectivo de dar uma noção do produto, mas o protótipo não foi a base da entrega final.

### 5.3 Sprint 2 — 28 de Novembro a 1 de Dezembro

Objectivo: acrescentar encarregados, contactos, reuniões e relatórios. O planeamento escolheu #6, #7 e #8, mas nenhuma foi concluída. As reuniões diárias registam trabalho em curso, mas não houve commit de produto. A sprint terminou **sem incremento verificável**.

### 5.4 Sprint 3 — 2 a 5 de Dezembro

Objectivo: fechar #6 e #7. O trabalho foi todo documental — actividades 7 a 10, requisitos, casos de uso e correcções do registo da Sprint 2. Nenhuma issue de produto foi fechada. A sprint terminou **sem incremento de produto**.

### 5.5 Sprint 4 — 6 a 9 de Dezembro

Objectivo: iniciar a aplicação real e concluir #8 e #9. O grupo alinhou requisitos e casos de uso com o método do Lab #03 (8/12) e criou um esqueleto estático de frontend (9/12, `17e582b`). Não houve backend, base de dados nem testes. #8 e #9 transitaram para a Sprint 5.

**Retrospectiva:** a causa foi a dispersão por três bases e a falta de um ramo/PR por issue. Decidiu-se consolidar uma única aplicação na Sprint 5.

### 5.6 Sprint 5 — 10 a 13 de Dezembro

Objectivo: consolidar a aplicação e fechar #6–#10.

- **10/12:** Guilherme Mota integrou o backend (login e registo), a base de dados e o frontend (`afbd850`, `2b17186`, `ac68528`). A aplicação passou a ser a base da entrega.
- **11/12:** correcção da paginação, da edição de alunos e dos contactos (`1824622`); correcção de acessibilidade (`54954f7`); modelo de dados, manual e relatório de testes (`c171191`).
- **12/12:** redução das permissões do Funcionário (`77163d9`); suite **90/90**; smoke test dos três perfis; fecho das issues #6–#10.
- **13/12:** restrição do acesso a encarregados, contactos e reuniões, retirados do histórico do Funcionário e das rotas de leitura; suite **92/92**; entrega formal do PDF.

**Revisão:** os três perfis foram exercitados na aplicação local. O Funcionário recebeu 403 nas rotas de gestão e de acompanhamento e 200 nas de leitura/registo permitidas. A Direcção ficou só com leitura. O Coordenador manteve o acesso completo.

---

## 6. Actividades 11 a 14

O detalhe está nas secções 11 a 14 do [`README.md`](../README.md#actividade-11--incremento-de-produto-e-produto-mínimo) e a comprovação no [Anexo A — Evidências](processo-e-evidencias.md). Em resumo:

- **Actividade 11 — incremento:** aplicação executável com 45 rotas, 15 páginas, três perfis, 92 testes, acessibilidade e dados fictícios.
- **Actividade 12 — execução das sprints:** cinco registos de sprint, eventos adaptados, issues e PRs. Lacuna assumida: as dailies das sprints 2 a 4 foram reconstruídas.
- **Actividade 13 — medidas de fluxo:** débito, tempo de ciclo, WIP e idade do item, calculados com datas reais.
- **Actividade 14 — fecho:** rastreabilidade RF → UC → issue → commit → teste, etiquetas, fecho de issues e PR, relatório final.

---

## 7. Testes e qualidade

### 7.1 Testes automatizados

`cd sistema/backend && node --test`

| Métrica | Valor |
|---|---|
| Ficheiros de teste | 13 |
| Testes | **92** |
| Aprovados | **92** |
| Falhas | **0** |
| Duração | ≈ 10,7 s (13/12/2026) |

Cobrem autenticação, sessões, palavras-passe, datas, permissões, CRUD de todas as entidades, regras RN01–RN08, relatórios, notificações, paginação, router, cookies e erros HTTP.

### 7.2 Testes manuais

Fluxos executados com dados fictícios: criar turma; criar e editar aluno; registar ocorrência com vários alunos; aplicar medida e marcá-la como cumprida; criar encarregado e associá-lo; registar contacto; agendar reunião; criar/editar utilizador; marcar notificação como lida. Os três perfis foram validados, incluindo os redireccionamentos, a paginação e a confirmação de que o Funcionário não vê encarregados, contactos ou reuniões.

### 7.3 Acessibilidade

Auditoria Lighthouse (WCAG 2.2) às páginas revistas: **100 %** em turmas, alunos, ficha do aluno, ocorrências e medidas. Foram corrigidos contraste, cabeçalhos de tabela, nomes acessíveis e foco nos diálogos (`54954f7`).

### 7.4 Limitações de teste

Não há testes E2E automatizados do frontend. A validação é manual e com Lighthouse. A persistência local é um ficheiro JSON. O bloqueio de tentativas de login fica em memória por instância em ambiente serverless.

---

## 8. Medidas de fluxo

### 8.1 Débito por sprint

| Sprint | Issues de produto | Issues de apoio | Commits |
|---|---|---|---|
| 1 | 5 | 5 | 24 |
| 2 | 0 | 0 | 21 |
| 3 | 0 | 0 | 13 |
| 4 | 0 | 0 | 8 |
| 5 | 5 | 0 | 9 |
| **Total** | **10** | **5** | **75** |

Os 75 commits contam o trabalho das cinco sprints (até `77163d9`), incluindo os merges; os commits de fecho, só de documentação e capturas, ficam de fora.

### 8.2 Tempo de ciclo

| Issues | Criação | Fecho | Tempo de ciclo |
|---|---|---|---|
| #1–#5 | 27/11/2026 | 27/11/2026 | < 1 dia (criadas e fechadas no mesmo intervalo) |
| #6–#10 | 27/11/2026 | 12/12/2026 | **15 dias** |

### 8.3 WIP e idade

| Sprint | Issues abertas no fim | Limite | Idade do item mais antigo |
|---|---|---|---|
| 1 | 0 | 2 | — |
| 2 | 5 | 2 | 4 dias |
| 3 | 5 | 2 | 8 dias |
| 4 | 5 | 2 | 12 dias |
| 5 | 0 | 2 | 15 dias (no fecho) |

### 8.4 Interpretação

O fluxo mostra três sprints com muito trabalho documental e nenhum produto fechado. O WIP acima do limite e a idade crescente explicam o atraso. Na Sprint 5, a decisão de consolidar uma única aplicação e fechar as cinco issues em bloco mudou o resultado: o débito passou de 0 para 5 e a idade parou de crescer.

**Melhoria concreta:** planear a sprint pela capacidade real, limitar a duas issues em curso e integrar um PR por issue antes de abrir a seguinte.

---

## 9. Rastreabilidade

| RF | Caso de uso | Issue | Implementação | Teste |
|---|---|---|---|---|
| RF01, RF02 | Pré-condição | #1 | `auth.service.js` | `auth.test.js` |
| RF03, RF04 | UC01 | #2 | `academic.service.js`, `student.service.js` | `academic.test.js` |
| RF05, RF06 | UC02 | #3 | `occurrence.service.js` | `occurrences.test.js` |
| RF07, RF08 | UC03, UC04 | #4 | `measure.service.js` | `measures.test.js` |
| RF09 | UC05 | #5 | `history.service.js` | `history.test.js` |
| RF10, RF11 | UC06 | #6 | `guardian.service.js`, `contact.service.js` | `guardians.test.js` |
| RF12 | UC07 | #7 | `meeting.service.js` | `guardians.test.js` |
| RF13 | UC09 | #9 | `notification.service.js`, `scheduler.service.js` | `notifications.test.js` |
| RF14 | UC08 | #8 | `report.service.js` | `reports.test.js` |
| RF15 | UC10 | #10 | `user.service.js` | `users.test.js` |

A tabela completa, com RNF e RN, está em [`docs/requisitos.md`](requisitos.md) §8 e [`docs/casos-de-uso.md`](casos-de-uso.md#rastreabilidade).

---

## 10. Limitações e trabalho futuro

### 10.1 Limitações assumidas

1. As reuniões diárias e as retrospectivas das sprints 2 a 4 foram reconstruídas; não há actas em tempo real.
2. As etiquetas `sprint-2` e `sprint-3` não foram criadas.
3. O quadro não foi actualizado por API; o token disponível não tem o âmbito `project`. Os cartões e o campo `Iteration` ficam como lacuna.
4. O commit `907e772` está vazio.
5. As notificações são apenas dentro da aplicação; SMS/correio foram rejeitados por falta de credenciais.
6. Não há testes E2E automatizados do frontend.
7. A aplicação não foi publicada online; corre localmente.
8. Não há edição/eliminação de turnos, cursos, classes ou turmas (RF03 pede criar, listar e consultar).

### 10.2 Trabalho futuro

- Publicar a aplicação (Vercel/Supabase) e testar o modo online.
- Automatizar testes E2E do frontend.
- Criar as etiquetas em falta e corrigir o campo `Iteration` do quadro.
- Registar as dailies no próprio dia, com um PR por sprint.
- Avaliar a acessibilidade de todas as páginas com dados reais de utilização.

---

## 11. Conclusão

A Caderneta Digital cumpre o produto mínimo e acrescenta os módulos de acompanhamento, relatórios, notificações e gestão de utilizadores. Os três perfis estão separados por uma matriz de permissões testada, a aplicação tem 92 testes aprovados e a interface foi revista para acessibilidade.

O processo não foi linear. As sprints 2 a 4 não entregaram produto e o WIP esteve acima do limite. O grupo reconhece a falha, documenta-a com os dados do repositório e corrigiu-a na Sprint 5, quando consolidou uma única aplicação e fechou as cinco issues em aberto. A lição para o futuro é simples: menos trabalho em curso, mais trabalho terminado.

---

## 12. Referências

- BECK, K. et al. *Manifesto for Agile Software Development* e *Principles behind the Agile Manifesto* (2001). agilemanifesto.org.
- SCHWABER, K.; SUTHERLAND, J. *The Scrum Guide* (2020). scrumguides.org.
- *The Kanban Guide for Scrum Teams* (Scrum.org) e *The Kanban Guide* (2025.5). kanbanguides.org.
- GitHub Docs: «About issues», «About pull requests», «Customizing the board layout», «About iteration fields», «Managing your views» e «Managing access to your projects». docs.github.com.
- AHMAD, M. O.; MARKKULA, J.; OIVO, M. «Kanban in software development: A systematic literature review». In: *39th Euromicro Conference on Software Engineering and Advanced Applications (SEAA)*, 2013, pp. 9–16. DOI: 10.1109/SEAA.2013.28.
- SOMMERVILLE, I. *Software Engineering*. 10.ª ed. Harlow: Pearson, 2016.
- PRESSMAN, R. S.; MAXIM, B. R. *Software Engineering: A Practitioner's Approach*. 9.ª ed. Nova Iorque: McGraw-Hill Education, 2020.
- WIEGERS, K.; BEATTY, J. *Software Requirements*. 3.ª ed. Redmond: Microsoft Press, 2013.
- COCKBURN, A. *Writing Effective Use Cases*. Boston: Addison-Wesley, 2001.
- LARMAN, C. *Applying UML and Patterns*. 3.ª ed. Upper Saddle River: Prentice Hall, 2004.
- OMG. *Unified Modeling Language (UML), version 2.5.1*. Object Management Group, 2017.
- ANGOLA. Lei n.º 22/11, de 17 de Junho: Lei da Protecção de Dados Pessoais.
- W3C. *Web Content Accessibility Guidelines (WCAG) 2.2*. w3.org/TR/WCAG22.
- NIELSEN, J. *10 Usability Heuristics for User Interface Design*. nngroup.com.

---

## Anexo — Capturas da aplicação

![Início de sessão](capturas/login.png)

![Painel](capturas/dashboard.png)

![Turmas](capturas/turmas.png)

![Alunos](capturas/alunos.png)

![Ocorrências](capturas/ocorrencias.png)

![Medidas](capturas/medidas.png)

![Relatórios](capturas/relatorios.png)

![Utilizadores](capturas/utilizadores.png)

![Encarregados](capturas/encarregados.png)

![Notificações](capturas/notificacoes.png)
