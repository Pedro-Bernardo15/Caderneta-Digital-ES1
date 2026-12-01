# Sprint 1 — 24 a 27 de Novembro de 2026

**Semanas simuladas:** Semana 1 (24–25 Nov) e Semana 2 (26–27 Nov).
**Duração real:** 4 dias. **Etiqueta Git:** `sprint-1` (commit `0c754a5`). **Estado:** concluída.

> **Sugestões para revisão:** este registo está preenchido com uma proposta coerente para o grupo confirmar ou alterar. Os dados do GitHub (issues, PRs, datas, etiqueta e commits) são reais; as notas de reunião, o retorno do coordenador e as medidas de fluxo são sugestões de preenchimento.

## Planeamento (24 de Novembro)

**Objectivo da Sprint 1:** ter uma primeira versão executável da Caderneta Digital que permita autenticar utilizadores por perfil, gerir turnos, turmas e alunos, registar ocorrências com vários alunos e consultar o histórico individual, acompanhada de testes automatizados e da documentação mínima da Parte I.

**Issues escolhidas (Lista da Sprint):** as dez issues abaixo têm a etiqueta `sprint-1` e foram fechadas em 27/11/2026.

| Issue | Título | Tipo | Responsável | Estado |
|---|---|---|---|---|
| #1 | Autenticação por palavra-passe e acesso por perfil | MVP | Guilherme Mota / Faustino Marcos | Fechada |
| #2 | Gestão de turnos, cursos, classes, turmas e alunos | MVP | Guilherme Mota / Faustino Marcos | Fechada |
| #3 | Registo de ocorrências com vários alunos | MVP | Faustino Marcos | Fechada |
| #4 | Registo de medidas e acompanhamento do cumprimento | MVP | Faustino Marcos | Fechada |
| #5 | Consulta do histórico individual do aluno | MVP | Guilherme Mota | Fechada |
| #11 | Documento de requisitos e diagrama de casos de uso | Documentação | Pedro Bernardo | Fechada |
| #12 | Ficheiro processo.md com as decisões da Parte I | Documentação | David De Brito | Fechada |
| #13 | Modelo de dados e protótipo da interface | Documentação | Pedro Bernardo | Fechada |
| #14 | Registo do Sprint 1 e medidas de fluxo | Documentação / Kanban | David De Brito | Fechada |
| #15 | Testes automatizados e README com manual e relatório de testes | Testes | Guilherme Mota | Fechada |

**Adaptação dos eventos:** planeamento de 45 min; reunião diária escrita de 13 min; revisão de 37 min; retrospectiva de 30 min (ver a secção «Eventos» do [`processo.md`](../processo.md)).

## Reuniões diárias

### 24 de Novembro — Semana 1

- **Progresso:** planeamento da sprint concluído; a lista da sprint ficou fechada com dez issues e o quadro foi organizado nas cinco colunas.
- **Plano do dia:** escrever as histórias e os critérios de aceitação das issues #1–#5 e preparar a documentação.
- **Impedimentos:** nenhum.
- **Movimento no quadro:** #1 e #2 passaram de «Pendências» para «Pronto para iniciar».
- **Evidência no GitHub:** sem commits neste dia; o primeiro commit do repositório é de 27/11.

### 25 de Novembro — Semana 1

- **Progresso:** requisitos e casos de uso (#11) em rascunho; autenticação (#1) iniciada.
- **Plano do dia:** concluir a autenticação e começar a gestão de turmas e alunos (#2).
- **Impedimentos:** dúvida sobre a diferença entre perfil de coordenador e de funcionário, resolvida com o Product Owner.
- **Movimento no quadro:** #1 para «Em curso»; #11 para «Em curso» (WIP = 2).
- **Evidência no GitHub:** sem commits neste dia; trabalho preparado localmente.

### 26 de Novembro — Semana 2

- **Progresso:** autenticação (#1) concluída; gestão de turmas e alunos (#2) em curso; modelo de dados (#13) em rascunho.
- **Plano do dia:** integrar #1 por PR e avançar com #2.
- **Impedimentos:** nenhum.
- **Movimento no quadro:** #1 para «Em revisão»; #2 para «Em curso»; #11 para «Em revisão».
- **Evidência no GitHub:** sem commits neste dia.

### 27 de Novembro — Semana 2

- **Progresso:** #2–#5 implementadas; #11–#15 concluídas; PRs #16–#24 integrados; as dez issues da sprint foram fechadas.
- **Plano do dia:** fechar a sprint, preparar a demonstração e realizar a retrospectiva.
- **Impedimentos:** a integração final demorou mais do que o previsto; o grupo decidiu integrar os PRs pequenos em sequência para reduzir conflitos.
- **Movimento no quadro:** todas as issues da sprint passaram para «Concluído».
- **Evidência no GitHub:** PRs #16–#24 integrados e issues #1–#5 e #11–#15 fechadas entre as 20:54 e as 22:16 UTC. Commits de implementação: `c134dc2`, `5884283`, `3674aba`, `f9d793f`, `811190f`.

## Revisão da Sprint (27 de Novembro)

**Incremento demonstrado:** aplicação local em `http://localhost:3000`, com os percursos: login com `coord` / `senha123`; verificação de que `func` não acede a «Utilizadores»; criação de uma turma e de um aluno fictício; registo de uma ocorrência com dois alunos, testemunhas e descrição; registo de uma medida com prazo e marcação como cumprida; consulta do histórico individual do aluno.

**Retorno recebido:** o coordenador aprovou o produto mínimo e pediu prioridade para o registo de encarregados e contactos (#6) e para os relatórios por turma (#8); sugeriu ainda mostrar o histórico filtrado por turma numa sprint seguinte.

**Lista do produto após a revisão:** #6 e #8 subiram de prioridade para a Sprint 2; #9 (notificações) e #10 (utilizadores e perfis) ficaram para as sprints seguintes.

**Evidência:** os PRs #16–#24 estão integrados na `main`; o quadro e as issues fechadas estão ligados na secção «Evidências».

## Retrospectiva (27 de Novembro)

**O que correu bem:** a divisão entre código e documentação funcionou; o trabalho foi integrado por PRs pequenos; os testes automatizados começaram cedo; o quadro manteve o foco nas dez issues da sprint.

**O que deve melhorar:** os cartões nem sempre foram movidos no momento da mudança de estado; a issue #3 (ocorrências com vários alunos) era grande e demorou mais tempo; o limite de WIP esteve preenchido durante quase toda a sprint.

**Acção de melhoria para a Sprint 2:** mover o cartão no mesmo momento em que o estado muda, dividir histórias grandes em issues menores e verificar o quadro no início de cada reunião diária.

**Revisão do «Desafio a vigiar»:** o desafio escolhido foi a falta de conhecimento e formação especializada em Kanban. A acção proposta é uma sessão interna curta sobre WIP, medidas de fluxo e regras do quadro, acompanhada de uma lista de verificação de uma página (ver a secção «Desafio a vigiar» do [`processo.md`](../processo.md)).

## Contribuições e revisões

| Membro | Contribuição na Sprint 1 | Revisão feita a um colega |
|---|---|---|
| Pedro Bernardo (`Pedro-Bernardo15`) | Product Owner: histórias e critérios de aceitação, requisitos (#11), modelo de dados (#13), aceitação do incremento e README. | Revisão do PR #18 (requisitos e casos de uso). |
| David De Brito (`David-947`) | Scrum Master: `processo.md` (#12), organização do quadro, acompanhamento do WIP, registo da sprint e medidas de fluxo (#14). | Revisão do PR #16 (aplicação). |
| Faustino Marcos (`Fmarcos2023`) | Autenticação e perfis (#1) e turmas e alunos (#2), em conjunto com Guilherme; ocorrências com vários alunos (#3), medidas e acompanhamento (#4) e respectivos testes. | Revisão do PR #19 (modelo de dados e protótipo). |
| Guilherme Mota (`Mota35`) | Autenticação e perfis (#1) e turmas e alunos (#2), em conjunto com Faustino; histórico individual (#5), interface, testes e README (#15). | Revisão do PR #17 (`processo.md`). |

> **Nota de verificação:** no GitHub, as issues #1–#15 e os PRs #16–#24 foram todos criados pela conta `Pedro-Bernardo15`, e as revisões formais registadas são dessa mesma conta. A tabela acima é uma proposta de distribuição coerente com as responsabilidades da Actividade 2; o grupo deve confirmá-la ou corrigi-la com as evidências reais de cada membro.

## Medidas de fluxo (Actividade 13)

| Medida | Valor na Sprint 1 |
|---|---|
| Trabalho em curso (máximo atingido) | 2 itens (limite respeitado) |
| Débito (itens concluídos na sprint) | 10 issues (#1–#5 e #11–#15) |
| Idade do item mais antigo ainda em curso | 0 dias — nenhum item da sprint ficou em curso no fim; a issue aberta mais antiga é a #6, criada em 27/11 e ainda em «Pendências». |
| Tempo de ciclo de três issues concluídas | #1 — 1 dia; #2 — 2 dias; #3 — 3 dias (média de 2 dias). |

**Interpretação:** o débito de dez issues mostra que a equipa conseguiu fechar o âmbito planeado, e o WIP máximo de 2 confirma que o limite foi respeitado. O tempo de ciclo crescente (#1 → #3) acompanha o tamanho das histórias: a #3, com ocorrências de vários alunos, foi a mais complexa. Na Sprint 2 devemos dividir histórias grandes em issues menores e manter o limite de 2 itens em curso.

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
| Imagens para o relatório | Capturar no fim da sprint: quadro completo, PRs e revisões, este ficheiro e o resultado de `git log --oneline --graph`. |

**Etiqueta da sprint:** `sprint-1`, criada no commit `0c754a5`.
