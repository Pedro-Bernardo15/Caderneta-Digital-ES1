# Caderneta Digital do Coordenador de Turno

Projecto integrador de **Engenharia de Software I — Lab #02 (Métodos ágeis com Scrum, Kanban, Git e GitHub)**, ISPTEC, 2026/2027.

- **Grupo:** S/N
- **Turma:** M3
- **Membros:** `Pedro Bernardo, David De Brito, Faustino Marcos, Guilherme Mota`
- **Repositório:** `https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1.git`
- **Quadro Kanban (GitHub Projects):** [Caderneta Digital — Grupo S/N](https://github.com/users/Pedro-Bernardo15/projects/3)
- **Aplicação:** corre localmente a partir de `sistema/backend` (porta 3000) e `sistema/Frontend` (porta 3001); ver «Documentação técnica».
- **Relatório final:** [`docs/relatorio-final.md`](docs/relatorio-final.md) · [`ES1_M3_LAB02_Grupo.pdf`](ES1_M3_LAB02_Grupo.pdf)

Este repositório contém os resultados das **actividades 1 a 14** do laboratório. As actividades 1 a 8 estão no ficheiro [`processo.md`](processo.md), conforme pedido no guia:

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
| Quadro ligado ao repositório e público | Projecto `Caderneta Digital — Grupo S/N`, ligado ao repositório, com as cinco colunas do fluxo: **Pendências → Pronto para iniciar → Em curso → Em revisão → Concluído**. | [Quadro](https://github.com/users/Pedro-Bernardo15/projects/3) |
| Campo de iteração com as cinco sprints e datas | Campo `Iteration` com as datas abaixo. As issues #1–#5 e #11–#15 estão na Sprint 1; as #6–#10 estão por atribuir. | [Vista «Lista do Produto»](https://github.com/users/Pedro-Bernardo15/projects/3/views/3) |
| Vista «Lista do produto» | Todas as issues ordenadas por prioridade. | [`views/3`](https://github.com/users/Pedro-Bernardo15/projects/3/views/3) |
| Vista «Sprint actual» | Filtro `Sprint:@current`, só com as issues da sprint em curso. | [Vistas do quadro](https://github.com/users/Pedro-Bernardo15/projects/3/views) |
| `judsonp` com permissão de escrita | Convite de projecto a confirmar pelo proprietário da conta. | [Acesso ao projecto](https://github.com/users/Pedro-Bernardo15/projects/3/settings/access) |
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

## Registos das sprints

- [Sprint 1 — 24 a 27 de Novembro de 2026](sprints/sprint-1.md)
- [Sprint 2 — 28 de Novembro a 1 de Dezembro de 2026](sprints/sprint-2.md)
- [Sprint 3 — 2 a 5 de Dezembro de 2026](sprints/sprint-3.md)
- [Sprint 4 — 6 a 9 de Dezembro de 2026](sprints/sprint-4.md)
- [Sprint 5 — 10 a 13 de Dezembro de 2026](sprints/sprint-5.md)

## Fecho da Parte II

- [Actividades 11 a 14 — incremento, sprints, fluxo e fecho](docs/actividades-11-14.md)
- [Processo e evidências — commits, issues, PRs, etiquetas e testes](docs/processo-e-evidencias.md)
- [Relatório final](docs/relatorio-final.md) · [`ES1_M3_LAB02_Grupo.pdf`](ES1_M3_LAB02_Grupo.pdf)
- [Capturas da aplicação](docs/capturas/)

## Documentação técnica

**Pré-requisitos:** Node.js 18 ou superior (testado com Node.js 24). O projecto não tem dependências externas, por isso **não é necessário `npm install`**.

1. **Backend** (API REST na porta 3000):

   ```bash
   cd sistema/backend
   npm start          # http://127.0.0.1:3000
   ```

   No primeiro arranque é criado `data/database.json` com as contas de demonstração e dados escolares fictícios. Para arrancar sem esses dados, usar `SEED_DEMO_DATA=false`. As variáveis de ambiente opcionais estão em [`sistema/backend/.env.example`](sistema/backend/.env.example); a publicação online está descrita em [`sistema/backend/DEPLOY.md`](sistema/backend/DEPLOY.md).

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
| **Funcionário** | Consultar turmas, alunos, históricos e notificações; registar e acompanhar ocorrências e medidas. Não cria nem altera turmas/alunos, não acede a utilizadores nem a relatórios e não escreve encarregados, contactos ou reuniões. |

Fluxos principais:

1. **Turmas e estrutura** — em «Turmas», criar turnos, cursos, classes e turmas; consultar a composição de cada turma.
2. **Alunos** — em «Alunos», registar um aluno (nome, processo, nascimento, género, turma) ou usar «Editar» para alterar os dados; a ficha do aluno reúne ocorrências, medidas, encarregados, contactos e reuniões.
3. **Ocorrências** — em «Ocorrências», registar o título, a data, a gravidade, a descrição e **vários alunos**; indicar testemunhas e intervenientes em texto livre.
4. **Medidas** — na ocorrência, aplicar uma medida a um aluno com prazo; em «Medidas», marcar «Cumprida» quando for cumprida. As medidas por cumprir, próximas do prazo e vencidas aparecem no dashboard.
5. **Encarregados, contactos e reuniões** — criar um encarregado e associá-lo ao aluno com parentesco; registar contactos e agendar/actualizar reuniões.
6. **Notificações e relatórios** — o sino mostra as notificações não lidas; «Relatórios» apresenta ocorrências por turma/gravidade e o estado das medidas (Coordenador e Direcção).
7. **Utilizadores** — o Coordenador cria contas, altera perfil/estado e repõe palavras-passe.

A interface foi verificada com teclado, etiquetas em todos os campos, mensagens de erro que explicam o que corrigir e contraste suficiente; inclui regras responsivas para ecrãs de computador e telemóvel (360 px a 1366 px).

## Relatório de testes

**Testes automatizados do backend** — `cd sistema/backend && npm test` (ou `node --test`). Última execução: **12/12/2026, 90 testes, 90 aprovados, 0 falhas**. Cobrem:

- autenticação, sessões por cookie, logout e bloqueio após tentativas falhadas;
- palavras-passe (`scrypt` com salt) e validação de datas;
- matriz de acessos: Coordenador, Direcção (só leitura) e Funcionário (RN04–RN07);
- CRUD e validação de utilizadores, alunos, turmas, ocorrências, medidas, encarregados, contactos, reuniões e notificações;
- regras de negócio RN01–RN08, incluindo ocorrências multi-aluno, prazos e transição única da medida;
- relatórios e indicadores, paginação, router, cookies e erros HTTP.

**Testes manuais no navegador** — fluxos executados com dados fictícios: criar turma; criar e editar aluno (Coordenador); registar ocorrência com vários alunos, testemunhas e intervenientes; aplicar medida e marcá-la como cumprida; criar encarregado e associá-lo; registar contacto; agendar reunião; criar/editar utilizador; marcar notificação como lida. Foram também validados os três perfis (navegação, acções permitidas e redireccionamentos) e a paginação das listas, incluindo a confirmação de que o Funcionário só consulta turmas/alunos e regista ocorrências/medidas.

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
