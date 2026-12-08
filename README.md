# Caderneta Digital do Coordenador de Turno

Projecto integrador de **Engenharia de Software I — Lab #02 (Métodos ágeis com Scrum, Kanban, Git e GitHub)**, ISPTEC, 2026/2027.

- **Grupo:** S/N
- **Turma:** M3
- **Membros:** `Pedro Bernardo, David De Brito, Faustino Marcos, Guilherme Mota`
- **Repositório:** `https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1.git`
- **Quadro Kanban (GitHub Projects):** [Caderneta Digital — Grupo S/N](https://github.com/users/Pedro-Bernardo15/projects/3)
- **Aplicação publicada:** — (a versão executável da Sprint 1 está na etiqueta [`sprint-1`](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/tree/sprint-1))

Este repositório contém os resultados das **actividades 1 a 8** da Parte I do laboratório, registados no ficheiro [`processo.md`](processo.md), conforme pedido no guia:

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

**Imagens para o relatório:** capturar a vista «Lista do Produto», a vista «Sprint actual» e o campo de iteração com as cinco sprints. As capturas acompanham o relatório, não ficam no repositório.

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
