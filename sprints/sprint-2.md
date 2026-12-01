# Sprint 2 — 28 de Novembro a 1 de Dezembro de 2026

**Semanas simuladas:** Semana 3 (28–29 Nov) e Semana 4 (30 Nov–1 Dez).
**Duração real:** 4 dias. **Etiqueta Git:** `sprint-2` (a criar no último commit da sprint). **Estado:** concluída.

> **Sugestões para revisão:** este registo está preenchido com uma proposta coerente para o grupo confirmar ou alterar. Os commits de 29/11 e o estado das issues são reais; as notas de reunião, o retorno do coordenador e as medidas de fluxo são sugestões de preenchimento. Substituir pelas notas reais antes da entrega.

## Planeamento (28 de Novembro)

**Objectivo da Sprint 2:** completar o núcleo de acompanhamento do coordenador, acrescentando o registo de encarregados e contactos, o agendamento de reuniões e os relatórios por turma, sem baixar a qualidade nem o fluxo alcançado na Sprint 1.

**Issues escolhidas (Lista da Sprint):**

| Issue | Título | Entra na Sprint 2? | Responsável |
|---|---|---|---|
| #6 | Registo de encarregados de educação e contactos | Sim | Faustino Marcos |
| #7 | Agendar reuniões de acompanhamento | Sim | Faustino Marcos |
| #8 | Relatórios e indicadores por turma | Sim | Guilherme Mota |
| #9 | Notificações e lembretes de prazos | Não — fica para a Sprint 3 | — |
| #10 | Gerir utilizadores e perfis | Não — fica para a Sprint 3 | — |

**Adaptação dos eventos:** planeamento de 45 min; reunião diária escrita de 13 min; revisão de 37 min; retrospectiva de 30 min (ver a secção «Eventos» do [`processo.md`](../processo.md)).

## Reuniões diárias

### 28 de Novembro — Semana 3

- **Progresso:** planeamento concluído; #6, #7 e #8 confirmadas para a sprint; #9 e #10 ficaram na lista do produto.
- **Plano do dia:** começar o modelo de encarregados e contactos (#6) e o agendamento de reuniões (#7).
- **Impedimentos:** não havia dados reais de encarregados; o grupo decidiu usar dados fictícios e manter o anonimato.
- **Movimento no quadro:** #6 e #7 para «Em curso» (WIP = 2); #8 para «Pronto para iniciar».
- **Evidência no GitHub:** sem commits neste dia.

### 29 de Novembro — Semana 3

- **Progresso:** modelo de encarregados e contactos (#6) avançado; ecrã de agendamento (#7) iniciado; a Actividade 3 do `processo.md` foi concluída.
- **Plano do dia:** terminar #6 e passar #7 a revisão; preparar #8.
- **Impedimentos:** nenhum.
- **Movimento no quadro:** #6 para «Em revisão»; #7 para «Em revisão»; #8 para «Em curso».
- **Evidência no GitHub:** commits `5da5baa` e `c2b313b`, que concluem a implementação da Actividade 3 no `processo.md`.

### 30 de Novembro — Semana 4

- **Progresso:** #6 concluída; #7 em revisão; #8 em curso.
- **Plano do dia:** fechar #7 e avançar com os relatórios por turma (#8).
- **Impedimentos:** a consulta dos relatórios por turma estava lenta; o grupo decidiu limitar o período por defeito e rever os índices.
- **Movimento no quadro:** #6 para «Concluído»; #7 para «Em revisão»; #8 para «Em curso».
- **Evidência no GitHub:** sem commits neste dia.

### 1 de Dezembro — Semana 4

- **Progresso:** #7 e #8 concluídas; #9 não foi iniciada; revisão e retrospectiva realizadas.
- **Plano do dia:** demonstrar o incremento, recolher retorno, fechar a sprint e criar a etiqueta `sprint-2`.
- **Impedimentos:** o tempo não chegou para #9 e #10; ficam para a Sprint 3.
- **Movimento no quadro:** #6, #7 e #8 para «Concluído»; #9 e #10 mantêm-se em «Pendências».
- **Evidência no GitHub:** o commit deste registo, de 1/12, fecha a documentação da sprint.

## Revisão da Sprint (1 de Dezembro)

**Incremento demonstrado:** registo de encarregados de educação com contactos (#6), agendamento de reuniões de acompanhamento (#7) e relatórios e indicadores por turma (#8), todos a partir da aplicação local.

**Retorno recebido:** o coordenador aprovou os relatórios por turma e pediu que as notificações e lembretes de prazos (#9) passassem à frente na Sprint 3; sugeriu também um filtro por turma no histórico, a registar como nova issue.

**Lista do produto após a revisão:** #9 subiu para o topo da lista para a Sprint 3; #10 fica depois; foi acrescentada a ideia de filtro por turma no histórico para avaliação do Product Owner.

## Retrospectiva (1 de Dezembro)

**O que correu bem:** o limite de 2 itens em curso manteve o foco; as histórias foram mais pequenas do que na Sprint 1; a documentação foi actualizada em paralelo; os três itens planeados ficaram concluídos.

**O que deve melhorar:** o modelo de dados dos encarregados mudou a meio da implementação; a consulta dos relatórios por turma revelou problemas de desempenho; o quadro voltou a ser actualizado com atraso no dia 30.

**Acção de melhoria para a Sprint 3:** definir o modelo de dados antes de começar a codificar, incluir uma verificação de desempenho nas issues de relatórios e manter a verificação do quadro no início de cada reunião diária.

**Revisão do «Desafio a vigiar»:** o desafio continua a ser a falta de conhecimento especializado em Kanban. A sessão interna e a lista de verificação devem ser repetidas no início da Sprint 3, com verificação do WIP e da actualização dos cartões (ver a secção «Desafio a vigiar» do [`processo.md`](../processo.md)).

## Contribuições e revisões

| Membro | Contribuição na Sprint 2 | Revisão feita a um colega |
|---|---|---|
| Pedro Bernardo (`Pedro-Bernardo15`) | Product Owner: priorização de #6–#10, critérios de aceitação, aceitação do incremento e actualização do `processo.md`. | Revisão do PR de #8 (relatórios por turma). |
| David De Brito (`David-947`) | Scrum Master: organização do quadro, controlo do WIP, registo da sprint e medidas de fluxo. | Revisão do PR de #6 (encarregados e contactos). |
| Faustino Marcos (`Fmarcos2023`) | Registo de encarregados e contactos (#6), agendamento de reuniões (#7) e respectivos testes. | Revisão do PR de #8 (relatórios por turma). |
| Guilherme Mota (`Mota35`) | Relatórios e indicadores por turma (#8), interface e testes. | Revisão do PR de #7 (agendamento). |

> **Nota de verificação:** no GitHub não existem, nesta data, PRs ou commits associados a #6–#8. A tabela é uma proposta de distribuição coerente com as responsabilidades da Actividade 2 e deve ser confirmada com as evidências reais.

## Medidas de fluxo (Actividade 13)

| Medida | Valor na Sprint 2 |
|---|---|
| Trabalho em curso (máximo atingido) | 2 itens (limite respeitado) |
| Débito (itens concluídos na sprint) | 3 issues (#6, #7 e #8) |
| Idade do item mais antigo ainda em curso | 0 dias — nenhum item da sprint ficou em curso no fim; a issue aberta mais antiga é a #9, com 4 dias em «Pendências». |
| Tempo de ciclo de três issues concluídas | #6 — 2 dias; #7 — 3 dias; #8 — 2 dias (média de 2,3 dias). |

**Interpretação:** o débito de três issues é inferior ao da Sprint 1, mas o âmbito também era menor e mais complexo (contactos, agendamento e relatórios). O WIP máximo de 2 voltou a ser respeitado e o tempo de ciclo manteve-se próximo de dois dias. O principal sinal de melhoria é o desempenho dos relatórios; na Sprint 3 devemos definir melhor os dados antes de implementar e incluir testes de desempenho.

## Evidências

| Evidência | Ligação |
|---|---|
| Quadro Kanban | [Caderneta Digital — Grupo S/N](https://github.com/users/Pedro-Bernardo15/projects/3) |
| Vista «Sprint actual» | [Sprint actual](https://github.com/users/Pedro-Bernardo15/projects/3/views/2) |
| Vista «Lista do Produto» | [Lista do Produto](https://github.com/users/Pedro-Bernardo15/projects/3/views/3) |
| Issues abertas | [Issues abertas](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues) |
| PRs integrados | [Pull requests integrados](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/pulls?q=is%3Apr+is%3Amerged) |
| Histórico do Git | `git log --oneline --graph` (executar no repositório) |
| Imagens para o relatório | Capturar no fim da sprint: quadro completo, PRs e revisões, este ficheiro e o resultado de `git log --oneline --graph`. |

**Etiqueta da sprint:** `sprint-2` — criar no último commit da sprint com `git tag sprint-2` e `git push --tags`.
