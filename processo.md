# Processo de trabalho da equipa — Caderneta Digital do Coordenador de Turno

Este ficheiro contém o **acordo de trabalho do grupo** para as actividades 1 a 3 da Parte I do Lab #02. Fontes: [Manifesto Ágil](https://agilemanifesto.org/) e [The Scrum Guide 2020](https://scrumguides.org/scrum-guide.html).

> **Nota de preenchimento:** os marcadores `[preencher]` devem ser substituídos pelas decisões reais do grupo antes da entrega.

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
| David De Brito (`David-947)` | Scrum Master | Garantir que os eventos acontecem e são registados no próprio dia, ajudar a remover impedimentos, acompanhar as medidas de fluxo e o limite de WIP. |
| Guilherme Mota (`Mota35`) | Developer | Implementar autenticação e perfis, gestão de turmas e alunos, e respectivos testes. |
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
