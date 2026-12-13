<!-- Capa institucional: a página 1 do PDF é gerada a partir de docs/capa.html (logótipo em docs/capturas/logo-isptec.png). -->

<div align="center">
  <img src="capturas/logo-isptec.png" width="120" alt="Logótipo do ISPTEC">

  <br><br>

  **INSTITUTO SUPERIOR POLITÉCNICO DE TECNOLOGIAS E CIÊNCIAS**<br>
  **DEPARTAMENTO DE ENGENHARIA E TECNOLOGIAS**<br>
  **LICENCIATURA EM ENGENHARIA INFORMÁTICA**

  <br><br><br><br>

  **RELATÓRIO DO LAB #02 – MÉTODOS ÁGEIS:**<br>
  **CADERNETA DIGITAL DO COORDENADOR DE TURNO**

  <br>

  Engenharia de Software I · Turma M3 · Grupo 06
</div>

<br><br>

**Autores:**

| Membro | N.º de estudante |
|---|---|
| Pedro Bernardo | 20232603 |
| David Lopes de Brito | 20230013 |
| Faustino Marcos | 20230156 |
| Guilherme Mota | 20231264 |

**Repositório:** <https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1>

**Quadro Kanban:** <https://github.com/users/Pedro-Bernardo15/projects/3>

**Aplicação publicada:** não existe URL público. A aplicação executa localmente, conforme as instruções do `README.md` (backend na porta 3000 e frontend na porta 3001).

<div align="center">
  <br><br>
  **Luanda, 2026**
</div>

<!-- pagebreak -->

## 2. Índice

A numeração indicada é a página do PDF.

| Secção | Página |
|---|---|
| 3. Introdução | 3 |
| 4. Objectivos | 4 |
| 5. Parte I — Resultados das actividades 1 a 8 | 5 |
| 5.1 Actividade 1 — Manifesto Ágil | 5 |
| 5.2 Actividade 2 — Responsabilidades no Scrum | 5 |
| 5.3 Actividade 3 — Eventos adaptados à sprint | 6 |
| 5.4 Actividade 4 — Artefactos e compromissos | 7 |
| 5.5 Actividade 5 — Práticas do Kanban no quadro | 7 |
| 5.6 Actividade 6 — O que diz a investigação sobre o Kanban | 8 |
| 5.7 Actividade 7 — Scrum e Kanban em conjunto | 9 |
| 5.8 Actividade 8 — Verificar a inteligência artificial | 10 |
| 6. Parte II — Resultados das actividades 9 a 13 | 12 |
| 6.1 Actividade 9 — Repositório e quadro | 12 |
| 6.2 Actividade 10 — Lista do produto e casos de uso | 14 |
| 6.3 Actividade 11 — Ramos, pedidos de integração e revisão | 16 |
| 6.4 Visão geral das cinco sprints | 19 |
| 6.5 Sprint 1 — Semanas 1 e 2 | 20 |
| 6.6 Sprint 2 — Semanas 3 e 4 | 22 |
| 6.7 Sprint 3 — Semanas 5 e 6 | 24 |
| 6.8 Sprint 4 — Semanas 7 e 8 | 26 |
| 6.9 Sprint 5 — Semanas 9 e 10 | 28 |
| 6.10 Actividade 13 — Medidas de fluxo consolidadas | 30 |
| 7. O produto | 32 |
| 8. Conclusão — reflexão final (actividade 14) | 36 |
| 9. Referências e declaração do uso de inteligência artificial | 37 |
| 10. Anexos | 39 |

## 3. Introdução

O coordenador de turno de uma escola acompanha situações disciplinares que envolvem vários alunos, aplica medidas com prazo e tem de justificar o seguimento ao longo do tempo. Quando o registo está disperso por papel, perde-se o histórico, não se sabe que medida foi cumprida e repetem-se contactos que já tinham sido feitos.

A solução proposta pelo grupo é a **Caderneta Digital**, uma aplicação web que permite autenticar utilizadores por perfil, gerir a estrutura académica e os alunos, registar ocorrências com vários alunos, aplicar medidas com prazo, acompanhar o cumprimento e consultar o histórico individual. A aplicação inclui ainda encarregados e contactos, reuniões, relatórios por turma, notificações internas e gestão de utilizadores escolares.

O trabalho seguiu **Scrum** para dar cadência ao processo — cinco sprints, cada uma com duas semanas simuladas — e **Kanban** para tornar o fluxo visível, com cinco colunas, políticas explícitas e um limite de duas issues em curso. O produto e o processo foram registados no GitHub, com issues, ramos, pedidos de integração, revisões, etiquetas e capturas de ecrã.

## 4. Objectivos

**Objectivo do produto.** Disponibilizar uma caderneta digital que permita ao coordenador de turno registar e consultar ocorrências, medidas e acompanhamento dos alunos, gerir turmas e encarregados de educação e produzir relatórios por turma, com acesso por perfil, substituindo os registos em papel e reduzindo o tempo gasto em tarefas administrativas.

**Objectivos do processo.** O grupo definiu quatro objectivos de processo:

1. aplicar os cinco eventos do Scrum, adaptados a sprints de quatro dias reais que representam duas semanas simuladas;
2. manter um quadro Kanban público, com fluxo definido, limite de trabalho em curso e medidas calculadas com dados reais;
3. usar Git e GitHub com um ramo por issue, um pedido de integração com `Closes #n` e revisão antes da integração;
4. manter evidência verificável de cada semana simulada: commits, issues, pedidos de integração, registos de sprint e capturas de ecrã.

O âmbito do produto mínimo foi fixado nas cinco issues `MVP`: autenticação e perfis, turmas e alunos, ocorrências multi-aluno, medidas com acompanhamento e histórico do aluno. As restantes cinco issues de produto (#6–#10) foram ordenadas para as sprints seguintes.

<!-- pagebreak -->

## 5. Parte I — Resultados das actividades 1 a 8

Esta parte resume os resultados registados em [`processo.md`](../processo.md). As decisões são do grupo e as fontes oficiais estão citadas em cada secção e na lista final de referências.

### 5.1 Actividade 1 — Manifesto Ágil

| Valor do Manifesto | Decisão concreta do grupo | O que continua a ter valor no lado direito |
|---|---|---|
| **Indivíduos e interacções** mais do que processos e ferramentas | A interface foi demonstrada ao coordenador na revisão de cada sprint com incremento e o fluxo foi ajustado antes de escrever mais documentação; as reuniões diárias são conversas reais, não relatórios automáticos. | Git, quadro e Scrum continuam necessários para coordenar quatro dias de trabalho e guardar evidências. |
| **Software a funcionar** mais do que documentação exaustiva | Foram priorizados os cinco módulos do produto mínimo com testes automatizados; a documentação foi escrita em paralelo, curta e ligada ao código. | Requisitos, casos de uso e registos das sprints continuam exigidos e servem para defender o produto. |
| **Colaboração com o cliente** mais do que negociação de contrato | A demonstração curta foi enviada ao coordenador no fim da Sprint 1 e o retorno ficou registado; nos casos em que não houve retorno, o Product Owner representou o coordenador e isso ficou escrito. | O compromisso com o prazo e com os cinco módulos obrigatórios foi respeitado. |
| **Responder à mudança** mais do que seguir um plano rígido | A lista do produto foi reordenada quando o grupo percebeu que faltava o produto executável; as mudanças entraram na sprint seguinte, não a meio do ciclo. | O planeamento e o Objectivo da Sprint deram estabilidade e permitiram medir o progresso. |

**“Mais do que” não significa “em vez de”.** Privilegiar software a funcionar não significou abolir a documentação: significou escrever requisitos e critérios de aceitação suficientes para que cada issue pudesse ser testada, sem substituir a conversa com o coordenador por um contrato fechado. Os elementos do lado direito continuam presentes, apenas não dominam a decisão. Fonte: BECK et al. (2001).

### 5.2 Actividade 2 — Responsabilidades no Scrum

| Membro | Responsabilidade (*accountability*) | Tarefas concretas no projecto |
|---|---|---|
| Pedro Bernardo (`Pedro-Bernardo15`) | Product Owner e membro da equipa de desenvolvimento | Representar o coordenador de turno, ordenar a lista do produto, escrever histórias e critérios de aceitação, aceitar ou rejeitar incrementos na revisão. |
| David De Brito (`DAVID-947`) | Scrum Master | Garantir que os eventos acontecem e são registados, ajudar a remover impedimentos, acompanhar as medidas de fluxo e o limite de WIP. |
| Guilherme Mota (`Mota35`) | Developer | Implementar a aplicação — backend, base de dados e frontend — e os respectivos testes. |
| Faustino Marcos (`Fmarcos2023`) | Developer | Implementar requisitos, estrutura inicial do frontend e verificação; apoiar ocorrências, medidas e testes. |

**Responsabilidades e papéis.** O Scrum Guide 2020 fala em *accountabilities* e não em *roles* porque um membro pode assumir mais do que uma responsabilidade e o que importa é o resultado pelo qual responde, não o título. No grupo, o Product Owner também programou e o Scrum Master também reviu código; o que não podia acontecer era ninguém responder pelo valor do produto, pelo processo ou pelo incremento. Fonte: SCHWABER; SUTHERLAND (2020), secção “Scrum Team”.

### 5.3 Actividade 3 — Eventos adaptados à sprint

As sprints duraram **quatro dias reais**, correspondentes a **duas semanas simuladas**. A tabela apresenta os cinco eventos, a duração máxima indicada pelo Guia para uma sprint de um mês, a duração escolhida e o resultado de cada evento.

| Evento | Propósito | Participantes | Duração máxima do Guia | Duração do grupo | O que sai do evento |
|---|---|---|---|---|---|
| **Sprint** | Criar um incremento valioso e utilizável. | Equipa Scrum; interessados na revisão. | 1 mês | 4 dias | Incremento utilizável no fim dos quatro dias. |
| **Planeamento da Sprint** | Definir o Objectivo da Sprint e escolher as issues. | Product Owner, Scrum Master e Developers. | Até 8 h | 45 min | Objectivo e lista da sprint no ficheiro `sprints/sprint-N.md`. |
| **Reunião diária** | Inspeccionar o progresso e ajustar o plano do dia. | Developers. | Até 15 min | 13 min | Plano do dia e impedimentos registados no ficheiro da sprint. |
| **Revisão da Sprint** | Inspeccionar o incremento e decidir adaptações. | Equipa Scrum e interessados. | Até 4 h | 37 min | Demonstração curta, retorno do coordenador e actualização da lista do produto. |
| **Retrospectiva** | Analisar como correu a sprint e planear melhorias. | Equipa Scrum. | Até 3 h | 30 min | Uma melhoria concreta para a sprint seguinte. |

**Justificação.** Como cada sprint durou apenas quatro dias, os eventos foram reduzidos sem lhes retirar o propósito. O planeamento de 45 minutos chegou para definir o Objectivo e escolher as issues. A reunião diária passou a ser **escrita**, com três linhas registadas no ficheiro da sprint, para que todos acompanhassem o progresso sem interromper o trabalho. A revisão e a retrospectiva ocuparam uma sessão de 67 minutos: primeiro a demonstração de sete minutos e o retorno do coordenador, depois as melhorias para a sprint seguinte. Fonte: SCHWABER; SUTHERLAND (2020), secção “Scrum Events”.

### 5.4 Actividade 4 — Artefactos e compromissos

**Objectivo do Produto.** Até ao fim do projecto, disponibilizar uma caderneta digital que permita ao coordenador de turno registar e consultar ocorrências, medidas e acompanhamento dos alunos, gerir turmas e encarregados de educação e produzir relatórios por turma, com acesso por perfil, substituindo os registos em papel e reduzindo o tempo gasto em tarefas administrativas.

**Definição de Pronto.** Um item só conta como concluído quando: os critérios de aceitação foram verificados; o código foi integrado na `main` através de um pedido de integração; o pedido foi revisto por outro membro; os testes automatizados passam, quando aplicável; não há erros críticos nos percursos principais; e a documentação e o `README` foram actualizados.

| Artefacto | Compromisso | Para que serve |
|---|---|---|
| **Product Backlog** | **Product Goal** | Dá um objectivo de longo prazo e permite ordenar os itens por valor. |
| **Sprint Backlog** | **Sprint Goal** | Dá foco à sprint e permite ajustar tarefas sem perder o objectivo. |
| **Incremento** | **Definition of Done** | Garante que “concluído” significa o mesmo para todos. |

**Decisão de âmbito: perfil Funcionário.** O enunciado descreve um funcionário apenas como testemunha, sem lhe atribuir perfil de acesso. O grupo manteve o perfil `funcionario` como extensão de apoio ao registo diário, mas reduzido ao mínimo: consulta turmas, alunos, o histórico operacional (ocorrências e medidas) e as suas notificações, e registra ocorrências e medidas. Em 13/12/2026 o acesso foi apertado: encarregados, contactos e reuniões passaram a ser visíveis apenas ao Coordenador e à Direcção, tanto nas rotas como no histórico do aluno. A decisão está em `docs/requisitos.md` (actor, RF09, RN06 e RN07), no manual do `README` e na matriz `permissions.js`.

**Item que não cumpre a Definição de Pronto.** Segundo o Guia, não faz parte do incremento, não pode ser libertado nem apresentado na revisão e volta para a lista do produto. O grupo não baixou a Definição de Pronto para o item “passar”: registou o que faltava e replaneou-o. Foi o que aconteceu às issues #6–#10 nas sprints 2 a 4.

### 5.5 Actividade 5 — Práticas do Kanban no quadro

| Prática | O que significa | Como apareceu no GitHub Projects |
|---|---|---|
| **Definir e visualizar o fluxo** | Tornar explícito o caminho do item, com estados e políticas claras. | Colunas **Pendências → Pronto para iniciar → Em curso → Em revisão → Concluído**; cada cartão é uma issue; os campos `Status` e `Iteration` mostram o estado e a sprint. |
| **Gerir activamente os itens** | Controlar o trabalho em curso, desbloquear itens e evitar que envelheçam. | Mover o cartão quando o estado muda; respeitar o limite de WIP; identificar impedimentos na reunião diária; actualizar prioridades. |
| **Melhorar o fluxo** | Estudar o sistema e ajustar o processo. | Medir WIP, débito, idade do item mais antigo e tempo de ciclo; revisar na retrospectiva e ajustar colunas, políticas ou limite. |

| Coluna | O que significa um item estar aqui |
|---|---|
| **Pendências** | Item da lista do produto ainda não preparado ou priorizado para a sprint. |
| **Pronto para iniciar** | Item com critérios de aceitação e responsável definidos, que pode ser puxado. |
| **Em curso** | Item a ser implementado; conta para o trabalho em curso (WIP). |
| **Em revisão** | Item com pedido de integração aberto, à espera de revisão. |
| **Concluído** | Item que cumpre a Definição de Pronto e cujo pedido foi integrado. |

**Limite de trabalho em curso: 2 itens em “Em curso”.** A equipa tem quatro membros, mas o trabalho está organizado em duas frentes principais — aplicação e documentação/testes. Um limite de 2 obriga a terminar antes de começar, reduz a troca de contexto e deixa capacidade para revisões. O Scrum Master verifica o quadro no início de cada reunião diária; se já houver dois itens em curso, nenhum item novo é puxado. Uma excepção só é aceite para um bloqueio crítico e fica registada na daily. Fonte: *The Kanban Guide* (2025.5); GitHub Docs, “Customizing the board layout”.

### 5.6 Actividade 6 — O que diz a investigação sobre o Kanban

O artigo de Ahmad, Markkula e Oivo (2013) é uma revisão sistemática da literatura sobre Kanban no desenvolvimento de software. Os autores analisaram 492 artigos e identificaram 19 estudos primários relevantes, a partir dos quais recolheram benefícios e desafios.

**Dois benefícios relatados.** (1) **Melhoria do tempo de entrega** — as equipas relataram que o Kanban ajudou a entregar software mais depressa. (2) **Melhoria da comunicação e coordenação** — o quadro tornou o trabalho e as prioridades visíveis, melhorando a comunicação e a coordenação. O estudo refere ainda melhoria da qualidade, consistência das entregas e diminuição de defeitos reportados.

**Dois desafios relatados.** (1) **Falta de conhecimento e de formação especializada** — as equipas tiveram dificuldade em compreender e aplicar os princípios e práticas sem formação adequada. (2) **Questões organizacionais** — dificuldades ligadas à estrutura e ao funcionamento da organização, além da ferramenta.

**Desafio escolhido: falta de conhecimento e de formação especializada.** Para o reduzir, o grupo realizou uma sessão interna de 20 minutos no primeiro dia da Sprint 3 sobre WIP, medidas de fluxo e regras do quadro; criou uma lista de verificação de uma página no `processo.md`; o Scrum Master acompanhou o primeiro movimento de cartão de cada membro; e o desafio foi revisto em todas as retrospectivas. A verificação na retrospectiva consistiu em confirmar se o WIP máximo ficou em 2 ou menos, se os cartões foram movidos no próprio dia e se algum item ficou parado sem justificação. Fonte: AHMAD; MARKKULA; OIVO (2013).

![Quadro do GitHub Projects no fim da Sprint 1](evidencias/quadro-sprint-1.png)

*Figura 1 — Quadro no fim da Sprint 1: 10 itens em «Concluído», 5 em «Pendências» e WIP de 2 em «Em curso». Captura histórica recuperada do repositório.*

### 5.7 Actividade 7 — Scrum e Kanban em conjunto

| Critério | Scrum | Kanban | O que o grupo fez |
|---|---|---|---|
| **Ritmo das entregas** | Sprints de duração fixa; incremento no fim de cada sprint. | Fluxo contínuo, sem iterações obrigatórias. | A sprint de 4 dias reais foi a cadência de planeamento, revisão e retrospectiva; dentro dela o trabalho fluiu pelas colunas e um item foi entregue quando cumpriu a Definição de Pronto. |
| **Responsabilidades** | Product Owner, Scrum Master e Developers. | Não prescreve responsabilidades. | Mantiveram-se as responsabilidades do Scrum; o Scrum Master acumulou a leitura do fluxo — WIP, itens parados e medidas — antes de cada daily. |
| **Mudanças a meio do ciclo** | A sprint protege o foco; mudanças entram na sprint seguinte. | Mudanças são esperadas; o limite de WIP controla a entrada. | Pedidos novos foram para a lista do produto. Só entravam na sprint a decorrer com troca equivalente aceite pelo Product Owner, registada na daily e no ficheiro da sprint. |
| **Medidas usadas** | Não prescreve medidas. | WIP, débito, tempo de ciclo e idade do item. | Foram usadas as quatro medidas da Actividade 13, calculadas com datas e estados reais. |

**Do Scrum veio a estrutura:** a sprint de duração fixa, os cinco eventos, o Objectivo do Produto e o Objectivo da Sprint, a Definição de Pronto e as três responsabilidades. **Do Kanban veio a gestão do trabalho dentro do ciclo:** as cinco colunas, a política de cada coluna, o limite de 2 itens em curso e as medidas de fluxo. Sem o Kanban, o grupo teria sprints mas não veria onde o trabalho estava parado; sem o Scrum, teria um quadro mas nenhum momento marcado para decidir prioridades e aceitar o incremento.

| Evento do Scrum | Medida de fluxo | Como foi usada |
|---|---|---|
| Reunião diária | WIP e idade dos itens em curso | Com o WIP no limite, não se puxava trabalho novo; um item parado há mais de um dia era tratado como impedimento. |
| Revisão da Sprint | Débito e tempo de ciclo | Mostrou ao coordenador quantos itens ficaram prontos e quanto tempo demorou cada um. |
| Retrospectiva | WIP máximo, tempo de ciclo e idade do item mais antigo | Permitiu comparar previsto e realizado e escolher uma melhoria concreta. |
| Planeamento da Sprint | Débito das sprints anteriores | Ajudou a escolher trabalho compatível com a capacidade real. |

**Ferramentas adicionais.** GitHub Projects (quadro, vistas e campo `Iteration`), Git e GitHub (ramos, pedidos, revisões e etiquetas), Node.js 18 com `node:http` (servidor sem dependências), ficheiro JSON (persistência local), `node:test` (testes), HTML/CSS/JavaScript (interface), WhatsApp (marcação das reuniões e envio da demonstração curta) e Vercel como opção não usada. O critério de escolha foi usar ferramentas já no fluxo do grupo, sem custo de instalação. Fonte: *The Kanban Guide for Scrum Teams* (2021); SCHWABER; SUTHERLAND (2020).

### 5.8 Actividade 8 — Verificar a inteligência artificial

| Campo | Registo |
|---|---|
| **Ferramenta** | OpenCode (agente Big Pickle) |
| **Data** | 3 de Dezembro de 2026 |
| **Pergunta** | «Quais são os papéis do Scrum e os seus eventos?» |
| **Finalidade** | Comparar a resposta com o Scrum Guide 2020 e retirar uma regra de verificação para o grupo |

**Resposta obtida (síntese fiel).** O Scrum tem três papéis — Product Owner, Scrum Master e Developers; os eventos são a Sprint, o Planeamento, a Reunião Diária, a Revisão e a Retrospectiva; as sprints duram normalmente entre 2 e 4 semanas; o Product Owner gere o Product Backlog e o Scrum Master facilita os eventos e remove impedimentos; os artefactos são o Product Backlog, o Sprint Backlog e o Incremento, e a Definition of Done indica quando um item está concluído.

| Afirmação da resposta | O que diz o Guia | Secção |
|---|---|---|
| «Três papéis do Scrum» | O Guia de 2020 substituiu *roles* por **accountabilities** e apresenta uma única Scrum Team com três responsabilidades, sem subequipas. | “Scrum Team” |
| «As sprints duram normalmente entre 2 e 4 semanas» | A sprint tem **duração fixa de um mês ou menos**. O Guia não impõe um mínimo de duas semanas nem apresenta 2–4 semanas como regra. | “The Sprint” |
| Lista os artefactos sem os **compromissos** | Cada artefacto tem um compromisso: **Product Goal**, **Sprint Goal** e **Definition of Done**. A resposta omite o Product Goal. | “Scrum Artifacts” |
| Apresenta a Sprint como mais um evento | A Sprint é o **contentor dos restantes eventos**. | “Scrum Events” |

**Conclusão.** A resposta é um resumo aceitável para quem nunca ouviu falar de Scrum, mas contém um termo desactualizado («papéis»), uma regra de duração que o Guia não estabelece, uma omissão (o Product Goal) e uma imprecisão (a Sprint como evento isolado). Não pode ser usada como fonte: serve, no máximo, para levantar hipóteses que depois se confirmam no Guia.

**Regras de uso da IA adoptadas pelo grupo.** (1) A IA não é fonte: toda a afirmação sobre Scrum, Kanban, Git ou GitHub é confirmada numa fonte oficial e a secção é citada. (2) Cada uso relevante é registado com ferramenta, data, pergunta e finalidade. (3) Nenhum membro integra código que não saiba explicar; o código é lido, executado e coberto por testes. (4) Nenhuma acção no GitHub é feita em nome de outra pessoa. (5) Não se colam dados pessoais reais em ferramentas externas; usam-se apenas os dados fictícios, em cumprimento da Lei n.º 22/11. (6) O texto é revisto e adaptado pelo grupo. (7) Cada resultado é verificado por outro membro; no código, a revisão do pedido de integração é o momento dessa verificação. (8) A responsabilidade final é humana.

<!-- pagebreak -->

## 6. Parte II — Resultados das actividades 9 a 13

### 6.1 Actividade 9 — Repositório e quadro

| Requisito | Como está cumprido | Evidência |
|---|---|---|
| Repositório público | Visibilidade `public`, ramo principal `main`. | [Repositório](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1) |
| README com nome, turma, membros e links | `README.md` com identificação, repositório, quadro e documentação. | [README](../README.md) |
| Membros como colaboradores | `Pedro-Bernardo15` (administrador), `DAVID-947` e `Fmarcos2023` (escrita); o convite para `Mota35` ficou pendente de aceitação. | [Colaboradores](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/settings/access) |
| Quadro ligado ao repositório e público | Projecto «Caderneta Digital — Grupo 06», ligado ao repositório, com as cinco colunas do fluxo. | [Quadro](https://github.com/users/Pedro-Bernardo15/projects/3) |
| Campo de iteração com cinco sprints e datas | Datas definidas para as cinco sprints; a atribuição às issues ficou incompleta. | [Vista «Lista do Produto»](https://github.com/users/Pedro-Bernardo15/projects/3/views/3) |
| Vista «Lista do produto» | Todas as issues ordenadas por prioridade. | [`views/3`](https://github.com/users/Pedro-Bernardo15/projects/3/views/3) |
| Vista «Sprint actual» | Filtro `Sprint:@current`, só com as issues da sprint em curso. | [`views/2`](https://github.com/users/Pedro-Bernardo15/projects/3/views/2) |
| `judsonp` com permissão de escrita | Estado do convite por confirmar; não foi possível verificar a aceitação. | [Acesso ao projecto](https://github.com/users/Pedro-Bernardo15/projects/3/settings/access) |
| Quadro aberto em janela anónima | Verificado sem sessão iniciada. | — |

| Sprint | Datas no campo `Iteration` |
|---|---|
| Sprint 1 | 24 a 27 de Novembro de 2026 |
| Sprint 2 | 28 de Novembro a 1 de Dezembro de 2026 |
| Sprint 3 | 2 a 5 de Dezembro de 2026 |
| Sprint 4 | 6 a 9 de Dezembro de 2026 |
| Sprint 5 | 10 a 13 de Dezembro de 2026 |

![Campo de iteração do projecto](evidencias/quadro-iteracoes.png)

*Figura 2 — Campo `Iteration` com as cinco sprints e as respectivas datas.*

![Vista «Sprint actual»](evidencias/vista-sprint-atual.png)

*Figura 3 — Vista «Sprint actual» com o filtro `Sprint:@current`. A vista abriu sem itens; a atribuição de `Iteration` ficou incompleta. É uma lacuna assumida, não um resultado inventado.*

![Vista «Lista do Produto»](evidencias/vista-lista-produto.png)

*Figura 4 — Vista «Lista do Produto» no fecho: as 15 issues de produto e de apoio aparecem em «Concluído».*

**Lacuna assumida.** O token disponível para automatizar o GitHub não tinha os âmbitos `read:project`/`project`. Por isso, os cartões não foram movidos por API e a atribuição de `Iteration` ficou incompleta. O grupo preferiu declarar a lacuna a inventar um estado que o quadro não mostra. A composição do quadro no fim de cada sprint foi capturada quando existia; não há capturas preservadas do fim das sprints 2, 3 e 4.

### 6.2 Actividade 10 — Lista do produto e casos de uso

**Actores e perfis.** O Coordenador de Turno tem acesso completo; a Direcção tem leitura, incluindo relatórios; o Funcionário lê turmas, alunos e o histórico operacional, registra ocorrências e medidas e não acede a encarregados, contactos, reuniões, relatórios ou utilizadores. O **Tempo** é um actor não humano que acciona prazos e lembretes. O Encarregado de Educação e o Professor são **interessados**, não actores, porque não têm acesso ao sistema nesta versão.

**Requisitos.** O documento [`docs/requisitos.md`](requisitos.md) contém **15 requisitos funcionais (RF01–RF15)** na forma «O sistema deve permitir que…», com a origem; **9 requisitos não funcionais (RNF01–RNF09)** classificados em De produto, Organizacional e Externo, cada um com medida de verificação; e **8 regras de negócio (RN01–RN08)** separadas dos requisitos não funcionais. As **10 histórias de utilizador (HU-01–HU-10)** estão escritas nas issues #1–#10, com critérios de aceitação. As issues #1–#5 têm a etiqueta `MVP`.

| UC | Caso de uso | Actor principal | RF / RN / RNF | Issue |
|---|---|---|---|---|
| UC01 | Gerir turmas e alunos | Coordenador | RF03, RF04; RNF01–RNF03 | [#2](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/2) |
| UC02 | Registar ocorrência | Coordenador, Funcionário | RF05, RF06; RN01; RNF01–RNF04 | [#3](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/3) |
| UC03 | Registar medida | Coordenador, Funcionário | RF07; RN02, RN03; RNF01–RNF04 | [#4](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/4) |
| UC04 | Registar cumprimento | Coordenador, Funcionário | RF08; RN03; RNF01, RNF04 | [#4](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/4) |
| UC05 | Consultar histórico do aluno | Coordenador, Direcção, Funcionário | RF09; RN05–RN07; RNF01–RNF03 | [#5](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/5) |
| UC06 | Gerir encarregados e contactos | Coordenador | RF10, RF11; RN07; RNF01–RNF05 | [#6](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/6) |
| UC07 | Agendar reunião | Coordenador | RF12; RN07; RNF01–RNF03 | [#7](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/7) |
| UC08 | Consultar relatórios | Coordenador, Direcção | RF14; RN05, RN06; RNF01–RNF03 | [#8](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/8) |
| UC09 | Consultar lembretes | Coordenador; actor Tempo | RF13; RN02, RN03; RNF01–RNF03 | [#9](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/9) |
| UC10 | Gerir utilizadores e perfis | Coordenador | RF15; RN04; RNF04 | [#10](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/10) |

As especificações completas de **UC02 — Registar ocorrência** e **UC03 — Registar medida** seguem os dez campos do método do Lab #03. O diagrama usa a notação UML: actores fora do sistema, elipses dentro do limite e associações simples; o identificador `UCxx` fica na tabela e nas especificações, não nas elipses. Documentação completa em [`docs/casos-de-uso.md`](casos-de-uso.md).

![Diagrama UML de casos de uso da Caderneta Digital](casos-de-uso.svg)

*Figura 5 — Diagrama de casos de uso (UML 2.5.1), com os actores Coordenador, Direcção, Funcionário e Tempo.*

**Ordenação da lista do produto.** (1) Autenticação/perfis, turmas/alunos, ocorrências, medidas e histórico (#1–#5) são o produto mínimo e pré-requisito de todos os cenários. (2) Encarregados e contactos (#6), porque o segundo cenário depende destes dados, mas o produto mínimo pode ser demonstrado só com medidas. (3) Reuniões (#7), passo seguinte do acompanhamento. (4) Relatórios (#8) e notificações (#9), necessários ao terceiro cenário e à redução de faltas de acompanhamento. (5) Gestão de utilizadores (#10), porque as contas de demonstração chegaram na Sprint 1.

**Propostas e rejeições justificadas.** Acrescentar o campo «gravidade» na ocorrência e o indicador «medidas por cumprir» no painel. Adiar a publicação online, por falta de tempo; fica como opção valorizada. Rejeitar o envio por correio/SMS, por falta de credenciais, e o acesso directo dos encarregados ao sistema, porque a Lei n.º 22/11 exige cuidado com dados pessoais e o pedido original prevê o contacto pelo coordenador. A rastreabilidade completa `RF → UC → RN/RNF → issue` está em [`docs/requisitos.md`](requisitos.md) §8.

### 6.3 Actividade 11 — Ramos, pedidos de integração e revisão

O grupo trabalhou com ramos por assunto e pedidos de integração para a `main`, com `Closes #n` no corpo. Dos 18 pedidos, 16 foram integrados e 2 foram encerrados sem integração. A tabela lista os pedidos por membro.

| Membro | Pedidos de integração |
|---|---|
| **Pedro Bernardo** (`Pedro-Bernardo15`) | [#16](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/pull/16) aplicação da Sprint 1 · [#17](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/pull/17) processo da Parte I · [#18](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/pull/18) requisitos e casos de uso · [#19](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/pull/19) modelo de dados e protótipo · [#20](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/pull/20) registo da Sprint 1 · [#21](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/pull/21) ajustes finais · [#22](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/pull/22) evidências finais · [#23](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/pull/23) README · [#24](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/pull/24) versão limpa · [#27](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/pull/27) coerência da Sprint 2 · [#29](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/pull/29) tabela da Sprint 2 · [#30](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/pull/30) registo da Sprint 3. |
| **David De Brito** (`DAVID-947`) | [#25](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/pull/25) lista do produto e casos de uso (integrado) · [#26](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/pull/26) alinhamento da Sprint 2 (encerrado sem integração) · [#28](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/pull/28) alinhamento da Sprint 2 (encerrado sem integração, redundante com o #29) · [#31](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/pull/31) capa institucional do relatório final (integrado) · [#32](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/pull/32) correcção dos 7 erros verificados no sistema (integrado) · [#33](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/pull/33) botão para remover aluno da ocorrência (integrado). |
| **Faustino Marcos** (`Fmarcos2023`) | Sem pedidos de integração próprios; contribuiu com commits directos na Sprint 4. |
| **Guilherme Mota** (`Mota35`) | Sem pedidos de integração próprios; a aplicação que serviu de base à Sprint 5 foi integrada por commits directos. |

**Revisões.** Os pedidos #25, #31, #32 e #33 (abertos por David De Brito) têm revisão registada de outro membro (Pedro Bernardo): «Verificação feita e validada pelo grupo» (#25), «Actualização na capa do relatório» (#31), «Erros do sistema corrigidos» (#32) e aprovação formal no #33; no #25, a resposta de David De Brito que explica as correcções do commit `76421f7` é anterior a essa revisão formal — está registada às 22h10 e a revisão às 22h39 —, pelo que a ordem dos comentários não deve ser lida como revisão seguida de resposta. Os #16–#23 foram revistos pelo próprio autor, com um comentário de verificação — uma revisão fraca, porque não houve segundo par. O #24, o #26, o #27, o #28, o #29 e o #30 não têm revisão registada. **Oito dos doze pedidos de Pedro Bernardo foram auto-revistos.** Esta é a maior fragilidade da Actividade 11: a Definição de Pronto exigia revisão por outro membro e, em parte dos pedidos, não foi cumprida (situação corrigida nos pedidos finais #31–#33).

**Classificação dos comentários.** Foram analisados os doze comentários de revisão disponíveis (onze revisões e uma resposta do autor). A classificação segue as categorias pedidas no enunciado e inspiradas em Bacchelli e Bird (2013).

| PR | Autor do comentário | Tipo predominante | Conteúdo |
|---|---|---|---|
| #16 | Pedro (autor) | Solução alternativa / melhoria | Confirma `scrypt` com salt, verificação em tempo constante e controlo de perfil; sugere persistir sessões e adicionar protecção CSRF. |
| #17 | Pedro (autor) | Defeito / omissão | Confirma a justificação das durações; detecta marcadores de nomes a substituir pelos nomes reais. |
| #18 | Pedro (autor) | Verificação / conformidade | Confirma critérios de aceitação testáveis e ordenação justificada. |
| #19 | Pedro (autor) | Verificação / conformidade | Confirma relações muitos-para-muitos e ligação do protótipo a heurísticas e WCAG. |
| #20 | Pedro (autor) | Verificação / conformidade | Confirma quatro dailies e quatro medidas com interpretação e acção de melhoria. |
| #21 | Pedro (autor) | Verificação + processo | Confirma guia e capturas; sugere actualizar a etiqueta `sprint-1` depois do merge. |
| #22 | Pedro (autor) | Verificação + processo | Confirma o estado final do quadro e o `git log`; repete a sugestão da etiqueta. |
| #23 | Pedro (autor) | Verificação + processo | Confirma o README limpo; repete a sugestão da etiqueta. |
| #25 | David (autor) | Partilha de conhecimento | Explica as correcções feitas no commit `76421f7` e o que ficou para um PR separado (comentário anterior à revisão formal). |
| #25 | Pedro (revisor) | Verificação / conformidade | «Verificação feita e validada pelo grupo», sem comentário substantivo. |
| #31 | Pedro (revisor) | Verificação / conformidade | «Actualização na capa do relatório» (aprovação da capa institucional e do PDF). |
| #32 | Pedro (revisor) | Verificação / conformidade | «Erros do sistema corrigidos» (aprovação das correcções de sistema e novos testes). |

**Contagem por tipo.** Verificação/conformidade: 9 comentários; solução alternativa/melhoria: 1; defeito/omissão: 1; processo: 3 (incluídos nos comentários que acumulam verificação); partilha de conhecimento: 1. Nenhum comentário foi feito em linha sobre uma alteração de código; todos foram comentários gerais no pedido de integração.

**Comparação com Bacchelli e Bird (2013).** O estudo acompanhou revisões na Microsoft e mostrou que a revisão moderna é leve e informal, que os defeitos são apenas uma parte dos comentários e que a partilha de conhecimento e a consciência da equipa são resultados importantes; mostrou também uma diferença entre o que os programadores esperam da revisão — encontrar defeitos — e o que ela realmente produz. O padrão do grupo é coerente com a primeira conclusão: a maioria dos comentários foi de verificação e conformidade e apenas um apontou um defeito ou omissão. Mas o grupo fica abaixo do estudo nos pedidos sem segundo revisor: a auto-revisão de oito pedidos não cria nem o segundo par nem a partilha de conhecimento que o estudo descreve. A resposta do David no #25 é o único exemplo claro de partilha de conhecimento, e os #31–#33 já seguiram a revisão por outro membro. A melhoria para o futuro é simples: **um revisor diferente do autor em todos os pedidos**, com pelo menos um comentário em linha quando há código.

![Lista de pedidos de integração no fecho](evidencias/pull-requests-final.png)

*Figura 6 — Lista de pedidos de integração no fecho: 18 pedidos, 0 abertos, 18 fechados (16 integrados e 2 encerrados sem integração).*

![Revisão do PR #16](evidencias/pr-16-revisao-recorte.png)

*Figura 7 — Revisão do PR #16, feita pelo próprio autor. O comentário confirma os controlos de segurança e sugere duas melhorias.*

![Revisão do PR #25 por outro membro](evidencias/pr-25-revisao-recorte.png)

*Figura 8 — PR #25, o único pedido de David De Brito revisto por outro membro, com a resposta do autor a explicar as correcções.*

### 6.4 Visão geral das cinco sprints

| Sprint | Datas | Semanas simuladas | Objectivo | Issues | Incremento | Etiqueta |
|---|---|---|---|---|---|---|
| 1 | 24–27/11/2026 | 1 e 2 | Protótipo com os cinco módulos mínimos | #1–#5, #11–#15 | Aplicação executável na etiqueta `sprint-1` | `sprint-1` (`0c754a5`) |
| 2 | 28/11–1/12/2026 | 3 e 4 | Encarregados, contactos, reuniões e relatórios | #6–#8 | Nenhum | **Não criada** |
| 3 | 2–5/12/2026 | 5 e 6 | Fechar #6 e #7 e demonstrar | #6, #7 | Nenhum (trabalho documental) | **Não criada** |
| 4 | 6–9/12/2026 | 7 e 8 | Iniciar a aplicação real; #8 e #9 | #6–#9 | Documentação e esqueleto de frontend | `sprint-4` (`83642f7`) |
| 5 | 10–13/12/2026 | 9 e 10 | Consolidar a aplicação e fechar #6–#10 | #6–#10 | Aplicação completa, testada e documentada | `sprint-5` |

**Nota de método.** Só a Sprint 1 tem reuniões diárias registadas no próprio dia. Nas sprints 2 a 4, e também na 5, as dailies e as retrospectivas foram reconstruídas a partir dos commits, dos testes e do estado das issues; não há actas escritas no dia. Esta falha é assumida em cada capítulo e nas limitações finais. As etiquetas `sprint-2` e `sprint-3` nunca foram criadas.

<!-- pagebreak -->

### 6.5 Sprint 1 — Semanas 1 e 2

**Datas:** 24 a 27 de Novembro de 2026. **Semanas simuladas:** Semana 1 (24–25/11) e Semana 2 (26–27/11). **Etiqueta:** `sprint-1` (`0c754a5`). **Estado:** concluída. **Ficheiro:** [`sprints/sprint-1.md`](../sprints/sprint-1.md).

**Objectivo da Sprint.** «Ter uma noção daquilo que posteriormente será feito da Caderneta Digital que permita autenticar utilizadores por perfil, gerir turnos, turmas e alunos, registar ocorrências com vários alunos e consultar o histórico individual, acompanhada de testes automatizados e da documentação mínima da Parte I.»

**Planeamento (24/11).** Foram escolhidas dez issues: as cinco `MVP` (#1–#5) e cinco de apoio (#11–#15), respectivamente requisitos e diagrama, `processo.md`, modelo de dados e protótipo, registo da sprint e testes/README. O quadro foi organizado nas cinco colunas.

#### Semana 1 (24–25 de Novembro)

- **24/11 — reunião diária.** Planeamento concluído; lista da sprint fechada com dez issues. Plano: escrever histórias e critérios de aceitação das issues #1–#5 e preparar a documentação. Sem impedimentos.
- **25/11 — reunião diária.** Plano: concluir a autenticação e começar a gestão de turmas e alunos (#2). Impedimento: dúvida sobre a diferença entre o perfil de coordenador e o de funcionário, resolvida com o Product Owner.

#### Semana 2 (26–27 de Novembro)

- **26/11 — reunião diária.** Plano: integrar #1 por pedido de integração e avançar com #2. Sem impedimentos.
- **27/11 — reunião diária.** Plano: fechar a sprint, preparar a demonstração e realizar a retrospectiva. Impedimento: a integração final demorou mais do que o previsto; o grupo decidiu integrar os pedidos pequenos em sequência para reduzir conflitos.

**Revisão e retrospectiva.** As dez issues foram fechadas em 27/11 e a etiqueta `sprint-1` foi criada. O ficheiro da sprint **não tem acta autónoma** da revisão nem da retrospectiva; a evidência disponível é o fecho das issues, a etiqueta, o quadro no fim da sprint e os comentários dos pedidos #16–#23. Esta é uma lacuna de registo, não um evento inventado. A revisão está assinalada como realizada nos comentários dos pedidos #16–#23, mas o ficheiro da sprint não contém acta da demonstração nem do retorno do coordenador; o Product Owner representou o coordenador quando não houve retorno formal.

**Contribuições.** O histórico da Sprint 1 tem **24 commits**, todos assinados por Pedro Bernardo, incluindo os commits de integração. A tabela de responsáveis do planeamento — Guilherme Mota e Faustino Marcos nas issues de aplicação, David De Brito no processo e registo — representa a **intenção** de distribuição, não a autoria que o Git mostra. A divergência fica registada; não foi corrigida artificialmente.

| Membro | Contribuição registada | Revisão |
|---|---|---|
| Pedro Bernardo | Aplicação, documento de requisitos, modelo de dados, protótipo, integração dos nove pedidos e etiqueta. | Revisão dos próprios pedidos #16–#23. |
| David De Brito | Responsável planeado pelo `processo.md` e pelo registo da sprint. | Sem revisão registada. |
| Guilherme Mota | Responsável planeado pela autenticação, turmas/alunos, histórico e testes. | Sem revisão registada. |
| Faustino Marcos | Responsável planeado pelas ocorrências, medidas e testes. | Sem revisão registada. |

**Medidas de fluxo.** WIP máximo: **2** (limite cumprido). Débito: **5 issues de produto + 5 de apoio**. Tempo de ciclo: **inferior a 1 dia** para #1–#5, criadas e fechadas no mesmo intervalo — o valor não reflecte o trabalho real, que já estava feito quando as issues foram abertas. Idade do item mais antigo no fim: **0** (nenhum item de produto em curso). Commits: **24**.

![Ficheiro sprints/sprint-1.md](evidencias/sprint-1.png)

*Figura 9 — Início do ficheiro `sprints/sprint-1.md`, com o planeamento e a lista de issues da sprint.*

<!-- pagebreak -->

### 6.6 Sprint 2 — Semanas 3 e 4

**Datas:** 28 de Novembro a 1 de Dezembro de 2026. **Semanas simuladas:** Semana 3 (28–29/11) e Semana 4 (30/11–1/12). **Etiqueta:** não criada. **Estado:** concluída **sem incremento de produto verificável**. **Ficheiro:** [`sprints/sprint-2.md`](../sprints/sprint-2.md).

**Objectivo da Sprint.** «Noções de como completar o núcleo de acompanhamento do coordenador, acrescentando o registo de encarregados e contactos, o agendamento de reuniões e os relatórios por turma, sem baixar a qualidade nem o fluxo alcançado na Sprint 1.»

**Planeamento (28/11).** Foram escolhidas #6, #7 e #8; #9 e #10 ficaram previstas mas não iniciadas. A distribuição foi corrigida em 5/12 para seguir o mapa de `docs/requisitos.md` §5: #6 na Sprint 2, #7 na Sprint 3, #8 e #9 na Sprint 4 e #10 na Sprint 5.

#### Semana 3 (28–29 de Novembro)

- **28/11 — reunião diária.** Plano: começar o modelo de encarregados e contactos (#6) e o agendamento de reuniões (#7). Impedimento: não havia dados reais de encarregados; o grupo decidiu usar dados fictícios e manter o anonimato.
- **29/11 — reunião diária.** Plano: terminar #6 e passar #7 a revisão; preparar #8. Sem impedimentos.

#### Semana 4 (30 de Novembro–1 de Dezembro)

- **30/11 — reunião diária.** Plano: fechar #7 e avançar com os relatórios por turma (#8). Impedimento: a consulta de relatórios estava lenta; o grupo decidiu limitar o período por defeito e rever os índices.
- **1/12 — reunião diária.** Plano: demonstrar o incremento, recolher retorno, fechar a sprint e criar a etiqueta `sprint-2`. Impedimento: o tempo não chegou para #9 e #10, que ficaram para as sprints seguintes.

**Revisão e retrospectiva.** Não houve demonstração de produto ao coordenador, porque não existia incremento para mostrar. O Product Owner representou o coordenador e assumiu a decisão de transitar as issues. Não há registo escrito da retrospectiva; a evidência do repositório mostra duas sprints sem produto fechado, cinco issues abertas e nenhum pedido de integração de implementação. A etiqueta `sprint-2` não foi criada.

**Contribuições.** O histórico da Sprint 2 tem **21 commits**, todos de Pedro Bernardo. Não há commits de outros membros nem pedidos de integração de implementação. As dailies registam trabalho em curso sobre #6, #7 e #8, mas o resultado não foi integrado.

| Membro | Contribuição registada | Revisão |
|---|---|---|
| Pedro Bernardo | 21 commits de documentação e registo. | Sem revisão registada. |
| David De Brito | Sem commits. | Sem revisão registada. |
| Guilherme Mota | Sem commits. | Sem revisão registada. |
| Faustino Marcos | Sem commits. | Sem revisão registada. |

**Medidas de fluxo.** WIP: **5 issues abertas** (#6–#10), acima do limite de 2. Débito: **0 issues de produto**. Tempo de ciclo: não aplicável, porque nada foi concluído. Idade do item mais antigo: **4 dias** (#6–#10, criadas em 27/11). Commits: **21**.

![Ficheiro sprints/sprint-2.md](evidencias/sprint-2.png)

*Figura 10 — Início do ficheiro `sprints/sprint-2.md`, com a nota de correcção do mapa de requisitos e o planeamento.*

**Lacuna de evidência.** Não existe captura preservada do quadro no fim da Sprint 2. O grupo não a reconstruiu nem a simulou; o estado está descrito pelos commits e pelo ficheiro da sprint.

<!-- pagebreak -->

### 6.7 Sprint 3 — Semanas 5 e 6

**Datas:** 2 a 5 de Dezembro de 2026. **Semanas simuladas:** Semana 5 (2–3/12) e Semana 6 (4–5/12). **Etiqueta:** não criada. **Estado:** concluída **sem incremento de produto**. **Ficheiro:** [`sprints/sprint-3.md`](../sprints/sprint-3.md).

**Objectivo da Sprint.** Concluir as duas issues previstas — #7, que o mapa coloca na Sprint 3, e #6, transitada da Sprint 2 — e demonstrar o incremento ao coordenador de turno.

**Planeamento (2/12).** Foram escolhidas #6 e #7, ambas atribuídas a Faustino Marcos no plano.

#### Semana 5 (2–3 de Dezembro)

- **2/12.** Nenhum commit registado.
- **3/12.** Foram acrescentadas as actividades 7, 8 e 9 ao `processo.md` (`557a758`); corrigido o estado do convite do Mota35 (`45ea260`); precisada a ferramenta da Actividade 8 (`a4f88bd`); Guilherme Mota editou o `processo.md` (`1615b52`).

#### Semana 6 (4–5 de Dezembro)

- **4/12.** Actividade 10 — requisitos, casos de uso e secção no README, via PR #25 (`798e050`, `76421f7`); alinhamento e correcção do registo da Sprint 2, via PR #27 (`96e6903`).
- **5/12.** Tabela da Sprint 2 completada, via PR #29 (`e320d38`).

**Revisão e retrospectiva.** Não houve demonstração de produto, porque não existia incremento. A revisão incidiu sobre o trabalho documental: PR #25 (requisitos e casos de uso), #27 (coerência da Sprint 2) e #29 (tabela da Sprint 2). Dos três, só o #25 teve revisão registada. A retrospectiva foi reconstruída: duas sprints consecutivas sem incremento, trabalho todo documental, issues #6–#10 sem etiqueta, responsável ou `Iteration`. As mudanças propostas para a Sprint 4 foram atribuir responsável e etiqueta antes de começar, um ramo e um pedido por issue com `Closes #n`, revisão por outro membro e registo diário no próprio dia.

**Contribuições.** O histórico da Sprint 3 tem **13 commits**: Pedro Bernardo (9 de conteúdo), David De Brito (2) e Guilherme Mota (1).

| Membro | Contribuição registada | Revisão |
|---|---|---|
| Pedro Bernardo | Actividades 7–9; correcções da Actividade 10 e da Sprint 2; integração dos PR #25, #27 e #29. | Revisão do PR #25 (4/12). |
| David De Brito | Actividade 10 — requisitos, casos de uso e rastreabilidade (`798e050`, `76421f7`). | Nenhuma. |
| Guilherme Mota | Edição do `processo.md` (`1615b52`). | Nenhuma. |
| Faustino Marcos | Sem commits nesta sprint. | Nenhuma. |

**Medidas de fluxo.** WIP: **5 issues abertas** (#6–#10). Débito: **0 issues de produto**. Tempo de ciclo: não aplicável. Idade do item mais antigo: **8 dias**. Commits: **13** em três dias com actividade.

![Ficheiro sprints/sprint-3.md](evidencias/sprint-3.png)

*Figura 11 — Início do ficheiro `sprints/sprint-3.md`, com o planeamento e as duas issues escolhidas.*

**Lacuna de evidência.** Não existe captura do quadro no fim da Sprint 3 nem etiqueta `sprint-3`. Os commits estão identificados por data no ficheiro da sprint.

<!-- pagebreak -->

### 6.8 Sprint 4 — Semanas 7 e 8

**Datas:** 6 a 9 de Dezembro de 2026. **Semanas simuladas:** Semana 7 (6–7/12) e Semana 8 (8–9/12). **Etiqueta:** `sprint-4` (`83642f7`). **Estado:** concluída com **incremento parcial** — documentação e esqueleto de frontend, sem produto executável integrado. **Ficheiro:** [`sprints/sprint-4.md`](../sprints/sprint-4.md).

**Objectivo da Sprint.** Iniciar o desenvolvimento da aplicação real — base de dados, backend e frontend — e concluir #8 (relatórios e indicadores por turma) e #9 (notificações e lembretes), sem perder a qualidade dos requisitos e dos casos de uso.

**Planeamento (6/12).** Foram escolhidas #8, #9, #6 e #7. As duas últimas entraram como dívida das sprints anteriores: o grupo preferiu assumi-las no mesmo incremento a mantê-las num limbo.

#### Semana 7 (6–7 de Dezembro)

- **6/12.** Plano: arrancar o modelo de dados e preparar #8 e #9. Nenhum commit registado; o arranque do backend não deixou evidência no repositório.
- **7/12.** Plano: continuar o modelo de dados e a estrutura do backend. Nenhum commit registado; o trabalho ficou nas máquinas e não foi integrado.

#### Semana 8 (8–9 de Dezembro)

- **8/12.** Requisitos, casos de uso e diagrama alinhados com o método do Lab #03 (`dbaa1d6`, `30fa2e1`); tabela de autores revista por David De Brito e Faustino Marcos (`ffac268`, `9f2f4af`, `9cc3f41`). O diagrama tinha nomes com `UCxx` e actores só de um lado; foi corrigido.
- **9/12.** Actor Tempo acrescentado (`4db5262`); estrutura inicial do frontend com cinco ficheiros estáticos (`17e582b`); permissões do Funcionário corrigidas na documentação (`83642f7`). O frontend não tinha API nem dados.

**Revisão e retrospectiva.** Não houve demonstração de produto executável. A revisão limitou-se ao que estava integrado: documentação alinhada e esqueleto de frontend. O Product Owner representou o coordenador e assumiu a transição de #8 e #9 para a Sprint 5. A retrospectiva identificou a causa: o grupo tentou construir a aplicação e, em paralelo, fechar a documentação do Lab #03, sem um ramo e um pedido por issue; o trabalho ficou disperso por máquinas diferentes. As decisões para a Sprint 5 foram: uma única aplicação como base; fechar as cinco issues de produto de uma vez; um pedido por issue com revisão; registar as dailies no próprio dia; medir o fluxo com dados reais.

**Contribuições.** O histórico da Sprint 4 tem **8 commits**: Faustino Marcos (4), Pedro Bernardo (3) e David De Brito (1).

| Membro | Contribuição registada | Revisão |
|---|---|---|
| Pedro Bernardo | Requisitos, casos de uso e diagrama (`dbaa1d6`, `30fa2e1`); permissões do Funcionário (`83642f7`). | Nenhuma revisão formal. |
| David De Brito | Revisão da tabela de autores (`ffac268`). | Revisão documental. |
| Faustino Marcos | Tabela de autores e actor Tempo (`9f2f4af`, `9cc3f41`, `4db5262`); esqueleto de frontend (`17e582b`). | Nenhuma. |
| Guilherme Mota | Sem commits; a aplicação que veio a ser a base foi integrada em 10/12. | Nenhuma. |

**Medidas de fluxo.** WIP: **5 issues abertas** (#6–#10). Débito: **0 issues de produto**. Tempo de ciclo: não aplicável. Idade do item mais antigo: **12 dias**. Commits: **8** em dois dias com actividade. Ficheiros de produto alterados: **5** (esqueleto de frontend).

![Ficheiro sprints/sprint-4.md](evidencias/sprint-4.png)

*Figura 12 — Início do ficheiro `sprints/sprint-4.md`, com o planeamento e a dívida das sprints anteriores.*

**Lacuna de evidência.** Não existe captura do quadro no fim da Sprint 4. A etiqueta `sprint-4` foi criada em `83642f7`.

<!-- pagebreak -->

### 6.9 Sprint 5 — Semanas 9 e 10

**Datas:** 10 a 13 de Dezembro de 2026. **Semanas simuladas:** Semana 9 (10–11/12) e Semana 10 (12–13/12). **Etiqueta:** `sprint-5` (commit final da entrega). **Estado:** concluída — produto executável, testado e documentado. **Ficheiro:** [`sprints/sprint-5.md`](../sprints/sprint-5.md).

**Objectivo da Sprint.** Consolidar uma única aplicação executável da Caderneta Digital, fechar as cinco issues de produto que ficaram abertas (#6–#10) e entregar o relatório final com evidência de processo, testes e medidas de fluxo.

**Planeamento (10/12).** Foram escolhidas #6, #7, #8, #9 e #10. O âmbito adicional, sem issue própria, incluiu a revisão de acessibilidade, a correcção da paginação e da edição de alunos/contactos, a redução das permissões do Funcionário, o manual, o relatório de testes, o modelo de dados e o relatório final.

#### Semana 9 (10–11 de Dezembro)

- **10/12.** A aplicação trazida por Guilherme Mota passou a ser a base única: reorganização do frontend (`eba95a5`), backend de autenticação e registo (`afbd850`, 75 ficheiros), base de dados e restantes funcionalidades (`2b17186`), frontend actualizado (`ac68528`). A decisão eliminou o risco de entregar uma versão incoerente entre três bases.
- **11/12.** Correcção da paginação, da edição de alunos e dos contactos (`1824622`); acessibilidade — contraste, cabeçalhos e foco nos diálogos (`54954f7`); modelo de dados, manual e relatório de testes (`c171191`). O commit `907e772` está vazio e fica registado como falha de disciplina.

#### Semana 10 (12–13 de Dezembro)

- **12/12.** Redução das permissões do Funcionário (`77163d9`); a suite `node --test` passou **90/90**; o smoke test devolveu 403 nas rotas de gestão e 200 nas rotas de leitura/registo permitidas; as issues #6–#10 foram fechadas com comentário de evidência. O token GitHub não tinha os âmbitos `read:project`/`project`.
- **13/12.** O acesso do Funcionário a encarregados, contactos e reuniões foi retirado das rotas e do histórico (`c620447`). De seguida, os PRs **#32** (`82a6ce9`) e **#33** (`42bd04e`) corrigiram os sete erros verificados no sistema: bloqueio de novas ocorrências para alunos inactivos ou transferidos (mantendo o histórico), protecção contra auto-desactivação e auto-alteração de perfil do Coordenador, formatação de testemunhas/intervenientes em texto livre até 200 caracteres (RN08), exposição de `createdByNome` nas ocorrências e `turmaNome` nas medidas, correcção das tabelas/totais de relatórios, listagem de alunos associados em encarregados, textos explicativos em contactos e botão visível para remover aluno na ocorrência. A suite passou a **94/94** (11,7 s). Entrega formal do relatório até às 23h59.

**Revisão (12–13/12).** A revisão foi feita sobre a aplicação a correr localmente, com dados fictícios e os três perfis. Backend: 45 rotas; frontend: 15 páginas autenticadas e o ecrã de início de sessão. O Coordenador cria e edita tudo (sem poder desactivar ou alterar o próprio perfil); a Direcção só lê; o Funcionário recebe 403 na criação de turmas/alunos, na gestão de utilizadores e no acesso a acompanhamento, e 200 na leitura e no registo permitidos. A auditoria Lighthouse deu 100 % nas páginas revistas. O Product Owner representou o coordenador e validou os cinco fluxos do manual; não houve reunião presencial registada. Após as correcções de 13/12 (permissões e PRs #32–#33), os testes passaram de 90 para **94**.

**Retrospectiva.** Correu bem: a decisão de consolidar numa única aplicação desbloqueou a entrega; as cinco issues de produto foram implementadas e cobertas por testes; a suite cresceu e passou a ser executada antes de cada integração; a acessibilidade foi tratada como requisito; as permissões passaram a ter uma matriz única e testes próprios. Não correu bem: as sprints 2 a 4 não produziram incremento; #6–#10 estiveram abertas 15 dias; o WIP esteve quase sempre acima do limite; as permissões foram corrigidas duas vezes; houve um commit vazio; as dailies continuaram a ser reconstruídas; as etiquetas `sprint-2` e `sprint-3` não foram criadas. **Melhoria concreta:** planear pela capacidade real, com um máximo de duas issues em curso e um pedido por issue.

**Contribuições.** O histórico da Sprint 5 tem **9 commits**: Pedro Bernardo (5) e Guilherme Mota (4).

| Membro | Contribuição registada | Revisão |
|---|---|---|
| Pedro Bernardo | Aplicação consolidada e corrigida (`1824622`, `54954f7`, `77163d9`, `82a6ce9`, `42bd04e`); modelo de dados, manual e testes (`c171191`); relatório e registos. | Revisão da aplicação, dos testes, da matriz de permissões e dos PRs #31–#33. |
| Guilherme Mota | Base da aplicação: backend, base de dados e frontend (`eba95a5`, `afbd850`, `2b17186`, `ac68528`). | Nenhuma revisão formal. |
| David De Brito | Requisitos e casos de uso (PR #25) e pedidos finais de capa e correcções (#31–#33). | Revisão do PR #25 (resposta do autor). |
| Faustino Marcos | Sem commits; contribuiu para requisitos e esqueleto de frontend (`17e582b`). | Nenhuma. |

**Medidas de fluxo.** Débito: **5 issues de produto** (#6–#10). WIP: **5 → 0**; o pico de 5 continuou acima do limite. Tempo de ciclo: **15 dias** por issue. Idade do item mais antigo no início: **13 dias**. Commits: **9** em três dias com actividade. Retrabalho: **2 correcções** de permissões (`83642f7` e `77163d9`).

![Ficheiro sprints/sprint-5.md](evidencias/sprint-5.png)

*Figura 13 — Início do ficheiro `sprints/sprint-5.md`, com o planeamento e as cinco issues fechadas.*

![Quadro no fim da Sprint 5](evidencias/quadro-sprint-5.png)

*Figura 14 — Quadro no fim da Sprint 5: 15 itens em «Concluído» e as restantes colunas vazias.*

### 6.10 Actividade 13 — Medidas de fluxo consolidadas

As medidas foram calculadas a partir das datas reais dos commits e das issues, não por estimativa.

| Sprint | WIP máximo | Débito (produto) | Idade do item mais antigo | Tempo de ciclo (três issues) |
|---|---|---|---|---|
| 1 | **2** (limite cumprido) | 5 (#1–#5) + 5 de apoio | 0 no fim | **< 1 dia** (#1–#5), valor inflado pelo fecho no mesmo dia |
| 2 | **5** (acima do limite) | 0 | 4 dias | Não aplicável |
| 3 | **5** (acima do limite) | 0 | 8 dias | Não aplicável |
| 4 | **5** (acima do limite) | 0 | 12 dias | Não aplicável |
| 5 | **5 → 0** (pico acima do limite) | 5 (#6–#10) | 13 dias no início; 15 no fecho | **15 dias** (#6–#8) |

| Sprint | Commits | Dias com commits |
|---|---|---|
| 1 | 24 | — |
| 2 | 21 | — |
| 3 | 13 | 3 |
| 4 | 8 | 2 |
| 5 | 9 | 3 |
| **Total** | **75** | — |

**Leitura.** O débito não foi uniforme. As sprints 2, 3 e 4 produziram documentação e estrutura, mas nenhuma issue de produto fechada; a Sprint 5 concentrou metade do produto porque acumulou a dívida das três anteriores. O WIP máximo só ficou dentro do limite na Sprint 1. A idade do item mais antigo cresceu de 4 para 8, 12 e 13 dias, o indicador mais claro de que o produto não estava a ser puxado. O tempo de ciclo de 15 dias para #6–#8 mostra o custo de manter cinco itens abertos sem os terminar. A decisão de consolidar uma única aplicação e fechar as cinco issues em bloco travou a tendência, mas não apaga o atraso: a melhoria para as próximas sprints é planear pela capacidade real, limitar a duas issues em curso e integrar um pedido por issue antes de abrir o seguinte. Fonte: *The Kanban Guide* (2025.5), secção “Flow Metrics”.

<!-- pagebreak -->

## 7. O produto

### 7.1 Entregáveis

| Entregável | Onde está | Estado |
|---|---|---|
| Aplicação executável (backend e frontend) | `sistema/backend` e `sistema/Frontend` | Funciona localmente; instruções no `README.md` |
| Autenticação e três perfis | `sistema/backend/config/permissions.js` | Implementado e testado |
| Produto mínimo (#1–#5) | Autenticação, turmas/alunos, ocorrências, medidas e histórico | Implementado e coberto por testes |
| Extensões (#6–#10) | Encarregados, reuniões, relatórios, notificações e utilizadores | Implementado e coberto por testes |
| Requisitos e casos de uso | [`docs/requisitos.md`](requisitos.md) e [`docs/casos-de-uso.md`](casos-de-uso.md) | 15 RF, 9 RNF, 8 RN, 10 UC |
| Modelo de dados | [`docs/modelo-de-dados.md`](modelo-de-dados.md) | 14 colecções documentadas |
| Processo e evidências | [`processo.md`](../processo.md) e [`docs/processo-e-evidencias.md`](processo-e-evidencias.md) | Completo, com lacunas assumidas |
| Registos das sprints | [`sprints/`](../sprints/) | Cinco ficheiros |
| Relatório | `docs/relatorio-final.md` e `ES1_M3_LAB02_G06.pdf` | Este documento |
| Testes | `sistema/backend/tests/` | 13 ficheiros, 94 testes |
| Capturas | [`docs/capturas/`](capturas/) e [`docs/evidencias/`](evidencias/) | Aplicação, quadro, PRs, sprints e Git |

### 7.2 Arquitectura

```text
sistema/
├── backend/   Node.js puro (http, crypto, fs, node:test) — 45 rotas REST
│   ├── routes/ controllers/ services/ middleware/ db/ utils/ tests/
│   └── data/database.json (local) ou Supabase/Postgres (online)
└── Frontend/  HTML, CSS e JavaScript sem build — 15 páginas + login
    ├── pages/ js/ css/ serve.mjs
```

O backend não tem dependências externas: usa apenas módulos nativos do Node.js. O frontend é servido por um pequeno servidor estático em `serve.mjs`. A comunicação é feita por `fetch`, com cookies de sessão `HttpOnly` e `SameSite=Strict`. As palavras-passe são guardadas com `crypto.scrypt` e salt; o bloqueio após tentativas falhadas está implementado; a matriz de acessos é única e consultada por todas as rotas protegidas.

### 7.3 Modelo de dados

As colecções principais são `users`, `shifts`, `courses`, `classes`, `turmas`, `students`, `occurrences`, `measures`, `guardians`, `studentGuardians`, `contacts`, `meetings`, `notifications` e `sessions`. As relações e as regras de integridade estão em [`docs/modelo-de-dados.md`](modelo-de-dados.md). Regras centrais: uma ocorrência tem pelo menos um aluno activo (RN01 — alunos inactivos ou transferidos mantêm o histórico e as ocorrências antigas, mas não entram em novos registos); testemunhas e intervenientes são guardados em texto livre até 200 caracteres (RN08); cada medida tem prazo (RN02); o estado da medida passa de «Por cumprir» para «Cumprida» uma única vez (RN03); apenas o Coordenador gere contas, não podendo desactivar nem alterar o próprio perfil (RN04); os encarregados, contactos e reuniões só são visíveis ao Coordenador e à Direcção (RN07).

### 7.4 Permissões

| Operação | Coordenador | Direcção | Funcionário |
|---|---|---|---|
| Ler turmas, alunos, ocorrências, medidas e histórico | Sim | Sim | Sim |
| Criar/editar turmas e alunos | Sim | Não | **Não** |
| Registar/actualizar ocorrências e medidas | Sim | Não | **Sim** |
| Ler encarregados, contactos e reuniões (incluindo histórico) | Sim | Sim | **Não** |
| Gerir encarregados, contactos e reuniões | Sim | Não | Não |
| Ver relatórios | Sim | Sim | **Não** |
| Gerir utilizadores e perfis | Sim | Não | Não |

A restrição do Funcionário foi implementada em duas fases: `77163d9` (12/12) reduziu o perfil à leitura de turmas/alunos e ao registo de ocorrências/medidas; a correcção de 13/12 retirou também encarregados, contactos e reuniões das rotas e do histórico. A matriz é coberta por `permissions.test.js` e `history.test.js`.

### 7.5 Interface e acessibilidade

A interface tem 15 páginas autenticadas e um ecrã de início de sessão. O menu lateral mostra apenas as secções permitidas ao perfil. Os formulários têm etiquetas em todos os campos, mensagens de erro que indicam o campo e a correcção, foco contido nos diálogos e navegação por teclado. As actualizações finais (PRs #32 e #33) reforçaram a clareza operacional: botão circular visível para remover alunos seleccionados na ocorrência, explicação dos estados de aluno e dos fluxos de contactos, aviso de segurança quando o Coordenador edita a própria conta e relatórios com notas de leitura, totais por turma e coluna de turma nas medidas vencidas. A auditoria Lighthouse (WCAG 2.2) às páginas revistas — turmas, alunos, ficha do aluno, ocorrências e medidas — deu **100 % de acessibilidade**. O layout foi verificado de 360 px a 1366 px.

![Início de sessão](capturas/login.png)

*Figura 15 — Ecrã de início de sessão, com dados fictícios.*

![Painel do coordenador](capturas/dashboard.png)

*Figura 16 — Painel com medidas por cumprir, próximas do prazo e vencidas.*

![Registo de ocorrências](capturas/ocorrencias.png)

*Figura 17 — Página de ocorrências, com o formulário que permite associar vários alunos.*

### 7.6 Testes e qualidade

| Métrica | Valor |
|---|---|
| Ficheiros de teste | 13 |
| Testes | **94** |
| Aprovados | **94** |
| Falhas | **0** |
| Duração | 11,7 s (13/12/2026) |
| Comando | `cd sistema/backend && node --test` |

Os testes cobrem autenticação, sessões, palavras-passe, datas, permissões, CRUD de todas as entidades, regras RN01–RN08, relatórios, notificações, paginação, router, cookies e erros HTTP. Foram também executados testes manuais no navegador com os três perfis, incluindo os redireccionamentos, a paginação e a confirmação de que o Funcionário não vê encarregados, contactos ou reuniões. Não há testes E2E automatizados do frontend; a validação é manual e com Lighthouse. A persistência local é um ficheiro JSON e o bloqueio de tentativas de login fica em memória por instância em ambiente serverless.

## 8. Conclusão — reflexão final (actividade 14)

**O que foi planeado na Sprint 1 e o que foi entregue na Sprint 5.** Na Sprint 1, o grupo planeou um protótipo com os cinco módulos mínimos — autenticação por perfil, turmas e alunos, ocorrências multi-aluno, medidas com prazo e histórico — acompanhado de testes e da documentação da Parte I. A sprint cumpriu esse objectivo: as dez issues foram fechadas, a aplicação ficou na etiqueta `sprint-1` e o quadro mostrou dez itens concluídos. Mas o protótipo não foi a base da entrega: nas sprints 2, 3 e 4 o produto ficou parado, e a aplicação final só apareceu na Sprint 5, quando o grupo consolidou uma única base e fechou #6–#10. No fim, o produto tem os cinco módulos mínimos e mais cinco extensões, 45 rotas, 15 páginas autenticadas, três perfis, 94 testes aprovados e uma auditoria de acessibilidade de 100 % nas páginas revistas. O que mudou entre o plano e a entrega não foi o âmbito: foi o **momento** em que o produto foi construído e a consciência de que a documentação, sozinha, não substitui software a funcionar.

**O que funcionou no Scrum e no Kanban.** O Scrum deu cadência e um momento para decidir. O Objectivo da Sprint, a Definição de Pronto e a revisão impediram que o grupo chamasse «concluído» ao que não estava integrado. A retrospectiva da Sprint 4 foi o ponto de viragem: ao olhar para os oito commits e para a ausência de backend, o grupo percebeu que tinha três bases diferentes e escolheu uma. O Kanban deu visibilidade a essa falha antes de o grupo a verbalizar: o WIP de 5 contra um limite de 2 e a idade crescente das issues mostraram, com números, que o trabalho não estava a ser puxado. As duas práticas complementaram-se: o Scrum disse **quando** decidir; o Kanban mostrou **o que** estava a travar.

**O que não funcionou e o que mudou depois das retrospectivas.** As sprints 2 a 4 não produziram incremento de produto. O grupo manteve cinco issues abertas, avançou em documentação e não integrou a aplicação; o WIP real esteve quase sempre acima do limite. As reuniões diárias das sprints 2 a 5 foram reconstruídas no fim, não registadas no dia, e as etiquetas `sprint-2` e `sprint-3` nunca foram criadas. A revisão de código também ficou aquém: oito dos doze pedidos de Pedro Bernardo foram auto-revistos. As mudanças decididas na Sprint 4 — uma única aplicação, um pedido por issue, revisão por outro membro, dailies no próprio dia e medidas com dados reais — só produziram resultado na Sprint 5, e nem todas foram cumpridas. A lição mais concreta é a que o fluxo já mostrava: **menos trabalho em curso, mais trabalho terminado**. Para o futuro, o grupo deve planear pela capacidade real, limitar a duas issues em curso, fechar antes de abrir e garantir um revisor diferente do autor em todos os pedidos.

**Onde a inteligência artificial ajudou e onde foi preciso corrigi-la.** A IA ajudou a organizar a resposta da Actividade 8, a rever texto e ligações, a sugerir testes e a apoiar correcções de código e de acessibilidade. Foi útil como ferramenta de trabalho, não como fonte: a experiência registada mostrou que a resposta sobre Scrum tinha um termo desactualizado («papéis»), uma regra de duração que o Guia não estabelece (2–4 semanas), a omissão do Product Goal e a Sprint tratada como evento isolado. Todas as divergências foram corrigidas com o Scrum Guide 2020, e o código sugerido foi lido, executado e coberto por testes antes de ser integrado. A regra que o grupo retira é simples: **a IA pode acelerar a redacção e a verificação, mas a responsabilidade pela fonte, pelo código e pelo resultado é humana**. Foi essa regra que permitiu distinguir o que estava comprovado do que era apenas plausível — e foi também ela que obrigou o relatório a declarar as lacunas em vez de as esconder.

<!-- pagebreak -->

## 9. Referências e declaração do uso de inteligência artificial

### 9.1 Referências

AHMAD, M. O.; MARKKULA, J.; OIVO, M. Kanban in software development: a systematic literature review. In: **39th Euromicro Conference on Software Engineering and Advanced Applications (SEAA)**. IEEE, 2013. p. 9–16. DOI: 10.1109/SEAA.2013.28.

ANGOLA. **Lei n.º 22/11, de 17 de Junho**: Lei da Protecção de Dados Pessoais. Diário da República, I Série.

BACCHELLI, A.; BIRD, C. Expectations, outcomes, and challenges of modern code review. In: **35th International Conference on Software Engineering (ICSE)**. IEEE, 2013. p. 712–721. DOI: 10.1109/ICSE.2013.6606617.

BECK, K. et al. **Manifesto for Agile Software Development** e **Principles behind the Agile Manifesto**. 2001. Disponível em: <https://agilemanifesto.org>. Acesso em: 13 dez. 2026.

COCKBURN, A. **Writing Effective Use Cases**. Boston: Addison-Wesley, 2001.

GITHUB. **GitHub Docs**: About issues; About pull requests; Linking a pull request to an issue; Reviewing proposed changes in a pull request; Quickstart for Projects; About iteration fields; Managing your views; Managing access to your projects. Disponível em: <https://docs.github.com>. Acesso em: 13 dez. 2026.

LARMAN, C. **Applying UML and Patterns**: an introduction to object-oriented analysis and design and iterative development. 3. ed. Upper Saddle River: Prentice Hall, 2004.

NIELSEN, J. **10 Usability Heuristics for User Interface Design**. Nielsen Norman Group, 1994. Disponível em: <https://www.nngroup.com/articles/ten-usability-heuristics/>. Acesso em: 13 dez. 2026.

OMG. **Unified Modeling Language (UML)**, version 2.5.1. Object Management Group, 2017. Disponível em: <https://www.omg.org/spec/UML/2.5.1>. Acesso em: 13 dez. 2026.

PRESSMAN, R. S.; MAXIM, B. R. **Software Engineering**: a practitioner's approach. 9. ed. Nova Iorque: McGraw-Hill Education, 2020.

SCHWABER, K.; SUTHERLAND, J. **The Scrum Guide**: the definitive guide to Scrum: the rules of the game. 2020. Disponível em: <https://scrumguides.org>. Acesso em: 13 dez. 2026.

SCRUM.ORG. **The Kanban Guide for Scrum Teams**. 2021. Disponível em: <https://www.scrum.org>. Acesso em: 13 dez. 2026.

SOMMERVILLE, I. **Software Engineering**. 10. ed. Harlow: Pearson, 2016.

COLEMAN, J.; VACANTI, D. **The Kanban Guide**. Edição de Maio de 2025 (2025.5). Disponível em: <https://kanbanguides.org>. Acesso em: 13 dez. 2026.

W3C. **Web Content Accessibility Guidelines (WCAG) 2.2**. W3C Recommendation, 2023. Disponível em: <https://www.w3.org/TR/WCAG22/>. Acesso em: 13 dez. 2026.

WIEGERS, K.; BEATTY, J. **Software Requirements**. 3. ed. Redmond: Microsoft Press, 2013.

### 9.2 Declaração do uso de inteligência artificial

O grupo utilizou **inteligência artificial como ferramenta de apoio**, nunca como fonte ou membro da equipa. A ferramenta registada na Actividade 8 foi o **OpenCode (agente Big Pickle)**, em 3 de Dezembro de 2026, para responder à pergunta «Quais são os papéis do Scrum e os seus eventos?» e comparar a resposta com o Scrum Guide 2020. A mesma ferramenta apoiou a redacção e a revisão deste relatório, a organização das evidências e a verificação de ligações e de referências; apoiou também sugestões de código, de testes e de acessibilidade, sempre lidas, executadas e revistas pelo grupo antes da integração.

| Uso | Finalidade | Verificação feita pelo grupo |
|---|---|---|
| Resposta sobre Scrum e eventos | Comparar com o Guia e retirar regras de verificação | Quatro divergências identificadas e corrigidas com o Scrum Guide 2020 (secções «Scrum Team», «The Sprint», «Scrum Artifacts» e «Scrum Events»). |
| Redacção e revisão do relatório | Organizar texto, tabelas e referências | Conteúdo revisto, corrigido e assumido pelo grupo; factos conferidos no repositório, nos ficheiros das sprints e nas capturas. |
| Sugestões de código e testes | Apoiar correcções e novos testes | Código lido e executado; `node --test` com 94/94 antes da entrega; revisão registada nos pedidos de integração. |
| Organização de evidências | Ligar imagens, páginas e secções | Cada imagem foi capturada do repositório, do quadro ou da aplicação local; não foram geradas imagens fictícias. |

Não foram usados dados pessoais reais em ferramentas de IA. Os dados da demonstração são fictícios, em cumprimento da **Lei n.º 22/11**. Nenhuma acção no GitHub foi feita em nome de outra pessoa: issues, ramos, commits, pedidos e revisões foram assinados pelas contas dos membros. A responsabilidade final pelo produto, pelo processo, pelas fontes e por este relatório é do grupo.

<!-- pagebreak -->

## 10. Anexos

### 10.1 Anexo A — Histórico do Git

O histórico foi gerado com `git log --oneline --graph --decorate --all` em 13/12/2026, até ao commit `602808b` (PR #33). Os commits seguintes apenas publicam este relatório actualizado e as imagens, pelo que não alteram a narrativa.

![Histórico do Git — primeira metade](evidencias/git-log-graph-1.png)

*Figura A1 — Primeira metade do histórico: commits da aplicação, da documentação e das sprints.*

![Histórico do Git — segunda metade](evidencias/git-log-graph-2.png)

*Figura A2 — Segunda metade do histórico: correcções, integrações e fecho.*

### 10.2 Anexo B — Capturas adicionais da aplicação

![Medidas](capturas/medidas.png)

*Figura B1 — Página de medidas, com prazos e estado de cumprimento.*

![Relatórios](capturas/relatorios.png)

*Figura B2 — Relatórios por turma e indicadores de medidas por cumprir.*

![Encarregados](capturas/encarregados.png)

*Figura B3 — Encarregados e contactos, visíveis apenas ao Coordenador e à Direcção.*

![Notificações](capturas/notificacoes.png)

*Figura B4 — Notificações internas e lembretes de prazos.*

![Utilizadores](capturas/utilizadores.png)

*Figura B5 — Gestão de utilizadores e perfis, reservada ao Coordenador.*

![Alunos](capturas/alunos.png)

*Figura B6 — Lista de alunos e ligação à ficha individual.*
