# Sprint 5 — 10 a 13 de Dezembro de 2026

**Semanas simuladas:** Semana 9 (10–11 Dez) e Semana 10 (12–13 Dez).
**Duração real:** 4 dias (registo fechado em 12/12; a entrega formal ocorre até 13/12, 23h59).
**Etiqueta Git:** `sprint-5` (commit final da entrega). **Estado:** concluída — produto executável, testado e documentado.

> **Nota de método:** esta é a primeira sprint com incremento de produto verificável. O planeamento, as reuniões diárias e a retrospectiva continuam a ser reconstruídos a partir dos commits, dos testes e do estado das issues; não há actas escritas no próprio dia. Ao contrário das sprints anteriores, todos os factos abaixo podem ser conferidos no repositório.

## Planeamento (10 de Dezembro)

**Objectivo da Sprint 5:** consolidar uma única aplicação executável da Caderneta Digital, fechar as cinco issues de produto que ficaram abertas (#6 a #10) e entregar o relatório final com evidência de processo, testes e medidas de fluxo.

**Issues escolhidas (Lista da Sprint):**

| Issue | Título | Origem | Estado no fim da sprint | Evidência principal |
|---|---|---|---|---|
| #6 | Registo de encarregados de educação e contactos | Sprint 2, transitada | **Fechada** | `guardians`, `contacts`, ficha do aluno; `guardians.test.js` |
| #7 | Agendar reuniões de acompanhamento | Sprint 3, transitada | **Fechada** | `meetings`, página de reuniões; teste em `guardians.test.js` |
| #8 | Relatórios e indicadores por turma | Sprint 4, transitada | **Fechada** | `reports`, página de relatórios, 5 testes |
| #9 | Notificações e lembretes de prazos | Sprint 4, transitada | **Fechada** | `notifications`, `scheduler`, sino e página, 7 testes |
| #10 | Gerir utilizadores e perfis | Sprint 5 | **Fechada** | `users`, página de utilizadores, 7 testes |

**Âmbito adicional, sem issue própria:** revisão de acessibilidade, correcção da paginação e da edição de alunos/contactos, redução das permissões do Funcionário, manual do utilizador, relatório de testes, modelo de dados e relatório final.

**Adaptação dos eventos:** planeamento de 45 min; reunião diária escrita de 13 min; revisão de 37 min; retrospectiva de 30 min (ver a secção «Eventos» do [`processo.md`](../processo.md)).

## Reuniões diárias (reconstruído)

### 10 de Dezembro — Semana 9

- **Plano do dia:** integrar a aplicação trazida por Guilherme Mota e passar a usá-la como base única da entrega.
- **O que ficou registado:** `eba95a5` reorganizou a pasta do frontend; `afbd850` acrescentou o backend de autenticação e registo (75 ficheiros, +5 200 linhas); `2b17186` acrescentou a base de dados e as restantes funcionalidades (27 ficheiros, +1 248/−135); `ac68528` actualizou o frontend (49 ficheiros, +5 985/−160).
- **Decisão:** a aplicação da Sprint 5 passa a ser a base da entrega. O esqueleto de 9 de Dezembro e a versão histórica da etiqueta `sprint-1` ficam apenas como referência.
- **Impedimento:** existiam três bases diferentes (aplicação da `sprint-1`, esqueleto de 9/12 e aplicação do Mota35). A decisão de consolidar numa só eliminou o risco de entregar uma versão incoerente.

### 11 de Dezembro — Semana 9

- **Plano do dia:** corrigir defeitos encontrados no frontend e fechar a acessibilidade.
- **O que ficou registado:** `1824622` corrigiu a paginação, a edição de alunos e os contactos; `54954f7` corrigiu contraste, cabeçalhos de tabela e foco nos diálogos; `c171191` acrescentou o modelo de dados, o manual e o relatório de testes.
- **Impedimento:** as correcções de acessibilidade obrigaram a rever 13 ficheiros; a auditoria Lighthouse passou a fazer parte da revisão.
- **Nota de processo:** `907e772` é um commit vazio («Algumas alterações feitas», sem ficheiros alterados). Fica registado como falha de disciplina de commits, não como trabalho.

### 12 de Dezembro — Semana 10

- **Plano do dia:** reduzir as permissões do Funcionário, repetir os testes e preparar o relatório final.
- **O que ficou registado:** `77163d9` reduziu o Funcionário a leitura de turmas/alunos e ao registo de ocorrências/medidas (16 ficheiros, +73/−53); a suite `node --test` voltou a passar **90/90**; o smoke test devolveu **403** nas rotas de gestão e **200** nas rotas de leitura/registo permitidas.
- **Impedimento:** o token GitHub disponível não tem os âmbitos `read:project`/`project`.
### 13 de Dezembro — Semana 10

- **Plano do dia:** entrega formal do relatório `ES1_M3_LAB02_G06.pdf` e fecho da sprint.
- **O que ficou registado:** o acesso do Funcionário a encarregados, contactos e reuniões foi retirado das rotas e do histórico (`c620447`). Em seguida, os PRs **#32** (`82a6ce9`) e **#33** (`42bd04e`) corrigiram a associação de alunos inactivos/transferidos em novas ocorrências, a protecção contra auto-desactivação/auto-alteração de perfil do Coordenador, os relatórios, a listagem de encarregados, os textos de contactos, o formato de testemunhas/intervenientes e a visibilidade do botão de remover aluno. A suite `node --test` passou a **94/94** (11,7 s, 13 ficheiros de teste).
- **Estado:** a entrega é feita até às 23h59, para `judson.paiva@isptec.co.ao`, com o assunto `[ES1][M3][LAB02] Relatório - Caderneta Digital`.

## Revisão da sprint (12 de Dezembro)

A revisão foi feita sobre a aplicação a correr localmente, com dados fictícios e os três perfis:

| Verificação | Resultado |
|---|---|
| Backend (API REST, porta 3000) | 45 rotas; resposta 200 nas rotas públicas de saúde e nas rotas autenticadas permitidas. |
| Frontend (porta 3001) | 15 páginas autenticadas + ecrã de início de sessão; navegação filtrada por perfil. |
| Coordenador | Cria e edita turmas, alunos, ocorrências, medidas, encarregados, contactos, reuniões e utilizadores. |
| Direcção | Só leitura de turmas, alunos, histórico, ocorrências, medidas e relatórios; sem escrita e sem utilizadores. |
| Funcionário | **403** em turmas/alunos (criação) e utilizadores; **200** na leitura de turmas/alunos/ocorrências/medidas e no registo de ocorrências/medidas. |
| Testes automatizados | **90 testes, 90 aprovados, 0 falhas** (`node --test`, 12/12/2026); após as correcções de 13/12 (permissões e PRs #32–#33), **94/94**. |
| Acessibilidade (Lighthouse) | **100 %** nas páginas de turmas, alunos, ficha do aluno, ocorrências e medidas. |
| Dados | Apenas dados fictícios, em cumprimento da Lei n.º 22/11. |

**Retorno do coordenador de turno:** o Product Owner representa o coordenador e validou os cinco fluxos do manual (turmas, alunos, ocorrências, medidas, relatórios). Não houve reunião presencial registada; a demonstração foi feita na aplicação local.

## Retrospectiva (reconstruído)

**O que correu bem:**

- a decisão de consolidar numa única aplicação desbloqueou a entrega;
- as cinco issues de produto foram implementadas e cobertas por testes;
- a suite cresceu para 90 testes e passou a ser executada antes de cada integração;
- a acessibilidade foi tratada como requisito (RNF02), não como acabamento;
- as permissões passaram a ter uma matriz única (`config/permissions.js`) e testes próprios.

**O que não correu bem:**

- as sprints 2, 3 e 4 não produziram incremento de produto; #6–#10 estiveram abertas 15 dias;
- o WIP real esteve quase sempre acima do limite de 2;
- as permissões do Funcionário foram corrigidas duas vezes (documentação em 9/12 e código em 12/12), o que é retrabalho;
- houve um commit vazio (`907e772`);
- as reuniões diárias continuaram a ser reconstruídas no fim, não registadas no dia;
- a etiqueta `sprint-2` e a `sprint-3` não chegaram a ser criadas.

**Uma melhoria concreta para o futuro:** definir o âmbito de cada sprint a partir da capacidade real (issues fechadas nas sprints anteriores), com um máximo de duas issues em «Em curso» e um PR por issue. Foi esta a medida que faltou nas sprints 2 a 4.

## Contribuições por membro

| Membro | Contribuição registada | Revisão de código feita |
|---|---|---|
| Pedro Bernardo (`Pedro-Bernardo15`) | Aplicação consolidada e corrigida (`1824622`, `54954f7`, `77163d9`); modelo de dados, manual e testes (`c171191`); relatório final e registos das sprints 4 e 5 | Revisão da aplicação e dos testes; correcção da matriz de permissões |
| Guilherme Mota (`Mota35`) | Base da aplicação: backend, base de dados e frontend (`eba95a5`, `afbd850`, `2b17186`, `ac68528`) | Nenhuma revisão formal registada |
| David De Brito (`DAVID-947`) | Sem commits nesta sprint; contribuiu para os requisitos e casos de uso nas sprints anteriores (`ffac268`, PR #25) | PR #25 |
| Faustino Marcos (`Fmarcos2023`) | Sem commits nesta sprint; contribuiu para os requisitos e para o esqueleto de frontend (`17e582b`) | Nenhuma |

*Compilado a partir dos commits e das revisões; cada membro deve confirmar a sua linha.*

## Commits da sprint

| Commit | Data | Autor | Assunto | Alteração |
|---|---|---|---|---|
| `eba95a5` | 10/12 07:51 | Guilherme Mota | Organizando a pasta do front | 5 ficheiros movidos, 0 linhas |
| `afbd850` | 10/12 07:53 | Guilherme Mota | `add backend` (login, registo) | 75 ficheiros, +5 200 |
| `2b17186` | 10/12 08:29 | Guilherme Mota | Base de dados e outras funcionalidades no backend | 27 ficheiros, +1 248/−135 |
| `ac68528` | 10/12 09:43 | Guilherme Mota | Frontend modificado | 49 ficheiros, +5 985/−160 |
| `1824622` | 11/12 20:04 | Pedro Bernardo | `fix(frontend)`: paginação, edição de alunos e contactos | 4 ficheiros, +91/−8 |
| `54954f7` | 11/12 20:30 | Pedro Bernardo | `fix(frontend)`: acessibilidade (contraste, cabeçalhos, foco) | 13 ficheiros, +87/−34 |
| `c171191` | 11/12 20:33 | Pedro Bernardo | `docs`: modelo de dados, manual e relatório de testes | 2 ficheiros, +323 |
| `907e772` | 11/12 20:58 | Pedro Bernardo | «Algumas alterações feitas» | **commit vazio** (0 ficheiros) |
| `77163d9` | 12/12 02:36 | Pedro Bernardo | Reduz permissões do Funcionário a leitura e registo diário | 16 ficheiros, +73/−53 |

**Etiqueta `sprint-5`:** criada no commit final da entrega, que inclui este registo, as secções 11–14 do `README.md` e o relatório final.

## Medidas de fluxo da sprint

| Medida | Valor | Como foi calculada |
|---|---|---|
| Débito (*throughput*) | **5 issues de produto concluídas** (#6–#10) | Issues fechadas em 12/12 com comentário de evidência. |
| Trabalho em curso (WIP) | **5 → 0** | As cinco issues estavam abertas no início e foram fechadas no fim. O pico de 5 continua acima do limite de 2. |
| Tempo de ciclo | **15 dias** por issue | Data de fecho (12/12) menos a data de criação (27/11), para #6–#10. |
| Idade do item mais antigo no início | **13 dias** | 27/11 a 10/12. |
| Commits | **9** em 3 dias com actividade (10, 11 e 12/12) | `git log --since=2026-12-10 --until=2026-12-14`. |
| Retrabalho | **2 correcções** de permissões | `83642f7` (documentação, Sprint 4) e `77163d9` (código, Sprint 5). |

## Fecho da sprint

| Verificação | Resultado |
|---|---|
| Incremento de produto | Aplicação executável com backend, base de dados, frontend e testes. |
| Issues #6–#10 | Fechadas em 12/12 com comentário de evidência; #9 com a ressalva do canal externo rejeitado. |
| Etiqueta `sprint-5` | Criada no commit final da entrega. |
| Aplicação na `main` | Presente em `sistema/backend` e `sistema/Frontend`. |
| Relatório final | [`docs/relatorio-final.md`](../docs/relatorio-final.md) e `ES1_M3_LAB02_G06.pdf`. |

As medidas de fluxo consolidadas das cinco sprints estão na secção 13 do [`README.md`](../README.md#actividade-13--medidas-de-fluxo) e no [`docs/relatorio-final.md`](../docs/relatorio-final.md).
