# Actividades 11 a 14 — registo e evidência

Este documento fecha a Parte II do Lab #02. Reúne o incremento de produto, a execução das sprints, as medidas de fluxo e o fecho com rastreabilidade.

> **Nota sobre a numeração.** O guia local do laboratório não está no repositório e não foi possível recuperá-lo. A correspondência abaixo é uma **inferência declarada** a partir do que o enunciado pede na Parte II e do que já estava registado nas actividades 1–10:
>
> | Actividade | Interpretação adoptada |
> |---|---|
> | 11 | Incremento de produto e produto mínimo |
> | 12 | Execução das sprints e eventos Scrum |
> | 13 | Medidas de fluxo (Kanban) |
> | 14 | Fecho, rastreabilidade e relatório final |
>
> Se o guia do professor usar outra numeração, o conteúdo continua válido; muda apenas o número da secção.

## Actividade 11 — Incremento de produto e produto mínimo

**O que foi entregue:** uma aplicação executável da Caderneta Digital, com backend Node.js sem dependências, frontend estático e dados fictícios.

| Elemento | Estado | Evidência |
|---|---|---|
| Produto mínimo (#1–#5) | Implementado e coberto por testes | Autenticação, turmas/alunos, ocorrências multi-aluno, medidas com prazo e histórico individual |
| Extensões (#6–#10) | Implementadas e cobertas por testes | Encarregados/contactos, reuniões, relatórios, notificações/lembretes e gestão de utilizadores |
| Backend | 45 rotas REST, 3 352 linhas de JavaScript | `sistema/backend/routes/`, `controllers/`, `services/` |
| Frontend | 15 páginas autenticadas + login, 5 525 linhas de JS/CSS/HTML | `sistema/Frontend/pages/` |
| Perfis | Coordenador, Direcção e Funcionário | `sistema/backend/config/permissions.js` |
| Base de dados | Ficheiro JSON local ou Supabase/Postgres | `sistema/backend/db/`, `docs/modelo-de-dados.md` |
| Testes | **90 testes, 90 aprovados** (`node --test`) | `sistema/backend/tests/` |
| Acessibilidade | **100 % Lighthouse** nas páginas revistas | `docs/capturas/`, relatório final |
| Dados | Apenas fictícios (Lei n.º 22/11) | `sistema/backend/services/seed.service.js` |

**Definição de Pronto aplicada:** código integrado na `main`, testes a passar, documentação actualizada, revisão de acessibilidade e dados fictícios. As cinco issues de produto foram fechadas com comentário de evidência.

**Capturas reais da aplicação:** [`docs/capturas/`](capturas/) — login, dashboard, turmas, alunos, ocorrências, medidas, relatórios, utilizadores, encarregados e notificações.

## Actividade 12 — Execução das sprints e eventos

### Visão geral

| Sprint | Datas | Objectivo | Issues de produto | Incremento | Revisão | Retrospectiva |
|---|---|---|---|---|---|---|
| 1 | 24–27/11/2026 | Protótipo com os cinco módulos mínimos | #1–#5 | Aplicação na etiqueta `sprint-1` | Sim (registo em `sprint-1.md`) | Sim |
| 2 | 28/11–1/12/2026 | Encarregados, reuniões e relatórios | #6–#8 planeadas | **Nenhum** | Não | Reconstruída |
| 3 | 2–5/12/2026 | Fechar #6 e #7 | #6, #7 | **Nenhum** | Não | Reconstruída |
| 4 | 6–9/12/2026 | Iniciar a aplicação real; #8 e #9 | #8, #9 | Documentação + esqueleto de frontend | Parcial | Reconstruída |
| 5 | 10–13/12/2026 | Consolidar a aplicação e fechar #6–#10 | #6–#10 | Aplicação completa, testada e documentada | Sim | Sim (reconstruída) |

**Registos completos:** [`sprint-1.md`](../sprints/sprint-1.md), [`sprint-2.md`](../sprints/sprint-2.md), [`sprint-3.md`](../sprints/sprint-3.md), [`sprint-4.md`](../sprints/sprint-4.md) e [`sprint-5.md`](../sprints/sprint-5.md).

### Eventos e adaptação

O grupo adaptou a duração dos eventos a quatro dias de sprint simulada: planeamento de 45 min, reunião diária escrita de 13 min, revisão de 37 min e retrospectiva de 30 min. A justificação está na Actividade 3 do [`processo.md`](../processo.md).

| Evento | O que devia acontecer | O que aconteceu de facto |
|---|---|---|
| Planeamento | Escolher o objectivo e a lista da sprint | Registado nas sprints 1 a 5, com datas e issues |
| Reunião diária | Registar plano e impedimentos no próprio dia | Só a Sprint 1 tem registo em tempo real; as restantes foram reconstruídas |
| Revisão | Demonstrar o incremento ao coordenador | Sprints 1 e 5 têm demonstração; 2, 3 e 4 não tinham incremento |
| Retrospectiva | Escolher uma melhoria concreta | Sprints 1 e 5 têm registo; 2, 3 e 4 foram reconstruídas |

**Limitação assumida:** a falta de actas diárias nas sprints 2 a 4 é uma falha de processo. Ficou registada nas próprias sprints e no relatório final; não foi escondida nem inventada.

### Issues e pedidos de integração

- Issues de produto: #1–#10, todas fechadas.
- Issues de apoio: #11–#15, fechadas na Sprint 1.
- Pedidos de integração: #16–#30; o #28 ficou aberto e redundante, sendo encerrado no fecho (ver Actividade 14).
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

*Nota: a coluna «Commits» conta todos os commits do intervalo, incluindo os commits de integração (merge) dos PRs.*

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

## Actividade 14 — Fecho, rastreabilidade e relatório

### Rastreabilidade

A cadeia completa está documentada em [`docs/requisitos.md`](requisitos.md) e [`docs/casos-de-uso.md`](casos-de-uso.md):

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

### Relatório final

- Markdown: [`docs/relatorio-final.md`](relatorio-final.md)
- PDF: `ES1_M3_LAB02_Grupo.pdf`
- Entrega: até **13/12/2026, 23h59**, para `judson.paiva@isptec.co.ao`, com o assunto `[ES1][M3][LAB02] Relatório - Caderneta Digital`.

### Limitações declaradas

1. As reuniões diárias e as retrospectivas das sprints 2 a 4 foram reconstruídas; não há actas em tempo real.
2. As etiquetas `sprint-2` e `sprint-3` não existem.
3. O quadro não pôde ser movido por API por falta do âmbito `project`; a actualização foi manual.
4. O commit `907e772` está vazio.
5. O envio de notificações por SMS/correio foi rejeitado por falta de credenciais; ficaram apenas notificações dentro da aplicação.
6. Não há testes E2E automatizados do frontend; a validação é manual e com Lighthouse.
