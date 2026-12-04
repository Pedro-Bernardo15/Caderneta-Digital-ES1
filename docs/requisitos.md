# Documento de requisitos — Caderneta Digital do Coordenador de Turno

Versão: Sprint 1 (27 de Novembro de 2026); revista em 4 de Dezembro de 2026 para alinhar as histórias com as issues #1–#10. Base: pedidos do coordenador de turno e cenários do enunciado do Lab #02. Referência metodológica: Sommerville, *Software Engineering*, 10.ª ed., capítulos 3–5 (elicitação, requisitos funcionais e não funcionais, modelação).

## 1. Actores e perfis de utilizador

| Actor | Descrição | Perfil no sistema | Permissões |
|---|---|---|---|
| Coordenador de Turno | Utilizador principal; regista ocorrências e acompanha medidas. | `coordenador` | Tudo: gerir utilizadores, turmas, alunos, ocorrências, medidas, relatórios. |
| Direcção | Consulta indicadores e históricos para decisões. | `direcao` | Só leitura: turmas, alunos, histórico, ocorrências e relatórios. |
| Funcionário | Testemunha e apoio no registo diário. | `funcionario` | Regista/consulta turmas, alunos, ocorrências e medidas; não gere utilizadores nem vê relatórios. |
| Encarregado de Educação | Não usa a aplicação directamente; é contactado pelo coordenador. | — (entidade de dados) | Sem acesso ao sistema nesta versão. |
| Professor | Pode ser testemunha/interveniente; sem acesso directo. | — (entidade de dados) | Sem acesso ao sistema nesta versão. |

## 2. Requisitos funcionais (RF)

| ID | Requisito | Prioridade | Módulo |
|---|---|---|---|
| RF-01 | Autenticar com utilizador e palavra-passe; palavras-passe guardadas com hash e salt. | MVP | Autenticação |
| RF-02 | Restringir funções e páginas ao perfil do utilizador. | MVP | Autenticação |
| RF-03 | Criar, listar e consultar turnos, cursos, classes e turmas. | MVP | Turmas |
| RF-04 | Registar, listar, editar e consultar alunos associados a uma turma. | MVP | Alunos |
| RF-05 | Registar ocorrência com descrição, data, gravidade, testemunhas e intervenientes. | MVP | Ocorrências |
| RF-06 | Associar vários alunos a uma mesma ocorrência. | MVP | Ocorrências |
| RF-07 | Registar medidas/decisões por ocorrência e por aluno, com prazo. | MVP | Medidas |
| RF-08 | Marcar medida como cumprida e acompanhar o seu estado. | MVP | Medidas |
| RF-09 | Consultar o histórico individual do aluno (ocorrências, medidas, encarregados). | MVP | Histórico |
| RF-10 | Registar encarregados de educação e associá-los a alunos. | Alta (Sprint 2) | Encarregados |
| RF-11 | Registar contactos com encarregados. | Alta (Sprint 2) | Comunicações |
| RF-12 | Agendar reuniões de acompanhamento. | Média (Sprint 3) | Reuniões |
| RF-13 | Enviar notificações e lembretes de prazos. | Média (Sprint 4) | Notificações |
| RF-14 | Gerar relatório de ocorrências por turma e indicadores de medidas por cumprir. | Média (Sprint 4) | Relatórios |
| RF-15 | Gerir utilizadores e perfis (apenas o coordenador). | Baixa (Sprint 5) | Administração |

## 3. Requisitos não funcionais (RNF)

| ID | Categoria | Requisito |
|---|---|---|
| RNF-01 | Usabilidade | Interfaces com etiquetas visíveis em todos os campos, mensagens de erro que indiquem como corrigir, e navegação por teclado com indicação de foco. Referência: 10 heurísticas de Nielsen. |
| RNF-02 | Acessibilidade | Contraste mínimo 4,5:1 para texto normal; texto alternativo em imagens informativas; estrutura semântica (`label`, `fieldset`, `legend`, `caption`); compatibilidade com WCAG 2.2 AA. |
| RNF-03 | Responsividade | Funcional em computador e telemóvel (layout fluido, breakpoints a 600 px). |
| RNF-04 | Segurança | Palavra-passe nunca guardada em texto simples (scrypt + salt); sessão via cookie `HttpOnly` e `SameSite=Lax`; autorização por perfil em cada rota. |
| RNF-05 | Privacidade | Todos os dados de demonstração são fictícios, em cumprimento da Lei n.º 22/11, de 17 de Junho. |
| RNF-06 | Testabilidade | Testes automatizados executáveis com `npm test`, sem dependências externas. |
| RNF-07 | Portabilidade | Execução local com Node.js ≥ 18, sem `npm install`. |
| RNF-08 | Persistência | Dados guardados em `data/database.json`, criado automaticamente na primeira execução. |

## 4. Histórias de utilizador e critérios de aceitação

**HU-01 — Autenticação (issue #1, MVP)**
Como utilizador do sistema (Coordenador de Turno, Direcção ou Funcionário), quero autenticar-me com utilizador e palavra-passe, para aceder apenas às funcionalidades permitidas ao meu perfil.
- Critérios: (a) login válido redireciona para o painel; (b) credenciais erradas mostram mensagem que explica o erro; (c) sessão sem perfil não acede a páginas protegidas; (d) palavra-passe armazenada com hash; (e) layout responsivo; (f) dados de demonstração fictícios.

**HU-02 — Turmas e alunos (issue #2, MVP)**
Como Coordenador de Turno, quero registar, editar e consultar turnos, cursos, classes, turmas e alunos, para manter a estrutura académica da instituição organizada e acessível.
- Critérios: (a) criar, listar, editar e consultar turnos, cursos, classes e turmas; (b) registar e consultar alunos associados à respectiva turma e turno; (c) campos com etiquetas claras e mensagens de erro explicativas; (d) dados fictícios; (e) interface responsiva.

**HU-03 — Ocorrências com vários alunos (issue #3, MVP)**
Como Coordenador de Turno, quero registar uma ocorrência e associar vários alunos, descrever o sucedido e indicar testemunhas e intervenientes, para documentar completamente cada incidente.
- Critérios: (a) formulário com título, data, gravidade e descrição detalhada obrigatórios; (b) selecção múltipla de alunos; (c) pelo menos um aluno obrigatório; (d) testemunhas e intervenientes opcionais; (e) detalhe da ocorrência mostra todos os alunos; (f) dados fictícios; (g) interface responsiva.

**HU-04 — Medidas e acompanhamento (issue #4, MVP)**
Como Coordenador de Turno, quero registar medidas aplicadas a cada aluno com prazo e estado, para acompanhar o seu cumprimento.
- Critérios: (a) medida ligada a ocorrência e aluno envolvido; (b) prazo obrigatório; (c) estado inicial “Por cumprir”; (d) possibilidade de marcar como cumprida; (e) estado visível no detalhe da ocorrência e no histórico do aluno.

**HU-05 — Histórico do aluno (issue #5, MVP)**
Como Coordenador de Turno, quero consultar o histórico individual do aluno, para ver ocorrências e medidas num único local.
- Critérios: (a) página do aluno mostra dados, turma, ocorrências, medidas e encarregados; (b) apenas perfis autorizados; (c) links para o detalhe da ocorrência.

**HU-06 — Encarregados e contactos (issue #6, Sprint 2)**
Como Coordenador de Turno, quero registar encarregados e os contactos efectuados, para justificar o acompanhamento da situação do aluno.
- Critérios: (a) associar encarregado a aluno com parentesco e contacto; (b) registar data, meio e resumo de cada contacto; (c) consultar a informação no histórico do aluno.

**HU-07 — Reuniões de acompanhamento (issue #7, Sprint 3)**
Como Coordenador de Turno, quero agendar reuniões de acompanhamento, para organizar o seguimento das ocorrências.
- Critérios: (a) data, objectivo, participantes e alunos envolvidos; (b) lista de reuniões por aluno.

**HU-08 — Relatórios por turma (issue #8, Sprint 4)**
Como membro da Direcção, quero ver o resumo de ocorrências por turma, para apoiar decisões no fim do trimestre.
- Critérios: (a) total de alunos e ocorrências por turma; (b) indicador de medidas por cumprir; (c) acesso só aos perfis coordenador e direcção.

**HU-09 — Notificações e lembretes (issue #9, Sprint 4)**
Como Coordenador de Turno, quero receber lembretes dos prazos das medidas, para não perder acompanhamentos.
- Critérios: (a) lista de medidas com prazo próximo ou vencido; (b) configuração do canal de aviso; (c) envio por SMS/correio rejeitado nesta versão por falta de credenciais.

**HU-10 — Gestão de utilizadores e perfis (issue #10, Sprint 5)**
Como Coordenador de Turno, quero criar contas e atribuir perfis, para controlar o acesso à aplicação.
- Critérios: (a) criar utilizador com palavra-passe guardada com hash; (b) atribuir perfil entre coordenador, direcção e funcionário; (c) só o perfil coordenador acede à gestão.

## 5. Ordenação da lista do produto e justificação

1. **Autenticação/perfis, turmas/alunos, ocorrências, medidas, histórico (issues #1–#5)** — são o produto mínimo obrigatório e são pré-requisito para todos os cenários do enunciado.
2. **Encarregados e contactos (issue #6)** — o segundo cenário (“o encarregado já foi contactado?”) depende destes dados, mas o produto mínimo pode demonstrar o acompanhamento só com medidas.
3. **Reuniões de acompanhamento (issue #7)** — são o passo seguinte do acompanhamento e estão previstas para a Sprint 3 (RF-12); não dependem dos relatórios.
4. **Relatórios por turma (issue #8) e notificações/lembretes (issue #9)** — os relatórios são necessários no terceiro cenário (fim de trimestre) e os lembretes reduzem faltas de acompanhamento; ambos ficam para a Sprint 4 (RF-13 e RF-14).
5. **Gestão avançada de utilizadores (issue #10)** — mantemos as contas de demonstração na Sprint 1; a criação de contas pela interface fica para a Sprint 5.

**Propostas e rejeições justificadas:**
- **Acrescentar:** campo “gravidade” na ocorrência, para ordenar o trabalho do coordenador; e Indicador “medidas por cumprir” no painel.
- **Adiar nesta versão:** publicação online, por falta de tempo; fica como opção valorizada para sprints seguintes.
- **Rejeitar nesta versão:** envio por correio/SMS, por falta de credenciais; e acesso directo dos encarregados ao sistema, porque a Lei n.º 22/11 exige cuidado com dados pessoais e o pedido original só prevê contacto pelo coordenador.

## 6. Lista de issues, etiquetas e ordem

A lista do produto está registada nas issues do repositório: [Lista de issues](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues). As issues do produto mínimo têm a etiqueta [`MVP`](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues?q=is%3Aissue+label%3AMVP). Fonte: GitHub Docs, «About issues» — https://docs.github.com/en/issues/tracking-your-work-with-issues/about-issues (consulta em 4/12/2026).

| Issue | História | Etiqueta | Sprint / prioridade | Estado |
|---|---|---|---|---|
| [#1](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/1) | Autenticação por palavra-passe e acesso por perfil | `MVP` | Sprint 1 | Fechada |
| [#2](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/2) | Gestão de turnos, cursos, classes, turmas e alunos | `MVP` | Sprint 1 | Fechada |
| [#3](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/3) | Registo de ocorrências com vários alunos | `MVP`, `sprint-1` | Sprint 1 | Fechada |
| [#4](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/4) | Registo de medidas e acompanhamento do cumprimento | `MVP`, `sprint-1` | Sprint 1 | Fechada |
| [#5](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/5) | Consulta do histórico individual do aluno | `MVP`, `sprint-1` | Sprint 1 | Fechada |
| [#6](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/6) | Registo de encarregados de educação e contactos | — | Sprint 2 | Aberta |
| [#7](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/7) | Agendar reuniões de acompanhamento | — | Sprint 3 | Aberta |
| [#8](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/8) | Relatórios e indicadores por turma | — | Sprint 4 | Aberta |
| [#9](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/9) | Notificações e lembretes de prazos | — | Sprint 4 | Aberta |
| [#10](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/10) | Gerir utilizadores e perfis | — | Sprint 5 | Aberta |

As issues #11–#15 são tarefas de apoio da Sprint 1 (documentação, testes e registo do processo), não fazem parte da lista do produto.

O diagrama de casos de uso está em [`docs/casos-de-uso.md`](casos-de-uso.md).
