# Documento de requisitos — Caderneta Digital do Coordenador de Turno

Versão: Sprint 1 (27 de Novembro de 2026); revista em 4 de Dezembro de 2026 para alinhar as histórias com as issues #1–#10; reorganizada em 8 de Dezembro de 2026 segundo o método do **Lab #03 — Requisitos e casos de uso**; ajustada em 12 de Dezembro de 2026 para reduzir o perfil Funcionário à leitura de turmas/alunos e ao registo de ocorrências/medidas; revista em 13 de Dezembro de 2026 para excluir encarregados, contactos e reuniões do acesso do Funcionário e acrescentar a protecção de alunos inactivos/transferidos e de auto-edição do Coordenador; fecho das issues #6–#10 registado em 12 de Dezembro de 2026.

Base: pedidos do coordenador de turno, cenários e requisitos de interface do enunciado do Lab #02. Método: Lab #03 (requisitos funcionais na forma «O sistema deve permitir que…», com a origem; requisitos não funcionais nas três famílias, mensuráveis; regras de negócio separadas; actores com tipo; casos de uso ao nível do objectivo do utilizador). Referências metodológicas: Sommerville (2016), Pressman e Maxim (2020), Wiegers e Beatty (2013), Cockburn (2001), Larman (2004) e OMG UML 2.5.1 (2017).

## 1. Actores

Define-se actor como o papel desempenhado por alguém — ou por algo — que está **fora** do sistema e **interage** com ele. Por isso, quem não tem acesso à aplicação não é actor: aparece na tabela de interessados, no fim desta secção.

| Actor | Tipo | Descrição | Perfil no sistema | Permissões |
|---|---|---|---|---|
| Coordenador de Turno | Humano | Utilizador principal; regista ocorrências e acompanha medidas. | `coordenador` | Tudo: gerir utilizadores, turmas, alunos, ocorrências, medidas e relatórios. |
| Direcção | Humano | Consulta indicadores e históricos para decisões. | `direcao` | Só leitura: turmas, alunos, histórico, ocorrências, encarregados, contactos, reuniões e relatórios. |
| Funcionário | Humano | Testemunha e apoio no registo diário. | `funcionario` | Consulta turmas, alunos, o histórico operacional (ocorrências e medidas) e as suas próprias notificações; regista e acompanha ocorrências e medidas. Não cria nem altera turmas/alunos, não lê encarregados, contactos ou reuniões, não gere utilizadores nem vê relatórios. |
| Tempo | Não humano | Acciona os prazos e a geração automática de lembretes quando uma medida se aproxima do fim do prazo. | — (não se autentica) | Gera os lembretes de prazos quando o prazo se aproxima (RF13). |

**Nota sobre o perfil Funcionário.** O enunciado descreve um funcionário apenas como testemunha, sem lhe atribuir um perfil de acesso. O grupo manteve `funcionario` como extensão justificada para apoiar o registo diário de ocorrências e medidas, com permissões mínimas: consulta a estrutura académica e os alunos, mas só o Coordenador os cria e altera. O histórico do Funcionário mostra apenas ocorrências e medidas; os encarregados, contactos e reuniões são dados pessoais reservados ao Coordenador e à Direcção.

**Interessados que não são actores** (não interagem com o sistema nesta versão):

| Interessado | Relação com o sistema |
|---|---|
| Encarregado de Educação | Não usa a aplicação; é contactado pelo Coordenador de Turno e os seus dados são registados (UC06). |
| Professor | Pode ser testemunha ou interveniente de uma ocorrência; os seus dados são registados, sem acesso directo. |

## 2. Requisitos funcionais (RF)

Cada requisito segue a forma do Lab #03 — «O sistema deve permitir que *quem* *faça o quê*» — e indica a parte do enunciado de onde veio, para mostrar a origem.

| ID | Requisito funcional | Prioridade | Módulo | De onde veio |
|---|---|---|---|---|
| RF01 | O sistema deve permitir que o utilizador se autentique com utilizador e palavra-passe. | MVP | Autenticação | «autenticação por palavra-passe, com acesso por perfil» (segurança mínima; produto mínimo, n.º 1) |
| RF02 | O sistema deve permitir que o utilizador aceda apenas às funções e páginas do seu perfil. | MVP | Autenticação | «cada perfil só veja e faça o que lhe é permitido» (segurança mínima) |
| RF03 | O sistema deve permitir que o coordenador crie, liste e consulte turnos, cursos, classes e turmas, e que a direcção e o funcionário as consultem. | MVP | Turmas | «Gerir turnos, cursos, classes e turmas.» (pedidos do coordenador) |
| RF04 | O sistema deve permitir que o coordenador registe, edite, liste e consulte alunos associados a uma turma, e que a direcção e o funcionário os consultem. | MVP | Alunos | «Registar e consultar alunos.» (pedidos) e «gerir os dados dos alunos… turmas» (enquadramento) |
| RF05 | O sistema deve permitir que o coordenador ou o funcionário registe uma ocorrência com descrição, data, gravidade, testemunhas e intervenientes. | MVP | Ocorrências | «Registar ocorrências escolares.» e «Descrever detalhadamente os acontecimentos.» (pedidos) |
| RF06 | O sistema deve permitir que o coordenador ou o funcionário associe vários alunos à mesma ocorrência. | MVP | Ocorrências | «Associar vários alunos a uma ocorrência.» (pedidos; cenário 1) |
| RF07 | O sistema deve permitir que o coordenador ou o funcionário registe medidas ou decisões por ocorrência e por aluno, com prazo. | MVP | Medidas | «Registar medidas e decisões.» (pedidos) |
| RF08 | O sistema deve permitir que o coordenador ou o funcionário marque uma medida como cumprida e acompanhe o seu estado. | MVP | Medidas | «Acompanhar o cumprimento das medidas.» (pedidos; cenário 2) |
| RF09 | O sistema deve permitir que o coordenador, a direcção ou o funcionário consulte o histórico individual do aluno, com ocorrências e medidas; os encarregados, contactos e reuniões só ficam visíveis ao coordenador e à direcção. | MVP | Histórico | «Consultar o histórico individual dos alunos.» (pedidos) |
| RF10 | O sistema deve permitir que o coordenador registe encarregados de educação e os associe a alunos. | Alta (Sprint 2) | Encarregados | «Registar e associar encarregados de educação.» (pedidos) |
| RF11 | O sistema deve permitir que o coordenador registe contactos com encarregados de educação. | Alta (Sprint 2) | Comunicações | «Registar contactos com encarregados.» (pedidos) |
| RF12 | O sistema deve permitir que o coordenador agende reuniões de acompanhamento. | Média (Sprint 3) | Reuniões | «Agendar reuniões.» (pedidos) |
| RF13 | O sistema deve permitir que o utilizador consulte notificações e lembretes de prazos, gerados automaticamente quando um prazo se aproxima. | Média (Sprint 4) | Notificações | «Enviar notificações e lembretes.» (pedidos) e cenário 2 (prazo da medida) |
| RF14 | O sistema deve permitir que o coordenador ou a direcção consulte um relatório de ocorrências por turma e indicadores de medidas por cumprir. | Média (Sprint 4) | Relatórios | «Gerar relatórios e indicadores.» (pedidos) e cenário 3 (resumo por turma no fim do trimestre) |
| RF15 | O sistema deve permitir que o coordenador crie e altere utilizadores e atribua perfis. | Baixa (Sprint 5) | Administração | «Gerir utilizadores e permissões.» (pedidos) |

## 3. Requisitos não funcionais (RNF)

Cada requisito diz **como** o sistema deve ser, está classificado numa das três famílias do Lab #03 e é verificável por uma medida concreta.

| ID | Requisito não funcional | Família | Como se verifica | De onde veio |
|---|---|---|---|---|
| RNF01 | O sistema deve ter etiquetas visíveis em todos os campos dos formulários e mensagens de erro que indiquem o campo e a correcção. | De produto (usabilidade) | 100% dos campos com etiqueta; 100% das mensagens identificam o campo e a correcção. | «ter etiquetas claras em todos os campos dos formulários» e «mostrar mensagens de erro que expliquem como corrigir o problema» (interface) |
| RNF02 | O sistema deve ter contraste mínimo de 4,5:1 para texto normal, texto alternativo nas imagens informativas e navegação completa por teclado. | De produto (usabilidade) | Contraste medido ≥ 4,5:1; 100% das imagens informativas com texto alternativo; todas as funções alcançáveis só com o teclado. | «ter contraste suficiente…», «ter texto alternativo…» e «poder ser usada só com o teclado» (interface; WCAG 2.2) |
| RNF03 | O sistema deve adaptar-se ao ecrã do computador e do telemóvel, sem deslocamento horizontal. | De produto (usabilidade) | Layout correcto a 360 px e a 1366 px de largura. | «adaptar-se ao ecrã do computador e do telemóvel» (interface; produto mínimo responsivo) |
| RNF04 | O sistema deve guardar as palavras-passe com hash e salt e verificar o perfil em cada rota protegida. | De produto (segurança) | Nenhuma palavra-passe em texto simples na base; 100% das rotas protegidas recusam perfis sem permissão. | «autenticação por palavra-passe e acesso por perfil» (segurança mínima) |
| RNF05 | O sistema deve usar apenas dados fictícios nos testes, nas demonstrações e na versão publicada. | Externo (lei) | 0 registos reais na base de demonstração. | «todos os dados… devem ser fictícios, em cumprimento da Lei n.º 22/11, de 17 de Junho» (dados pessoais) |
| RNF06 | O sistema deve ter testes automatizados executáveis com um único comando, sem dependências externas. | De produto (testabilidade) | `npm test` executa a suite completa e termina com código 0. | «testes automatizados» (entrega do produto mínimo) |
| RNF07 | O sistema deve executar-se localmente com Node.js 18 ou superior, sem `npm install`. | Organizacional | Arranca em Node.js 18+ numa máquina limpa, sem instalar dependências. | «execução local» (ferramentas e ambiente de desenvolvimento) |
| RNF08 | O sistema deve guardar os dados em `data/database.json`, criado automaticamente no primeiro arranque. | Organizacional | O ficheiro é criado no primeiro arranque e os dados persistem após reinício. | «guardar os dados» (persistência local decidida pelo grupo) |
| RNF09 | O sistema deve mostrar a lista de alunos e o histórico individual em menos de 2 segundos. | De produto (desempenho) | Tempo de resposta medido inferior a 2 s em execução local. | **Proposta do grupo**, a partir do exemplo do Lab #03 («resultados em menos de 2 segundos»); não consta literalmente do enunciado do Lab #02. |

## 4. Regras de negócio (RN)

As regras seguintes são do negócio do cliente: existiriam mesmo sem sistema informático. O sistema tem de as respeitar e cada especificação de caso de uso indica onde as aplica.

| ID | Regra de negócio | De onde veio |
|---|---|---|
| RN01 | Cada ocorrência tem pelo menos um aluno associado. Novas ocorrências (ou novas associações) aceitam apenas alunos com estado «Activo»; alunos «Inactivo» ou «Transferido» mantêm o histórico e as ocorrências já registadas. | «Associar vários alunos a uma ocorrência.» (pedidos) e cenário 1 (três alunos numa discussão) |
| RN02 | Cada medida aplicada tem um prazo. | «Acompanhar o cumprimento das medidas.» (pedidos) e cenário 2 (uma semana depois, saber se a medida foi cumprida) |
| RN03 | O estado de uma medida é «Por cumprir» até ser registado o cumprimento; depois passa a «Cumprida». | «Acompanhar o cumprimento das medidas.» (pedidos) e cenário 2 |
| RN04 | Só o Coordenador de Turno cria e altera contas de utilizador e atribui perfis. Por segurança, um Coordenador não pode desactivar a própria conta nem alterar o próprio perfil. | «Gerir utilizadores e permissões.» (pedidos) e segurança mínima (acesso por perfil) |
| RN05 | A Direcção só consulta (leitura) turmas, alunos, ocorrências, histórico, encarregados, contactos, reuniões e relatórios. | Perfis de utilizador; cenário 3 (a direcção pede um resumo) |
| RN06 | O Funcionário consulta turmas, alunos, o histórico operacional (ocorrências e medidas) e as suas próprias notificações, e registra ocorrências e medidas; não cria nem altera turmas/alunos, não lê encarregados, contactos ou reuniões, não gere utilizadores nem consulta relatórios. | Perfis de utilizador; segurança mínima; decisão do grupo |
| RN07 | O Encarregado de Educação não acede ao sistema; é contactado pelo Coordenador de Turno. Apenas o Coordenador e a Direcção consultam os encarregados, contactos e reuniões; o Funcionário não acede a estes dados. | «Registar contactos com encarregados.» (pedidos), cenário 2 («se o encarregado já foi contactado») e Lei n.º 22/11 (dados pessoais) |
| RN08 | O Professor não acede ao sistema nesta versão; participa como testemunha ou interveniente. | «Descrever detalhadamente os acontecimentos.» (pedidos) e cenário 1 |

## 5. Histórias de utilizador e critérios de aceitação

As histórias mantêm o formato «Como… quero… para…» exigido na Actividade 10 do Lab #02 e a ligação às issues.

**HU-01 — Autenticação (issue #1, MVP; RF01, RF02, RNF04)**
Como utilizador do sistema (Coordenador de Turno, Direcção ou Funcionário), quero autenticar-me com utilizador e palavra-passe, para aceder apenas às funcionalidades permitidas ao meu perfil.
- Critérios: (a) login válido redireciona para o painel; (b) credenciais erradas mostram mensagem que explica o erro; (c) sessão sem perfil não acede a páginas protegidas; (d) palavra-passe armazenada com hash; (e) layout responsivo; (f) dados de demonstração fictícios.

**HU-02 — Turmas e alunos (issue #2, MVP; RF03, RF04)**
Como Coordenador de Turno, quero registar, editar e consultar turnos, cursos, classes, turmas e alunos, para manter a estrutura académica da instituição organizada e acessível.
- Critérios: (a) criar, listar, editar e consultar turnos, cursos, classes e turmas; (b) registar e consultar alunos associados à respectiva turma e turno; (c) campos com etiquetas claras e mensagens de erro explicativas; (d) dados fictícios; (e) interface responsiva.

**HU-03 — Ocorrências com vários alunos (issue #3, MVP; RF05, RF06, RN01)**
Como Coordenador de Turno, quero registar uma ocorrência e associar vários alunos, descrever o sucedido e indicar testemunhas e intervenientes, para documentar completamente cada incidente.
- Critérios: (a) formulário com título, data, gravidade e descrição detalhada obrigatórios; (b) selecção múltipla de alunos; (c) pelo menos um aluno obrigatório; (d) testemunhas e intervenientes opcionais; (e) detalhe da ocorrência mostra todos os alunos; (f) dados fictícios; (g) interface responsiva.

**HU-04 — Medidas e acompanhamento (issue #4, MVP; RF07, RF08, RN02, RN03)**
Como Coordenador de Turno, quero registar medidas aplicadas a cada aluno com prazo e estado, para acompanhar o seu cumprimento.
- Critérios: (a) medida ligada a ocorrência e aluno envolvido; (b) prazo obrigatório; (c) estado inicial “Por cumprir”; (d) possibilidade de marcar como cumprida; (e) estado visível no detalhe da ocorrência e no histórico do aluno.

**HU-05 — Histórico do aluno (issue #5, MVP; RF09, RN05, RN06, RN07)**
Como Coordenador de Turno, quero consultar o histórico individual do aluno, para ver ocorrências e medidas num único local.
- Critérios: (a) página do aluno mostra dados, turma, ocorrências e medidas; os encarregados, contactos e reuniões só aparecem ao Coordenador e à Direcção; (b) apenas perfis autorizados; (c) links para o detalhe da ocorrência.

**HU-06 — Encarregados e contactos (issue #6, Sprint 2; RF10, RF11, RN07)**
Como Coordenador de Turno, quero registar encarregados e os contactos efectuados, para justificar o acompanhamento da situação do aluno.
- Critérios: (a) associar encarregado a aluno com parentesco e contacto; (b) registar data, meio e resumo de cada contacto; (c) consultar a informação no histórico do aluno (Coordenador e Direcção).

**HU-07 — Reuniões de acompanhamento (issue #7, Sprint 3; RF12)**
Como Coordenador de Turno, quero agendar reuniões de acompanhamento, para organizar o seguimento das ocorrências.
- Critérios: (a) data, objectivo, participantes e alunos envolvidos; (b) lista de reuniões por aluno.

**HU-08 — Relatórios por turma (issue #8, Sprint 4; RF14, RN05)**
Como membro da Direcção, quero ver o resumo de ocorrências por turma, para apoiar decisões no fim do trimestre.
- Critérios: (a) total de alunos e ocorrências por turma; (b) indicador de medidas por cumprir; (c) acesso só aos perfis coordenador e direcção.

**HU-09 — Notificações e lembretes (issue #9, Sprint 4; RF13, RN02)**
Como Coordenador de Turno, quero receber lembretes dos prazos das medidas, para não perder acompanhamentos.
- Critérios: (a) lista de medidas com prazo próximo ou vencido; (b) configuração do canal de aviso; (c) envio por SMS/correio rejeitado nesta versão por falta de credenciais.

**HU-10 — Gestão de utilizadores e perfis (issue #10, Sprint 5; RF15, RN04)**
Como Coordenador de Turno, quero criar contas e atribuir perfis, para controlar o acesso à aplicação.
- Critérios: (a) criar utilizador com palavra-passe guardada com hash; (b) atribuir perfil entre coordenador, direcção e funcionário; (c) só o perfil coordenador acede à gestão.

## 6. Ordenação da lista do produto e justificação

1. **Autenticação/perfis, turmas/alunos, ocorrências, medidas, histórico (issues #1–#5)** — são o produto mínimo obrigatório e são pré-requisito para todos os cenários do enunciado.
2. **Encarregados e contactos (issue #6)** — o segundo cenário (“o encarregado já foi contactado?”) depende destes dados, mas o produto mínimo pode demonstrar o acompanhamento só com medidas.
3. **Reuniões de acompanhamento (issue #7)** — são o passo seguinte do acompanhamento e estão previstas para a Sprint 3 (RF12); não dependem dos relatórios.
4. **Relatórios por turma (issue #8) e notificações/lembretes (issue #9)** — os relatórios são necessários no terceiro cenário (fim de trimestre) e os lembretes reduzem faltas de acompanhamento; ambos ficam para a Sprint 4 (RF13 e RF14).
5. **Gestão avançada de utilizadores (issue #10)** — mantemos as contas de demonstração na Sprint 1; a criação de contas pela interface fica para a Sprint 5 (RF15).

**Propostas e rejeições justificadas:**
- **Acrescentar:** campo “gravidade” na ocorrência, para ordenar o trabalho do coordenador; e indicador “medidas por cumprir” no painel.
- **Adiar nesta versão:** publicação online, por falta de tempo; fica como opção valorizada para sprints seguintes.
- **Rejeitar nesta versão:** envio por correio/SMS, por falta de credenciais; e acesso directo dos encarregados ao sistema, porque a Lei n.º 22/11 exige cuidado com dados pessoais e o pedido original só prevê contacto pelo coordenador.

## 7. Lista de issues, etiquetas e ordem

A lista do produto está registada nas issues do repositório: [Lista de issues](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues). As issues do produto mínimo têm a etiqueta [`MVP`](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues?q=is%3Aissue+label%3AMVP). Fonte: GitHub Docs, «About issues» — https://docs.github.com/en/issues/tracking-your-work-with-issues/about-issues (consulta em 4/12/2026).

| Issue | História | Etiqueta | Sprint / prioridade | Estado |
|---|---|---|---|---|
| [#1](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/1) | Autenticação por palavra-passe e acesso por perfil | `MVP` | Sprint 1 | Fechada |
| [#2](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/2) | Gestão de turnos, cursos, classes, turmas e alunos | `MVP` | Sprint 1 | Fechada |
| [#3](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/3) | Registo de ocorrências com vários alunos | `MVP`, `sprint-1` | Sprint 1 | Fechada |
| [#4](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/4) | Registo de medidas e acompanhamento do cumprimento | `MVP`, `sprint-1` | Sprint 1 | Fechada |
| [#5](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/5) | Consulta do histórico individual do aluno | `MVP`, `sprint-1` | Sprint 1 | Fechada |
| [#6](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/6) | Registo de encarregados de educação e contactos | — | Sprint 2 → 5 | Fechada (Sprint 5) |
| [#7](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/7) | Agendar reuniões de acompanhamento | — | Sprint 3 → 5 | Fechada (Sprint 5) |
| [#8](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/8) | Relatórios e indicadores por turma | — | Sprint 4 → 5 | Fechada (Sprint 5) |
| [#9](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/9) | Notificações e lembretes de prazos | — | Sprint 4 → 5 | Fechada (Sprint 5) |
| [#10](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/10) | Gerir utilizadores e perfis | — | Sprint 5 | Fechada (Sprint 5) |

As issues #11–#15 são tarefas de apoio da Sprint 1 (documentação, testes e registo do processo), não fazem parte da lista do produto.

O diagrama e as especificações de casos de uso estão em [`docs/casos-de-uso.md`](casos-de-uso.md).

## 8. Rastreabilidade RF → caso de uso → regra/RNF → issue

A tabela completa, com os actores e o produto mínimo, está em [`casos-de-uso.md`](casos-de-uso.md#rastreabilidade). Resumo:

| RF | Caso de uso | Regras / RNF aplicáveis | Issue |
|---|---|---|---|
| RF01, RF02 | — (pré-condição de todos os casos de uso) | RNF04 | #1 |
| RF03, RF04 | UC01 Gerir turmas e alunos | RNF01–RNF03 | #2 |
| RF05, RF06 | UC02 Registar ocorrência | RN01; RNF01–RNF04 | #3 |
| RF07 | UC03 Registar medida | RN02, RN03; RNF01–RNF04 | #4 |
| RF08 | UC04 Registar cumprimento | RN03; RNF01, RNF04 | #4 |
| RF09 | UC05 Consultar histórico do aluno | RN05, RN06, RN07; RNF01–RNF03 | #5 |
| RF10, RF11 | UC06 Gerir encarregados e contactos | RN07; RNF01–RNF05 | #6 |
| RF12 | UC07 Agendar reunião | RN07; RNF01–RNF03 | #7 |
| RF14 | UC08 Consultar relatórios | RN05, RN06; RNF01–RNF03 | #8 |
| RF13 | UC09 Consultar lembretes | RN02, RN03; RNF01–RNF03; actor Tempo | #9 |
| RF15 | UC10 Gerir utilizadores e perfis | RN04; RNF04 | #10 |

## 9. Referências

- SOMMERVILLE, I. *Software Engineering*. 10.ª ed. Harlow: Pearson, 2016.
- PRESSMAN, R. S.; MAXIM, B. R. *Software Engineering: A Practitioner's Approach*. 9.ª ed. Nova Iorque: McGraw-Hill Education, 2020.
- WIEGERS, K.; BEATTY, J. *Software Requirements*. 3.ª ed. Redmond: Microsoft Press, 2013.
- COCKBURN, A. *Writing Effective Use Cases*. Boston: Addison-Wesley, 2001.
- LARMAN, C. *Applying UML and Patterns*. 3.ª ed. Upper Saddle River: Prentice Hall, 2004.
- OMG. *Unified Modeling Language (UML), version 2.5.1*. Object Management Group, 2017.
- ANGOLA. Lei n.º 22/11, de 17 de Junho: Lei da Protecção de Dados Pessoais.
- NIELSEN, J. *10 Usability Heuristics for User Interface Design*. nngroup.com.
- W3C. *Web Content Accessibility Guidelines (WCAG) 2.2*. w3.org/TR/WCAG22.
- GitHub Docs. «About issues» e «Linking a pull request to an issue». docs.github.com.
