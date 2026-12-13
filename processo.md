# Processo de trabalho da equipa — Caderneta Digital do Coordenador de Turno

Este ficheiro contém o **acordo de trabalho do grupo** para as actividades 1 a 8 do Lab #02. Fontes: [Manifesto Ágil](https://agilemanifesto.org/), [The Scrum Guide 2020](https://scrumguides.org/scrum-guide.html), [The Kanban Guide](https://kanbanguides.org/) e [GitHub Docs](https://docs.github.com/).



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

>  Até ao fim do projecto, disponibilizar uma caderneta digital que permita ao coordenador de turno registar e consultar ocorrências, medidas e acompanhamento dos alunos, gerir turmas e encarregados de educação e produzir relatórios por turma, com acesso por perfil, substituindo os registos em papel e reduzindo o tempo gasto em tarefas administrativas.

### Objectivo da Sprint 1

> Ter uma noção daquilo que posteriormente será feito da Caderneta Digital que permita autenticar utilizadores por perfil, gerir turnos, turmas e alunos, registar ocorrências com vários alunos e consultar o histórico individual, acompanhada de testes automatizados e da documentação mínima da Parte I.

### Definição de Pronto

>  Um item só conta como concluído quando:
>
> - os critérios de aceitação da issue foram verificados;
> - o código foi integrado na `main` através de um pedido de integração (PR);
> - o PR foi revisto por outro membro da equipa;
> - os testes automatizados passam, quando aplicável;
> - não há erros críticos nos percursos principais;
> - a documentação e o `README` foram actualizados.

### Decisão de âmbito: perfil Funcionário

O enunciado não exige um perfil de Funcionário; descreve apenas um funcionário como testemunha. Na revisão de 12 de Dezembro de 2026, o grupo decidiu manter o perfil `funcionario` como extensão de apoio ao registo diário, mas reduzido ao mínimo: consulta turmas, alunos, o histórico operacional (ocorrências e medidas) e as suas próprias notificações, e regista ocorrências e medidas. Em 13 de Dezembro de 2026 o acesso foi apertado: os encarregados, contactos e reuniões passaram a ser visíveis apenas ao Coordenador e à Direcção, deixando de constar do histórico do Funcionário. A criação e alteração de turmas/alunos, a gestão de utilizadores e os relatórios ficam reservados ao Coordenador (os relatórios também à Direcção). A decisão está reflectida em `docs/requisitos.md` (actor, RF09, RN06 e RN07), no manual do `README` e na matriz `ACCESS`.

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

**Justificação do limite:** A equipa tem quatro membros, mas o trabalho está organizado em duas frentes principais (aplicação e documentação/testes). Um limite de 2 itens em «Em curso» obriga a terminar antes de começar, reduz a troca de contexto e deixa capacidade para revisões. Foi o limite usado na Sprint 1, em que dez issues foram concluídas com WIP máximo de 2.

**Como o limite é controlado:**  O Scrum Master verifica o quadro no início de cada reunião diária. Se já houver 2 itens em «Em curso», nenhum item novo é puxado e os restantes ficam em «Pronto para iniciar». Uma excepção só é aceite para um bloqueio crítico e fica registada na daily.

**Imagem do quadro:** a imagem está disponível na vista «Backlog» do projecto e deve ser capturada no fim de cada sprint para o relatório.

---

## Desafio a vigiar (Actividade 6)

O artigo de Ahmad, Markkula e Oivo (2013) é uma revisão sistemática da literatura sobre Kanban no desenvolvimento de software. Os autores analisaram 492 artigos e identificaram 19 estudos primários relevantes, a partir dos quais recolheram os benefícios e os desafios relatados.

### Dois benefícios relatados no estudo

1. **Melhoria do tempo de entrega:** as equipas relataram que o Kanban ajudou a entregar software mais depressa.
2. **Melhoria da comunicação e coordenação:** o quadro tornou o trabalho e as prioridades visíveis para todos, o que melhorou a comunicação dentro da equipa e a coordenação das tarefas.

O estudo refere ainda outros benefícios, como a melhoria da qualidade do software, o aumento da consistência das entregas e a diminuição dos defeitos reportados pelos clientes.

### Dois desafios relatados no estudo

1. **Falta de conhecimento e de formação especializada:** as equipas tiveram dificuldade em compreender e aplicar os princípios e as práticas do Kanban sem formação adequada.
2. **Questões organizacionais:** o estudo identificou dificuldades organizacionais na adopção do Kanban — problemas ligados à estrutura e ao funcionamento da organização que vão além da ferramenta.

### Desafio escolhido pelo grupo

> Falta de conhecimento e de formação especializada.

**O que vamos fazer para o reduzir:** 

- sessão interna de 20 minutos no primeiro dia da Sprint 3 sobre WIP, medidas de fluxo e regras do quadro;
- lista de verificação de uma página neste `processo.md`, com os passos para mover um cartão e para respeitar o limite de WIP;
- o Scrum Master acompanha o primeiro movimento de cartão de cada membro e esclarece dúvidas no momento;
- revisão do desafio em todas as retrospectivas.

**Como vamos verificar na retrospectiva:** verificar se o WIP máximo ficou em 2 ou menos, se os cartões foram movidos no próprio dia e se algum item ficou parado sem justificação. 


Fonte: AHMAD, M. O.; MARKKULA, J.; OIVO, M. “Kanban in software development: A systematic literature review”. In: *39th Euromicro Conference on Software Engineering and Advanced Applications (SEAA)*, 2013, pp. 9–16. DOI: 10.1109/SEAA.2013.28.

---

## Como combinamos o Scrum e o Kanban (Actividade 7)

O Scrum e o Kanban não são alternativas: resolvem problemas diferentes. O Scrum dá **cadência** — sprints, eventos, um objectivo por ciclo e uma Definição de Pronto. O Kanban dá **visibilidade e controlo do fluxo** — colunas, limite de trabalho em curso e medidas. A tabela compara os dois nos quatro critérios pedidos e indica a decisão do grupo.

| Critério | Scrum | Kanban | O que fazemos na Caderneta |
|---|---|---|---|
| **Ritmo das entregas** | Trabalho em Sprints de duração fixa; o incremento é apresentado no fim de cada sprint. | Fluxo contínuo, sem iterações obrigatórias; cada item é entregue quando fica pronto. | A sprint de **4 dias reais** (2 semanas simuladas) é a cadência de planeamento, revisão e retrospectiva; dentro dela o trabalho flui pelas colunas e um item é entregue assim que cumpre a Definição de Pronto. |
| **Responsabilidades** | Define três responsabilidades: Product Owner, Scrum Master e Developers. | Não prescreve responsabilidades; cada equipa decide quem faz o quê. | Mantêm-se as responsabilidades do Scrum (ver Actividade 2). O Scrum Master acumula a função de olhar para o fluxo: verifica o WIP, os itens parados e as medidas antes de cada daily. |
| **Mudanças a meio do ciclo** | A sprint protege o foco: mudanças que ponham em causa o Objectivo da Sprint são negociadas com o Product Owner e, em regra, entram na sprint seguinte. | Mudanças são esperadas e entram quando há capacidade; o limite de WIP é que controla a entrada. | Pedidos novos vão para a **lista do produto** e são ordenados pelo Product Owner. Só entram na sprint a decorrer se o Product Owner aceitar retirar um item de dimensão equivalente, e a troca fica registada na daily e no ficheiro da sprint. |
| **Medidas usadas** | Não prescreve medidas; a equipa acompanha o progresso para o Objectivo da Sprint. | Quatro medidas de fluxo: WIP, débito (*throughput*), tempo de ciclo e idade do item. | Usamos as quatro medidas da Actividade 13, calculadas a partir das datas e dos estados do quadro. Servem para decidir, não para preencher relatórios. |

### O que vem de cada um

**Do Scrum vem a estrutura:** a sprint de duração fixa, os cinco eventos, o Objectivo do Produto e o Objectivo da Sprint, a Definição de Pronto e as três responsabilidades. É esta estrutura que permite dizer, no fim de cada ciclo, se o grupo cumpriu o que prometeu e apresentar um incremento ao coordenador de turno.

**Do Kanban vem a gestão do trabalho dentro do ciclo:** as cinco colunas do quadro, a política explícita de cada coluna, o limite de **2 itens em «Em curso»** e as medidas de fluxo. Sem o Kanban, o grupo teria sprints mas não veria onde o trabalho está parado; sem o Scrum, teria um quadro mas nenhum momento marcado para decidir prioridades e aceitar o incremento.

**Como as medidas apoiam os eventos:**

| Evento do Scrum | Medida de fluxo | Como é usada |
|---|---|---|
| **Reunião diária** | WIP e idade dos itens em curso | Se o WIP estiver no limite, não se puxa trabalho novo; se um item estiver parado há mais de um dia, é tratado como impedimento e fica registado na daily. |
| **Revisão da Sprint** | Débito e tempo de ciclo | Mostra ao coordenador quantos itens ficaram prontos e quanto tempo demorou cada um, em vez de apresentar apenas uma impressão sobre o trabalho feito. |
| **Retrospectiva** | WIP máximo, tempo de ciclo e idade do item mais antigo | Permite comparar o previsto com o realizado, identificar a coluna que trava o fluxo e escolher **uma** melhoria concreta para a sprint seguinte. |
| **Planeamento da Sprint** | Débito das sprints anteriores | Ajuda a escolher uma quantidade de trabalho compatível com a capacidade real, em vez de repetir a lista inteira. |

Fonte: *The Kanban Guide for Scrum Teams* (Scrum.org) e *The Kanban Guide* (2025.5), secções “Kanban Practices” e “Flow Metrics”, kanbanguides.org; Schwaber & Sutherland, *The Scrum Guide* (2020), secção “Scrum Events”.

### Ferramentas

| Ferramenta | Para quê | Porquê esta e não outra | Onde se vê |
|---|---|---|---|
| **GitHub Projects** | Quadro com as cinco colunas, duas vistas, campo `Iteration` e limites de WIP. | Está integrado nas issues e nos PRs do mesmo repositório, é gratuito para repositórios públicos e guarda o histórico que o laboratório pede como evidência. | [Quadro do projecto](https://github.com/users/Pedro-Bernardo15/projects/3) |
| **Git e GitHub** | Ramos, pedidos de integração, revisões, etiquetas e histórico. | Permite revisão antes da integração e deixa registado quem fez o quê e quando; é a ferramenta exigida pelo enunciado. | PRs #16–#24 e etiqueta `sprint-1` |
| **Node.js 18 com `node:http`** | Servidor da aplicação. | O Node 18 já traz o servidor HTTP e o executor de testes; não foi preciso instalar dependências nem configurar um *framework*. | `package.json`, `src/server.js` |
| **Ficheiro JSON** | Guardar utilizadores, turmas, alunos, ocorrências e medidas. | Para um protótipo com dados fictícios é suficiente e dispensa instalar e administrar uma base de dados. | `src/db.js` |
| **`node:test`** | Sete testes automatizados dos percursos principais. | Vem incluído no Node 18, corre com `npm test` e não acrescenta dependências ao projecto. | `tests/app.test.js` |
| **HTML, CSS e JavaScript** | Interface do coordenador, do funcionário e da direcção. | Não exige *build* nem ferramentas de front-end; qualquer membro consegue abrir e alterar. | `public/` |
| **WhatsApp** | Marcar as reuniões diárias e enviar a demonstração curta ao coordenador de turno. | É o canal que o coordenador já usa; a demonstração em vídeo de 1–2 minutos chega sem marcar uma reunião presencial. | Uso do grupo; não gera ficheiro no repositório |
| **Vercel (opcional)** | Publicar a aplicação, se o grupo decidir fazê-lo. | Publicação gratuita a partir do repositório; não é necessária para avaliar o projecto localmente, por isso ficou como opção e não como dependência. | Indicado no `README` como “—” enquanto não for usada |

**Critério de escolha:** preferimos ferramentas que já estão no fluxo de trabalho do grupo e que não acrescentam custo de instalação. O GitHub Projects substitui um quadro separado porque as issues e os PRs vivem no mesmo sítio; o Node sem dependências e o ficheiro JSON mantêm o protótipo reproduzível em qualquer computador com Node 18.

---

## Regras de uso da IA (Actividade 8)

### Experiência realizada

| Campo | Registo |
|---|---|
| **Ferramenta** | OpenCode (agente Big Pickle) |
| **Data** | 3 de Dezembro de 2026 |
| **Pergunta feita** | «Quais são os papéis do Scrum e os seus eventos?» |
| **Finalidade** | Comparar a resposta com o Scrum Guide 2020 e retirar uma regra de verificação para o grupo |

**Resposta obtida (síntese fiel, organizada por tópicos):**

- o Scrum tem três papéis: **Product Owner**, **Scrum Master** e **Developers**;
- os eventos são a **Sprint**, o **Planeamento da Sprint**, a **Reunião Diária**, a **Revisão da Sprint** e a **Retrospectiva**;
- as sprints duram normalmente **entre 2 e 4 semanas**;
- o Product Owner gere o Product Backlog e o Scrum Master facilita os eventos e remove impedimentos;
- os artefactos são o **Product Backlog**, o **Sprint Backlog** e o **Incremento**, e a Definition of Done serve para saber quando um item está concluído.

### Análise face ao Scrum Guide 2020

| Afirmação da resposta | O que diz o Guia | Secção do Guia |
|---|---|---|
| «Três papéis do Scrum» | O Guia de 2020 substituiu a linguagem de *roles* pela de **accountabilities** e apresenta uma única Scrum Team com três responsabilidades, sem subequipas. | “Scrum Team” |
| «As sprints duram normalmente entre 2 e 4 semanas» | A sprint tem **duração fixa de um mês ou menos**. O Guia não impõe um mínimo de duas semanas nem apresenta 2–4 semanas como regra; essa formulação aparece em resumos e materiais introdutórios, não no Guia. | “The Sprint” |
| Lista os artefactos sem os **compromissos** | Cada artefacto tem um compromisso: **Product Goal** (Product Backlog), **Sprint Goal** (Sprint Backlog) e **Definition of Done** (Incremento). A resposta omite o Product Goal. | “Scrum Artifacts” |
| Apresenta a Sprint como mais um evento da lista | A Sprint é o **contentor dos restantes eventos**: planeamento, daily, revisão e retrospectiva acontecem dentro dela. | “Scrum Events” |

**Conclusão da experiência:** a resposta é um resumo aceitável para quem nunca ouviu falar de Scrum, mas contém um termo desactualizado («papéis»), uma regra de duração que o Guia não estabelece, uma omissão (o Product Goal) e uma imprecisão (a Sprint apresentada como evento isolado, quando é o contentor dos restantes). Não pode ser usada como fonte: serve, no máximo, para levantar hipóteses que depois se confirmam no Guia.

### Regras de uso da IA

Estas regras aplicam-se a texto, código e configuração produzidos com apoio de IA em qualquer parte do projecto.

1. **A IA não é fonte.** Toda a afirmação sobre Scrum, Kanban, Git ou GitHub é confirmada numa fonte oficial (Scrum Guide 2020, The Kanban Guide, GitHub Docs) e a secção é citada no texto. Quando a resposta da IA divergir da fonte, prevalece a fonte e a divergência é registada.
2. **Registo obrigatório.** Cada uso relevante fica registado com ferramenta, data, pergunta ou pedido, finalidade e o que foi aproveitado, tal como na tabela acima. É este registo que permite ao relatório mostrar o que foi verificado.
3. **Código compreendido, não apenas colado.** Nenhum membro integra código que não saiba explicar. O código é lido, executado localmente e coberto pelos testes; `npm test` tem de passar antes de abrir o PR.
4. **Nenhuma acção no GitHub em nome de outra pessoa.** Issues, ramos, commits, PRs e revisões são feitos pelas contas dos membros. A IA pode sugerir o texto, mas não assina, não aprova e não integra.
5. **Dados pessoais ficam fora.** Não se colam dados reais de alunos, encarregados de educação ou funcionários em ferramentas externas. Nos pedidos usam-se apenas os dados fictícios do projecto, em cumprimento da Lei n.º 22/11.
6. **Texto reescrito pelo grupo.** A documentação é revista e adaptada à voz e às decisões do grupo; não se aceitam parágrafos que ninguém consiga defender numa apresentação.
7. **Verificação cruzada.** Cada membro que usa IA mostra o resultado a outro membro antes de o integrar; no caso do código, a revisão do PR é o momento dessa verificação.
8. **Responsabilidade final humana.** O grupo responde pelo produto, pelo processo e pelo incremento. A IA é uma ferramenta de apoio, como o Git ou o quadro, e não um membro da equipa.

**Usos permitidos e úteis:** gerar exemplos de testes, explicar mensagens de erro, sugerir estruturas de tabelas, rever ortografia e produzir primeiras versões de texto que depois são corrigidas. **Usos proibidos:** inventar resultados, fabricar dados ou referências, gerar registos de sprint que não correspondam ao que aconteceu e alterar o repositório sem revisão humana.

---

## Fecho da Parte II (actividades 9 a 14)

Este ficheiro cobre o acordo de trabalho das actividades 1 a 8. O resto do laboratório está registado nos documentos seguintes:

| Actividade | Onde está |
|---|---|
| 9 — Repositório e quadro | [`README.md`](README.md#actividade-9--repositório-e-quadro) |
| 10 — Lista do produto e casos de uso | [`README.md`](README.md#actividade-10--lista-do-produto-e-casos-de-uso), [`docs/requisitos.md`](docs/requisitos.md) e [`docs/casos-de-uso.md`](docs/casos-de-uso.md) |
| 11 — Ramos, pedidos de integração e revisão de código | [`README.md`](README.md#actividade-11--ramos-pedidos-de-integração-e-revisão-de-código) |
| 12 — Execução das sprints, incremento e produto mínimo | [`README.md`](README.md#actividade-12--execução-das-sprints-incremento-e-produto-mínimo) |
| 13 — Medidas de fluxo | [`README.md`](README.md#actividade-13--medidas-de-fluxo) |
| 14 — Fecho, rastreabilidade e reflexão final | [`README.md`](README.md#actividade-14--fecho-rastreabilidade-e-reflexão-final) |
| Registo de cada sprint | [`sprints/`](sprints/) |
| Anexo A — evidências | [`docs/processo-e-evidencias.md`](docs/processo-e-evidencias.md) |
| Relatório final | [`docs/relatorio-final.md`](docs/relatorio-final.md) |

O perfil **Funcionário** foi reduzido, em 12/12/2026, a leitura de turmas/alunos e ao registo de ocorrências/medidas. Em 13/12/2026 foi também retirado o acesso a encarregados, contactos e reuniões, que ficaram reservados ao Coordenador e à Direcção. A decisão está justificada em [`docs/requisitos.md`](docs/requisitos.md) e implementada em `sistema/backend/config/permissions.js` e no histórico do aluno.

