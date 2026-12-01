# Processo de trabalho da equipa — Caderneta Digital do Coordenador de Turno

Este ficheiro contém o **acordo de trabalho do grupo** para as actividades 1 a 6 da Parte I do Lab #02. Fontes: [Manifesto Ágil](https://agilemanifesto.org/), [The Scrum Guide 2020](https://scrumguides.org/scrum-guide.html), [The Kanban Guide](https://kanbanguides.org/) e [GitHub Docs](https://docs.github.com/).

> **Nota de preenchimento:** as decisões que pertencem ao grupo estão assinaladas como **Sugestão** e podem ser alteradas directamente neste ficheiro. Os dados oficiais do Guia estão identificados com a respectiva fonte.

---

## Valores do grupo (Actividade 1)

| Valor do Manifesto | Decisão concreta da equipa para a Caderneta | O que continua a ter valor no lado direito |
|---|---|---|
| **Indivíduos e interacções** mais do que processos e ferramentas | Demonstrar a interface ao coordenador na revisão de cada sprint e ajustar o fluxo antes de escrever mais documentação; as reuniões diárias são conversas reais, não relatórios automáticos. | Processos e ferramentas (Git, quadro, Scrum) continuam necessários para coordenar 4 dias de trabalho e guardar evidências. |
| **Software a funcionar** mais do que documentação exaustiva | Priorizar os cinco módulos do produto mínimo com testes automatizados; a documentação é escrita em paralelo, mas curta e ligada ao código. | Requisitos, casos de uso e registos das sprints continuam exigidos e servem para defender o produto. |
| **Colaboração com o cliente** mais do que negociação de contrato | Enviar uma demonstração de 1–2 minutos ao coordenador de turno no fim da Sprint 1 e registar o retorno em `sprints/sprint-1.md`. | Compromisso com o prazo e com os cinco módulos obrigatórios continua a ser respeitado. |
| **Responder à mudança** mais do que seguir um plano rígido | Reordenar a lista do produto na revisão da sprint quando o coordenador pedir prioridade diferente; mudanças entram na sprint seguinte, não a meio do ciclo. | O planeamento da sprint e o objectivo da sprint dão estabilidade e permitem medir o progresso. |

**Porquê “mais do que” não significa “em vez de”:** privilegiar software a funcionar não significa abolir a documentação — significou escrever requisitos e critérios de aceitação suficientes para que cada issue possa ser testada, sem substituir a conversa com o coordenador por um contrato fechado. Os elementos do lado direito continuam presentes, apenas não dominam a decisão. Fonte: Beck et al., *Manifesto for Agile Software Development* e *Principles behind the Agile Manifesto* (2001), agilemanifesto.org.

---

## Equipa (Actividade 2)

| Membro | Responsabilidade (accountability) | Tarefas concretas no projecto |
|---|---|---|
| Pedro Bernardo (`Pedro-Bernardo15`) | Product Owner (e membro da equipa de desenvolvimento) | Representar o coordenador de turno, ordenar a lista do produto, escrever as histórias e critérios de aceitação, aceitar ou rejeitar incrementos na revisão. |
| David De Brito (`David-947`) | Scrum Master | Garantir que os eventos acontecem e são registados no próprio dia, ajudar a remover impedimentos, acompanhar as medidas de fluxo e o limite de WIP. |
| Guilherme Mota (`Mota35`) / Faustino Marcos (`Fmarcos2023`) | Developer | Implementar autenticação e perfis, gestão de turmas e alunos, e respectivos testes. |
| Faustino Marcos (`Fmarcos2023`) | Developer | Implementar registo de ocorrências (vários alunos), medidas e acompanhamento, e respectivos testes. |
| Guilherme Mota (`Mota35`) | Developer | Implementar histórico do aluno, interface responsiva/acessível e relatório de testes. |

**Responsabilidades e papéis:** o Scrum Guide 2020 fala em *accountabilities* (responsabilidades) e não em *roles* (papéis) porque um membro pode assumir mais do que uma responsabilidade e o que importa é o resultado pelo qual responde, não o título. No nosso grupo, o Product Owner também programa e o Scrum Master também revê código; o que não pode acontecer é ninguém responder pelo valor do produto, pelo processo ou pelo incremento. Fonte: Schwaber & Sutherland, *The Scrum Guide*, secção “Scrum Team” (2020).

---

## (Actividade 3)

As sprints do projecto duram **4 dias reais (2 semanas simuladas)**. A tabela apresenta os cinco eventos do Scrum com o propósito, os participantes, a duração máxima indicada pelo Guia para uma sprint de um mês, a duração escolhida pelo grupo e o resultado de cada evento.

| Evento | Propósito | Participantes | Duração máxima do Guia (sprint de 1 mês) | Duração escolhida pelo grupo | O que sai do evento |
|---|---|---|---|---|---|
| **Sprint** | Criar um incremento valioso e utilizável. | Equipa Scrum; os stakeholders participam na revisão. | 1 mês | `4 dias` | Incremento utilizável no fim dos 4 dias. |
| **Planeamento da Sprint** | Definir o Objectivo da Sprint e escolher as issues que vão ser feitas. | Equipa Scrum (Product Owner, Scrum Master e Developers). | Até 8 h | `45 min` | Objectivo da Sprint e lista da sprint no ficheiro `sprints/sprint-N.md`. |
| **Reunião diária (Daily Scrum)** | Inspeccionar o progresso em direcção ao Objectivo da Sprint e ajustar o plano do dia. | Developers. | Até 15 min | `13 min` | Plano do dia e impedimentos registados no ficheiro da sprint. |
| **Revisão da Sprint** | Inspeccionar o incremento e decidir as adaptações seguintes com o coordenador de turno. | Equipa Scrum e stakeholders. | Até 4 h | `37 min` | Demonstração curta, retorno do coordenador e actualização da lista do produto. |
| **Retrospectiva da Sprint** | Analisar como correu a sprint e planear melhorias para a seguinte. | Equipa Scrum. | Até 3 h | `30 min` | Melhorias para a próxima sprint e revisão da secção “Desafio a vigiar” do `processo.md`. |

**Justificação das durações e adaptações:** `Como cada sprint dura apenas 4 dias reais, adaptámos os eventos sem lhes retirar o propósito. O planeamento foi reduzido a 45 minutos, suficientes para definir o Objectivo da Sprint e escolher as issues. A reunião diária passou a ser escrita, com três linhas escritas por um membro qualquer do grupo após a decisão do grupo no ficheiro da sprint, registadas no próprio dia; assim todos conseguem acompanhar o progresso e os impedimentos sem interromper o trabalho. A revisão e a retrospectiva foram marcadas na mesma sessão de uma hora e 7 minutos: primeiro a demonstração de 7 minutos e o retorno do coordenador, depois as melhorias para a sprint seguinte.` Fonte: Schwaber & Sutherland, *The Scrum Guide* (2020), secção “Scrum Events”.

---

## Objectivo do Produto e Definição de Pronto (Actividade 4)

O Scrum Guide 2020 associa um **compromisso** a cada artefacto: o **Product Goal** é o compromisso do Product Backlog, o **Sprint Goal** é o compromisso do Sprint Backlog e a **Definition of Done** é o compromisso do Increment. Os compromissos existem para tornar o trabalho transparente e permitir decisões empíricas: sem eles, o grupo não sabe para onde vai o produto, o que está a tentar alcançar na sprint, nem quando um item está realmente terminado.

### Objectivo do Produto

> **Sugestão:** até ao fim do projecto, disponibilizar uma caderneta digital que permita ao coordenador de turno registar e consultar ocorrências, medidas e acompanhamento dos alunos, gerir turmas e encarregados de educação e produzir relatórios por turma, com acesso por perfil, substituindo os registos em papel e reduzindo o tempo gasto em tarefas administrativas.

### Objectivo da Sprint 1

> **Sugestão:** ter uma primeira versão executável da Caderneta Digital que permita autenticar utilizadores por perfil, gerir turnos, turmas e alunos, registar ocorrências com vários alunos e consultar o histórico individual, acompanhada de testes automatizados e da documentação mínima da Parte I.

### Definição de Pronto

> **Sugestão:** um item só conta como concluído quando:
>
> - os critérios de aceitação da issue foram verificados;
> - o código foi integrado na `main` através de um pedido de integração (PR);
> - o PR foi revisto por outro membro da equipa;
> - os testes automatizados passam, quando aplicável;
> - não há erros críticos nos percursos principais;
> - a documentação e o `README` foram actualizados.

### Porque cada artefacto tem um compromisso

| Artefacto | Compromisso | Para que serve |
|---|---|---|
| **Product Backlog** | **Product Goal** | Dá um objectivo de longo prazo ao produto e permite ordenar os itens por valor, em vez de os escolher ao acaso. |
| **Sprint Backlog** | **Sprint Goal** | Dá um foco único à sprint e permite à equipa ajustar as tarefas sem perder o objectivo. |
| **Increment** | **Definition of Done** | Garante que “concluído” significa a mesma coisa para todos e que o incremento tem a qualidade exigida. |

**O que acontece a um item que não cumpre a Definição de Pronto:** segundo o Guia, um item que não cumpre a Definição de Pronto no fim da sprint **não faz parte do incremento**: não pode ser libertado nem apresentado na Revisão da Sprint. Em vez disso, **volta para o Product Backlog** para ser reconsiderado. O grupo não deve baixar a Definição de Pronto para o item “passar”; deve registar o que falta e replaneá-lo. Fonte: Schwaber & Sutherland, *The Scrum Guide* (2020), secção “Scrum Artifacts”.

---

## Regras do quadro (Actividade 5)

### As três práticas do Kanban no nosso quadro

| Prática | O que significa | Como aparece no quadro do GitHub Projects |
|---|---|---|
| **Definir e visualizar o fluxo** | Tornar explícito o caminho que um item percorre, com estados e políticas claras. | As colunas **Pendências → Pronto para iniciar → Em curso → Em revisão → Concluído**; cada cartão é uma issue; os campos `Status` e `Iteration` mostram o estado e a sprint. |
| **Gerir activamente os itens** | Controlar o trabalho em curso, desbloquear itens e evitar que envelheçam sem necessidade. | Mover o cartão no momento em que o estado muda; respeitar o limite de WIP; identificar impedimentos na reunião diária; actualizar prioridades na lista do produto. |
| **Melhorar o fluxo** | Estudar o sistema e ajustar o processo para melhorar eficácia, eficiência e previsibilidade. | Medir WIP, débito, idade do item mais antigo e tempo de ciclo; revisar esses valores na retrospectiva e ajustar colunas, políticas ou limite de WIP. |

Fonte: *The Kanban Guide* (2025.5), secção “Kanban Practices”, kanbanguides.org. A configuração das colunas e dos campos segue o GitHub Docs, “Customizing the board layout”.

### Fluxo do grupo: colunas e significado

| Coluna | O que significa um item estar aqui |
|---|---|
| **Pendências** | Item da lista do produto que ainda não foi preparado ou priorizado para entrar na sprint. |
| **Pronto para iniciar** | Item com critérios de aceitação e responsável definidos, que pode ser puxado para trabalho. |
| **Em curso** | Item a ser implementado; conta para o trabalho em curso (WIP). |
| **Em revisão** | Item com pedido de integração (PR) aberto, à espera da revisão de outro membro. |
| **Concluído** | Item que cumpre a Definição de Pronto e cujo PR foi integrado. |

**Limite de trabalho em curso na coluna «Em curso»:** 2 itens.

**Justificação do limite:** **Sugestão:** a equipa tem quatro membros, mas o trabalho está organizado em duas frentes principais (aplicação e documentação/testes). Um limite de 2 itens em «Em curso» obriga a terminar antes de começar, reduz a troca de contexto e deixa capacidade para revisões. Foi o limite usado na Sprint 1, em que dez issues foram concluídas com WIP máximo de 2.

**Como o limite é controlado:** **Sugestão:** o Scrum Master verifica o quadro no início de cada reunião diária. Se já houver 2 itens em «Em curso», nenhum item novo é puxado e os restantes ficam em «Pronto para iniciar». Uma excepção só é aceite para um bloqueio crítico e fica registada na daily.

**Imagem do quadro:** a imagem está disponível na vista «Backlog» do projecto e deve ser capturada no fim de cada sprint para o relatório.

---

## Desafio a vigiar (Actividade 6)

O artigo de Ahmad, Markkula e Oivo (2013) é uma revisão sistemática da literatura sobre Kanban no desenvolvimento de software. Os autores analisaram 492 artigos e identificaram 19 estudos primários relevantes, a partir dos quais recolheram os benefícios e os desafios relatados.

### Dois benefícios relatados no estudo

1. **Melhoria do tempo de entrega (*lead time*):** as equipas relataram que o Kanban ajudou a entregar software mais depressa.
2. **Melhoria da comunicação e coordenação:** o quadro tornou o trabalho e as prioridades visíveis para todos, o que melhorou a comunicação dentro da equipa e a coordenação das tarefas.

O estudo refere ainda outros benefícios, como a melhoria da qualidade do software, o aumento da consistência das entregas e a diminuição dos defeitos reportados pelos clientes.

### Dois desafios relatados no estudo

1. **Falta de conhecimento e de formação especializada:** as equipas tiveram dificuldade em compreender e aplicar os princípios e as práticas do Kanban sem formação adequada.
2. **Questões organizacionais:** o estudo identificou dificuldades organizacionais na adopção do Kanban — problemas ligados à estrutura e ao funcionamento da organização que vão além da ferramenta.

### Desafio escolhido pelo grupo

> **Sugestão:** falta de conhecimento e de formação especializada.

**O que vamos fazer para o reduzir:** **Sugestão:**

- sessão interna de 20 minutos no primeiro dia da Sprint 3 sobre WIP, medidas de fluxo e regras do quadro;
- lista de verificação de uma página neste `processo.md`, com os passos para mover um cartão e para respeitar o limite de WIP;
- o Scrum Master acompanha o primeiro movimento de cartão de cada membro e esclarece dúvidas no momento;
- revisão do desafio em todas as retrospectivas.

**Como vamos verificar na retrospectiva:** **Sugestão:** verificar se o WIP máximo ficou em 2 ou menos, se os cartões foram movidos no próprio dia e se algum item ficou parado sem justificação. No fim da Sprint 3, cada membro responde a duas perguntas: «o que é o WIP?» e «quando move o cartão?».

> Esta secção deve ser revista em todas as retrospectivas, como pede o guia do laboratório.

Fonte: AHMAD, M. O.; MARKKULA, J.; OIVO, M. “Kanban in software development: A systematic literature review”. In: *39th Euromicro Conference on Software Engineering and Advanced Applications (SEAA)*, 2013, pp. 9–16. DOI: 10.1109/SEAA.2013.28.
