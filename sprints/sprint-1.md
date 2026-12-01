# Sprint 1 — 24 a 27 de Novembro de 2026

**Janela no calendário do guia:** 24–27 de Novembro de 2026 (Semanas 1 e 2 simuladas).
**Execução registada no GitHub:** 27 de Novembro de 2026, das 14:51 às 22:16 UTC. O trabalho entre a criação da primeira issue e a integração do último PR decorreu entre as 18:57 e as 22:16 UTC (~3h20).
**Etiqueta Git:** `sprint-1`, no commit `0c754a5`.
**Estado:** incremento funcional produzido e etiquetado; processo não registado no próprio dia.

> **Nota de fidelidade:** este ficheiro foi corrigido a 1 de Dezembro de 2026 para conter apenas factos datados no GitHub. Não houve trabalho registado a 24, 25 ou 26 de Novembro; as entradas desses dias foram removidas. As secções exigidas pelo guia que não foram preenchidas na altura estão assinaladas como tal.

## Planeamento

O planeamento não foi registado no primeiro dia da sprint. As issues foram criadas a 27 de Novembro: a #1 às 18:57, a #2 às 19:05 e as restantes entre as 20:52 e as 20:53 UTC. O registo escrito foi integrado às 20:54 UTC do mesmo dia, já depois de a implementação existir.

**Objectivo da Sprint 1 (declarado no registo):** ter uma primeira versão executável da Caderneta Digital que permitisse autenticar utilizadores por perfil, gerir turnos, turmas e alunos, registar ocorrências com vários alunos e consultar o histórico individual, acompanhada de testes automatizados e da documentação mínima da Parte I.

**Issues escolhidas (Lista da Sprint):** as dez issues com a etiqueta `sprint-1`, todas fechadas a 27/11/2026.

| Issue | Título | Tipo | Criada (UTC) | Fechada (UTC) |
|---|---|---|---|---|
| #1 | Autenticação por palavra-passe e acesso por perfil | MVP | 18:57:48 | 20:54:14 |
| #2 | Gestão de turnos, cursos, classes, turmas e alunos | MVP | 19:05:36 | 20:54:16 |
| #3 | Registo de ocorrências com vários alunos | MVP | 20:52:53 | 20:54:18 |
| #4 | Registo de medidas e acompanhamento do cumprimento | MVP | 20:52:54 | 20:54:20 |
| #5 | Consulta do histórico individual do aluno | MVP | 20:52:56 | 20:54:21 |
| #11 | Documento de requisitos e diagrama de casos de uso | Documentação | 20:53:03 | 20:55:31 |
| #12 | Ficheiro processo.md com as decisões da Parte I | Documentação | 20:53:04 | 20:55:11 |
| #13 | Modelo de dados e protótipo da interface | Documentação | 20:53:05 | 20:55:52 |
| #14 | Registo do Sprint 1 e medidas de fluxo | Documentação / Kanban | 20:53:07 | 20:56:12 |
| #15 | Testes automatizados e README com manual e relatório de testes | Testes | 20:53:08 | 20:54:23 |

## Reuniões diárias

Não foram registadas reuniões diárias a 24, 25, 26 ou 27 de Novembro. O guia pede uma entrada por dia, escrita no próprio dia; essa exigência não foi cumprida nesta sprint. O que é possível reconstruir é a cronologia do trabalho a partir dos carimbos do GitHub:

| Hora (UTC) | Evidência |
|---|---|
| 14:51 | Commit inicial `129657b` |
| 16:05 | Actualização do README `0abbdf8` |
| 18:57 | Issue #1 criada |
| 19:05 | Issue #2 criada |
| 20:52–20:53 | Issues #3–#15 criadas |
| 20:53 | Commit `c134dc2`: aplicação com autenticação, turmas e alunos, ocorrências, medidas e histórico; 7 testes |
| 20:53–20:54 | PR #16 aberto e integrado; issues #1–#5 e #15 fechadas |
| 20:54 | Commits `5884283` (`processo.md`), `3674aba` (requisitos e casos de uso), `f9d793f` (modelo de dados e protótipo) e `811190f` (este registo) |
| 20:54–20:56 | PRs #17–#20 integrados; issues #11–#14 fechadas |
| 21:19–21:50 | PRs #21–#23 integrados (guia de preenchimento, evidências e README) |
| 21:50 | Etiqueta `sprint-1` criada no commit `0c754a5` (merge do PR #23) |
| 22:13–22:16 | PR #24 aberto e integrado: remoção da aplicação e da documentação da `main` |

## Revisão da Sprint (27 de Novembro)

Não há registo de demonstração ao coordenador de turno nem de retorno recebido. O guia permite que, quando não há retorno, o Product Owner represente o coordenador e que isso fique escrito; essa representação não foi registada na altura e não é possível reconstruir uma aprovação que não está documentada.

**Incremento existente nesse dia:** aplicação local em `http://localhost:3000`, com autenticação por perfil, gestão de turmas e alunos, ocorrências com vários alunos, medidas com acompanhamento e histórico individual, acompanhada de 7 testes automatizados. Está no commit `c134dc2` e na etiqueta `sprint-1`.

**Lista do produto após a revisão:** não foi registada nenhuma alteração de prioridade com base em retorno do coordenador.

## Retrospectiva (27 de Novembro)

Não foi registada uma retrospectiva datada. A leitura dos dados permite observar o seguinte:

**O que funcionou:**
- a aplicação com os cinco módulos mínimos ficou pronta num único dia e com 7 testes;
- os PRs foram pequenos e integrados em sequência (#16–#24), em cerca de 1h23;
- a documentação da Parte I (#11–#13) e o `processo.md` foram produzidos.

**O que falhou:**
- não houve evolução registada nas Semanas 1 e 2 (24–26/11);
- o quadro não tem transições de estado: os 15 itens continuam em «Pendências»;
- todas as issues, os PRs e as revisões formais são da mesma conta;
- os eventos foram escritos depois de acontecerem, não no próprio dia;
- o PR #24 removeu da `main` a aplicação e a documentação.

**Revisão do «Desafio a vigiar»:** não ficou registada.

**Acção proposta para as sprints seguintes:** registar cada evento num PR no próprio dia, mover o cartão no momento em que o estado muda e obter revisões de outra conta.

## Contribuições e revisões

| Membro | Evidência no GitHub | Situação |
|---|---|---|
| Pedro Bernardo (`Pedro-Bernardo15`) | 15 issues, 9 PRs, 8 revisões e todos os commits | Registada |
| David De Brito (`David-947`) | Nenhuma | Não registada |
| Faustino Marcos (`Fmarcos2023`) | Nenhuma | Não registada |
| Guilherme Mota (`Mota35`) | Nenhuma | Não registada |

> **Nota de verificação:** a tabela não distribui trabalho que não está comprovado. Se os restantes membros contribuíram fora do GitHub, essa contribuição não pode ser verificada pelas contas e datas do repositório e deve ser demonstrada numa sprint seguinte, com ramos, commits e revisões próprias. Os PRs #16–#23 têm uma revisão `COMMENTED` da conta `Pedro-Bernardo15`; o PR #24 não tem revisão. O guia exige que cada PR seja revisto por outro membro.

## Medidas de fluxo (Actividade 13)

| Medida | Valor | Como foi calculado |
|---|---|---|
| Trabalho em curso (máximo atingido) | Não mensurável | O quadro não tem histórico de estados; os 15 itens estão em «Pendências». |
| Débito (itens concluídos na sprint) | 10 issues (#1–#5 e #11–#15) | Issues fechadas a 27/11. |
| Idade do item mais antigo ainda em curso | Não aplicável | Nenhum item em «Em curso». A issue aberta mais antiga é a #6, criada a 27/11 às 20:52 UTC. |
| Tempo de ciclo de três issues concluídas | #1 — 1h56; #2 — 1h49; #3 — 1m25 | Da criação ao fecho no GitHub. Não é o tempo de ciclo do quadro, que não tem registos. |

**Interpretação:** os números mostram uma execução concentrada numa única noite, não uma sprint de quatro dias. O débito de dez issues é real, mas o tempo de ciclo é de minutos ou horas, não de dias, e o WIP não pode ser calculado porque o quadro nunca reflectiu os estados do trabalho. Na sprint seguinte é necessário registar os eventos no próprio dia e mover os cartões para que as medidas tenham significado.

## Evidências

| Evidência | Ligação |
|---|---|
| Quadro Kanban | [Caderneta Digital — Grupo S/N](https://github.com/users/Pedro-Bernardo15/projects/3) |
| Vista «Sprint actual» | [Sprint actual](https://github.com/users/Pedro-Bernardo15/projects/3/views/2) |
| Vista «Lista do Produto» | [Lista do Produto](https://github.com/users/Pedro-Bernardo15/projects/3/views/3) |
| Issues da etiqueta `sprint-1` | [Issues `sprint-1`](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues?q=label%3Asprint-1) |
| PRs integrados | [Pull requests integrados](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/pulls?q=is%3Apr+is%3Amerged) |
| Histórico do Git | `git log --oneline --graph` (executar no repositório) |
| Etiqueta `sprint-1` | [Código na etiqueta sprint-1](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/tree/sprint-1) |
| Imagens para o relatório | Capturar no fim da sprint: quadro, PRs e revisões, este ficheiro e o resultado de `git log --oneline --graph`. |

**Etiqueta da sprint:** `sprint-1`, criada no commit `0c754a5`. A etiqueta aponta para o merge do PR #23 e não para o último commit do dia (`9f6c02c`, merge do PR #24).

## Nota final sobre o PR #24

O PR #24 («Versão limpa: apenas actividades 1 e 2», +8/−1663 linhas, 21 ficheiros) foi integrado às 22:16 UTC e removeu da `main` a aplicação (`src/`, `public/`, `tests/`, `package.json`) e a documentação (`docs/`). O próprio PR avisava: «Não fundir sem confirmação, pois apaga o resto do laboratório». O incremento continua disponível na etiqueta `sprint-1` (`0c754a5`) e no commit `c134dc2`, mas não na versão actual do repositório.
