# Anexo A — Evidências

Registo único de tudo o que comprova o trabalho: repositório, quadro, commits, issues, pedidos de integração, testes e limitações. Serve de anexo ao relatório final e às actividades 11 a 14 descritas no [`README.md`](../README.md#actividade-11--ramos-pedidos-de-integração-e-revisão-de-código); não substitui essa narrativa, apenas a comprova.

## 1. Identificação do projecto

| Campo | Valor |
|---|---|
| Projecto | Caderneta Digital do Coordenador de Turno |
| Unidade curricular | Engenharia de Software I — Lab #02 |
| Turma | M3 |
| Grupo | 06 |
| Membros | Pedro Bernardo, David De Brito, Faustino Marcos, Guilherme Mota |
| Repositório | <https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1> |
| Quadro | <https://github.com/users/Pedro-Bernardo15/projects/3> |
| Aplicação | `sistema/backend` (porta 3000) e `sistema/Frontend` (porta 3001); não publicada |
| Entrega | `ES1_M3_LAB02_G06.pdf`, até 13/12/2026, 23h59 |

## 2. Estado do repositório no fecho

| Verificação | Resultado |
|---|---|
| Ramo principal | `main` |
| Último commit de produto | «fix: torna visivel o botao para remover aluno da ocorrencia» (`42bd04e` / PR #33, 13/12/2026), após as correcções do PR #32 (`82a6ce9`) |
| Commit de fecho | Inclui este documento, as sprints 4 e 5, as actividades 11–14 e o relatório actualizado |
| Árvore de trabalho | Limpa após o commit de fecho |
| Commits totais | 102 antes da nova entrega (mais o commit de actualização do relatório e das evidências) |
| Contribuintes | `Pedro-Bernardo15` (82), `DAVID-947` (10), `Fmarcos2023` (5), `Mota35` (5) |

## 3. Commits por sprint

| Sprint | Commits | Autores | Hashes |
|---|---|---|---|
| 1 | 24 (15 de conteúdo + 9 de integração) | Pedro Bernardo | `0c754a5` e anteriores; etiqueta `sprint-1` |
| 2 | 21 | Pedro Bernardo | Registados em `sprints/sprint-2.md` |
| 3 | 13 (9 de conteúdo + 4 de integração) | Pedro Bernardo (9 de conteúdo), David De Brito (2), Guilherme Mota (1) | `557a758`, `45ea260`, `a4f88bd`, `1615b52`, `798e050`, `76421f7`, `96e6903`, `e320d38`, `84a8002` |
| 4 | 8 | Faustino Marcos (4), Pedro Bernardo (3), David De Brito (1) | `dbaa1d6`, `30fa2e1`, `ffac268`, `9f2f4af`, `9cc3f41`, `4db5262`, `17e582b`, `83642f7` |
| 5 | 9 | Pedro Bernardo (5), Guilherme Mota (4) | `eba95a5`, `afbd850`, `2b17186`, `ac68528`, `1824622`, `54954f7`, `c171191`, `907e772`, `77163d9` |

**Commits de fecho (12/12/2026):** registos das sprints 4 e 5, secções 11 a 14 do `README.md`, este Anexo A, `docs/relatorio-final.md`, capturas e ligações no `README.md` e no `processo.md`.

**Commit de entrega (13/12/2026):** relatório final em Markdown e PDF, evidências do quadro, dos pedidos de integração, das sprints e do histórico do Git, e actualização das ligações para `ES1_M3_LAB02_G06.pdf`.

**Correcção de permissões (13/12/2026):** o acesso do Funcionário a encarregados, contactos e reuniões foi retirado, tanto nas rotas como no histórico do aluno, e a alteração foi coberta por testes.

**Actualizações finais de produto (13/12/2026, PRs #32 e #33):**
- Impedida a associação de alunos `inactivo` ou `transferido` a novas ocorrências (mantendo o histórico e edições antigas);
- Impedida a auto-desactivação e auto-alteração de perfil pelo Coordenador;
- Testemunhas/intervenientes formatados como texto livre até 200 caracteres (RN08) e exposição de `createdByNome` nas ocorrências e `turmaNome` nas medidas;
- Correcção das tabelas e totais em relatórios, listagem de alunos associados em encarregados, rótulos de contactos e botão visível para remover aluno na ocorrência.

## 4. Issues

| Issue | Título | Sprint prevista | Estado | Fecho |
|---|---|---|---|---|
| #1 | Autenticação por palavra-passe e acesso por perfil | 1 | Fechada | 27/11/2026 |
| #2 | Gestão de turnos, cursos, classes, turmas e alunos | 1 | Fechada | 27/11/2026 |
| #3 | Registo de ocorrências com vários alunos | 1 | Fechada | 27/11/2026 |
| #4 | Registo de medidas e acompanhamento do cumprimento | 1 | Fechada | 27/11/2026 |
| #5 | Consulta do histórico individual do aluno | 1 | Fechada | 27/11/2026 |
| #6 | Registo de encarregados de educação e contactos | 2 → 5 | Fechada | 12/12/2026 |
| #7 | Agendar reuniões de acompanhamento | 3 → 5 | Fechada | 12/12/2026 |
| #8 | Relatórios e indicadores por turma | 4 → 5 | Fechada | 12/12/2026 |
| #9 | Notificações e lembretes de prazos | 4 → 5 | Fechada | 12/12/2026 |
| #10 | Gerir utilizadores e perfis | 5 | Fechada | 12/12/2026 |
| #11–#15 | Apoio à Sprint 1 (documentação, testes, registo) | 1 | Fechadas | 27/11/2026 |

**Nota sobre #9:** o envio por SMS/correio foi rejeitado por falta de credenciais. A issue é fechada com a parte dentro da aplicação (lista de medidas próximas do prazo e vencidas, sino de notificações e `scheduler`) e com a ressalva escrita no comentário de fecho.

## 5. Pedidos de integração

| PR | Título | Estado | Integração |
|---|---|---|---|
| #16–#24 | Sprint 1 (aplicação, processo, documentação, modelo, registo, ajustes) | Fechados | 27/11/2026 |
| #25 | Actividade 10: lista do produto e casos de uso | Fechado | 4/12/2026 |
| #26 | Sprint 2: alinhar o registo com o mapa de requisitos | Fechado sem integração | — |
| #27 | Actividade 10: coerência da Sprint 2 e fonte das issues | Fechado | 4/12/2026 |
| #28 | Sprint 2: alinhar o registo com a Actividade 10 | **Encerrado por redundância** | O #29 já integrou a correcção |
| #29 | Sprint 2: completar a tabela | Fechado | 5/12/2026 |
| #30 | Sprint 3: registo com dados verificáveis | Fechado | 5/12/2026 |
| #31 | Capa institucional do relatório final (`DAVID-947`, revisto por `Pedro-Bernardo15`) | Fechado | 13/12/2026 |
| #32 | Corrige os 7 erros verificados no sistema (`DAVID-947`, revisto por `Pedro-Bernardo15`) | Fechado | 13/12/2026 |
| #33 | Corrige o botão para remover aluno da ocorrência (`DAVID-947`, revisto por `Pedro-Bernardo15`) | Fechado | 13/12/2026 |

## 6. Etiquetas Git

| Etiqueta | Commit | Estado |
|---|---|---|
| `sprint-1` | `0c754a5` | Existente e publicada |
| `sprint-2` | — | **Não criada** |
| `sprint-3` | — | **Não criada** |
| `sprint-4` | `83642f7` | Criada e publicada |
| `sprint-5` | Commit final da entrega | Criada e publicada |

## 7. Testes e qualidade

| Verificação | Resultado | Como reproduzir |
|---|---|---|
| Testes automatizados do backend | **94/94 aprovados, 0 falhas, 11,7 s** (13/12/2026) | `cd sistema/backend && node --test` |
| Cobertura funcional | Autenticação, permissões, turmas, alunos, ocorrências, medidas, histórico, encarregados, contactos, reuniões, notificações, relatórios, utilizadores, persistência e utilitários | 13 ficheiros em `sistema/backend/tests/` |
| Smoke test dos perfis | Funcionário: 403 na criação de turmas/alunos, utilizadores e leitura de encarregados/contactos/reuniões; 200 na leitura e no registo permitido | Manual, com `curl`/navegador |
| Coordenador | Cria e edita turmas, alunos e registos de acompanhamento | Manual |
| Direcção | Só leitura; sem escrita e sem utilizadores | Manual |
| Acessibilidade | **100 % Lighthouse** em turmas, alunos, ficha do aluno, ocorrências e medidas | Lighthouse no navegador |
| Responsividade | 360 px a 1366 px | Inspecção no navegador |

## 8. Permissões (matriz única)

Fonte: `sistema/backend/config/permissions.js`.

| Operação | Coordenador | Direcção | Funcionário |
|---|---|---|---|
| Ler turmas, alunos, ocorrências, medidas, histórico | Sim | Sim | Sim |
| Criar/editar turmas e alunos | Sim | Não | **Não** |
| Registar/actualizar ocorrências e medidas | Sim | Não | **Sim** |
| Ler encarregados, contactos e reuniões (incl. histórico) | Sim | Sim | **Não** |
| Gerir encarregados, contactos e reuniões | Sim | Não | Não |
| Ver relatórios | Sim | Sim | **Não** |
| Gerir utilizadores e perfis | Sim | Não | Não |

**Decisão do grupo:** o perfil Funcionário não é exigido literalmente pelo enunciado; foi acrescentado para representar quem apoia o registo diário. A redução de permissões (apenas leitura de turmas/alunos e registo de ocorrências/medidas) foi implementada em `77163d9` e coberta por `permissions.test.js`. Em 13/12/2026 o acesso foi apertado: encarregados, contactos e reuniões deixaram de ser lidos pelo Funcionário, tanto nas rotas como no histórico, e a restrição passou a ser coberta por `permissions.test.js` e `history.test.js`.

## 9. Capturas

| Ficheiro | Ecrã |
|---|---|
| `docs/capturas/login.png` | Início de sessão |
| `docs/capturas/dashboard.png` | Painel |
| `docs/capturas/turmas.png` | Turmas |
| `docs/capturas/alunos.png` | Alunos |
| `docs/capturas/ocorrencias.png` | Ocorrências |
| `docs/capturas/medidas.png` | Medidas |
| `docs/capturas/relatorios.png` | Relatórios |
| `docs/capturas/utilizadores.png` | Utilizadores |
| `docs/capturas/encarregados.png` | Encarregados |
| `docs/capturas/notificacoes.png` | Notificações |

As capturas foram feitas na aplicação local autenticada como Coordenador, com os dados fictícios de demonstração.

## 10. Limitações e lacunas

1. **Actas diárias:** só a Sprint 1 tem registo em tempo real. As sprints 2 a 4 foram reconstruídas a partir dos commits.
2. **GitHub Projects:** o token disponível não tem `read:project`/`project`; os cartões não foram movidos e o campo `Iteration` não pôde ser corrigido por API. Fica como lacuna.
3. **Commit vazio:** `907e772` não altera ficheiros.
4. **Notificações externas:** SMS/correio rejeitados por falta de credenciais; só notificações dentro da aplicação.
5. **Testes do frontend:** não há E2E automatizados; a validação é manual e com Lighthouse.
6. **Dados:** todos fictícios, em cumprimento da Lei n.º 22/11.
