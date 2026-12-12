# Sprint 4 — 6 a 9 de Dezembro de 2026

**Semanas simuladas:** Semana 7 (6–7 Dez) e Semana 8 (8–9 Dez).
**Duração real:** 4 dias. **Etiqueta Git:** `sprint-4` (commit `83642f7`). **Estado:** concluída com incremento parcial — documentação e esqueleto de frontend; produto executável ainda não integrado.

> **Nota de método:** não existe registo escrito, no próprio dia, das reuniões diárias nem da retrospectiva desta sprint. As secções assinaladas como «reconstruído» foram preenchidas a partir dos commits, do estado das issues e dos ficheiros do repositório. Ficam como lacuna a corrigir, tal como já aconteceu na Sprint 3. A Sprint 4 é a primeira em que o grupo tentou construir a aplicação a partir do zero; até aqui só existia a versão histórica da etiqueta `sprint-1`.

## Planeamento (6 de Dezembro)

**Objectivo da Sprint 4:** iniciar o desenvolvimento da aplicação real da Caderneta Digital — base de dados, backend e frontend — e concluir as issues de produto previstas para esta sprint, **#8 (relatórios e indicadores por turma)** e **#9 (notificações e lembretes)**, sem perder a qualidade dos requisitos e dos casos de uso.

**Issues escolhidas (Lista da Sprint):**

| Issue | Título | Origem | Responsável (plano) | Estado no fim da sprint |
|---|---|---|---|---|
| #8 | Relatórios e indicadores por turma | Mapa da Actividade 10 | Guilherme Mota | Não concluída — transitou para a Sprint 5 |
| #9 | Notificações e lembretes de prazos | Mapa da Actividade 10 | Guilherme Mota | Não concluída — transitou para a Sprint 5 |
| #6 | Registo de encarregados de educação e contactos | Transitada da Sprint 3 | Faustino Marcos | Em aberto — implementada na Sprint 5 |
| #7 | Agendar reuniões de acompanhamento | Transitada da Sprint 3 | Faustino Marcos | Em aberto — implementada na Sprint 5 |

**Porque entram #6 e #7 nesta lista:** o mapa de [`docs/requisitos.md`](../docs/requisitos.md) §5 coloca-as na Sprint 2 e na Sprint 3, mas nenhuma foi entregue. Em vez de as manter num limbo, o grupo assumiu-as como dívida e planeou fechá-las no mesmo incremento de produto.

**Adaptação dos eventos:** planeamento de 45 min; reunião diária escrita de 13 min; revisão de 37 min; retrospectiva de 30 min (ver a secção «Eventos» do [`processo.md`](../processo.md)).

## Reuniões diárias (reconstruído)

| Data | Semana | Plano do dia (a partir do trabalho registado) | Impedimentos e decisões |
|---|---|---|---|
| 6 de Dezembro | Semana 7 | Arrancar o modelo de dados e preparar as issues #8 e #9. | Nenhum commit registado. O arranque do backend não deixou evidência no repositório. |
| 7 de Dezembro | Semana 7 | Continuar o modelo de dados e a estrutura do backend. | Nenhum commit registado. O trabalho ficou na máquina de cada membro e não foi integrado no github. |
| 8 de Dezembro | Semana 8 | Alinhar requisitos, casos de uso e diagrama com o método do Lab #03. | O diagrama tinha nomes com `UCxx` e actores só de um lado; foi corrigido. O trabalho de produto continuou sem integração. |
| 9 de Dezembro | Semana 8 | Criar a estrutura inicial do frontend e rever permissões. | O frontend ficou reduzido a cinco ficheiros estáticos (`index.html`, `css/style.css`, `js/app.js`) sem backend associado. Ficou claro que a aplicação teria de ser reconstruída na Sprint 5. |

**O que mudou no repositório:** a Sprint 4 só tem commits de documentação (8 de Dezembro) e um esqueleto de frontend (9 de Dezembro). Não há backend, base de dados, testes nem aplicação executável ao fim dos quatro dias.

## Revisão da sprint (9 de Dezembro)

Não houve demonstração de produto ao coordenador de turno, porque não existia incremento executável para mostrar. A revisão limitou-se ao que estava integrado:

| Verificação | Resultado |
|---|---|
| Documentação de requisitos e casos de uso | Alinhada com o Lab #03 (`dbaa1d6`, `30fa2e1`) e revista por David De Brito e Faustino Marcos (`ffac268`, `9f2f4af`, `9cc3f41`, `4db5262`). |
| Frontend | Esqueleto estático de cinco ficheiros (`17e582b`), sem ligação à API. |
| Permissões do Funcionário | Corrigidas na documentação (`83642f7`); a implementação real só veio com o backend da Sprint 5. |
| Issues #8 e #9 | Abertas, sem etiqueta, sem responsável atribuído no GitHub e sem `Iteration`. |

**Retorno do coordenador de turno:** não registado. O Product Owner (Pedro Bernardo) representa o coordenador de turno, como previsto na Actividade 12, e assume a decisão de transitar #8 e #9 para a Sprint 5.

## Retrospectiva (reconstruído)

A evidência do repositório mostra uma sprint com muito trabalho não integrado:

- 8 commits em 4 dias, mas **nenhum** toca no backend, na base de dados ou nos testes;
- 7 dos 8 commits são de documentação ou de estrutura estática;
- as cinco issues de produto abertas (#6–#10) somam 12 dias de idade no fim da sprint;
- o WIP real (5 itens abertos) ficou muito acima do limite de 2 definido em [`processo.md`](../processo.md);
- o esqueleto de frontend criado em `sistema/` não tinha API nem dados e não podia ser demonstrado.

**Causa provável:** o grupo tentou construir a aplicação e, em paralelo, fechar a documentação do Lab #03, sem um ramo e um PR por issue. O trabalho ficou disperso por máquinas diferentes.

**Mudanças decididas para a Sprint 5:**

1. **Uma única aplicação como base.** O grupo adoptou a aplicação trazida por Guilherme Mota em 10 de Dezembro (backend Node.js sem dependências + frontend) como base da entrega. O esqueleto de 9 de Dezembro e a aplicação histórica da etiqueta `sprint-1` ficaram apenas como referência.
2. **Fechar as cinco issues de produto de uma vez.** #6, #7, #8, #9 e #10 passam a ser o âmbito da Sprint 5, com evidência de implementação e de teste.
3. **Um PR por issue** e revisão por outro membro antes de integrar.
4. **Registar as reuniões diárias no próprio dia**, em vez de as reconstruir no fim.
5. **Medir o fluxo com dados reais** (commits, issues e datas), não com estimativas.

## Contribuições por membro

| Membro | Contribuição registada | Revisão de código feita |
|---|---|---|
| Pedro Bernardo (`Pedro-Bernardo15`) | Requisitos, casos de uso e diagrama (`dbaa1d6`, `30fa2e1`); correcção das permissões do Funcionário (`83642f7`) | Nenhuma revisão formal registada |
| David De Brito (`DAVID-947`) | Revisão da tabela de autores dos requisitos (`ffac268`) | Nenhuma |
| Faustino Marcos (`Fmarcos2023`) | Tabela de autores e actor Tempo (`9f2f4af`, `9cc3f41`, `4db5262`); estrutura inicial do frontend (`17e582b`) | Nenhuma |
| Guilherme Mota (`Mota35`) | Sem commits nesta sprint; a aplicação que veio a ser a base da entrega foi integrada em 10 de Dezembro | Nenhuma |

*Compilado a partir dos commits e das revisões; cada membro deve confirmar a sua linha.*

## Commits da sprint

| Commit | Data | Autor | Assunto | Alteração |
|---|---|---|---|---|
| `dbaa1d6` | 8/12 11:56 | Pedro Bernardo | Requisitos, casos de uso e diagrama alinhados com o método do Lab #03 | 6 ficheiros, +267/−136 |
| `30fa2e1` | 8/12 12:16 | Pedro Bernardo | Diagrama de casos de uso: nomes sem `UCxx` e actores dos dois lados | 3 ficheiros, +26/−30 |
| `ffac268` | 8/12 12:49 | David De Brito | Algumas alterações feitas (tabela de autores) | 1 ficheiro, +1/−1 |
| `9f2f4af` | 8/12 13:27 | Faustino Marcos | Algumas alterações feitas na tabela de autores | 1 ficheiro, +1/−1 |
| `9cc3f41` | 8/12 13:29 | Faustino Marcos | Algumas alterações feitas na tabela de autores | 1 ficheiro, +1/−1 |
| `4db5262` | 9/12 13:15 | Faustino Marcos | Time (actor Tempo nos requisitos) | 1 ficheiro, +1/−1 |
| `17e582b` | 9/12 15:30 | Faustino Marcos | `feat`: cria estrutura inicial do frontend | 5 ficheiros, +167 |
| `83642f7` | 9/12 23:21 | Pedro Bernardo | Corrige permissões do Funcionário e gatilho dos lembretes | 1 ficheiro, +2/−2 |

**Etiqueta `sprint-4`:** criada em `83642f7`, o último commit da sprint.

## Medidas de fluxo da sprint

| Medida | Valor | Como foi calculada |
|---|---|---|
| Débito (*throughput*) | **0 issues de produto concluídas** | Issues fechadas entre 6 e 9/12: nenhuma. |
| Trabalho em curso (WIP) | **5 issues abertas** (#6–#10) | Estado das issues no fim da sprint. Ultrapassa o limite de 2 definido no `processo.md`. |
| Tempo de ciclo | **Não aplicável** | Não houve item concluído dentro da sprint. |
| Idade do item mais antigo | **12 dias** (#6–#10, criadas em 27/11) | Data de fim da sprint (9/12) menos a data de criação. |
| Commits | **8** em 2 dias com actividade (8 e 9/12) | `git log --since=2026-12-06 --until=2026-12-10`. |
| Ficheiros de produto alterados | **5** (esqueleto de frontend) | `17e582b`; os restantes commits são de documentação. |

## Fecho da sprint

| Verificação | Resultado |
|---|---|
| Incremento de produto | Parcial: documentação alinhada e esqueleto de frontend; sem API, base de dados ou testes. |
| Issues #8 e #9 | Abertas; transitam para a Sprint 5. |
| Issues #6, #7 e #10 | Abertas; entram no âmbito da Sprint 5. |
| Etiqueta `sprint-4` | Criada em `83642f7`. |
| Aplicação na `main` | Ausente; a versão executável continua a ser apenas a da etiqueta `sprint-1`. |

**Destino das issues:** #6, #7, #8, #9 e #10 transitam todas para a Sprint 5 (10 a 13 de Dezembro de 2026), onde são implementadas e fechadas com evidência. As medidas de fluxo consolidadas das cinco sprints estão na secção 13 do [`README.md`](../README.md#actividade-13--medidas-de-fluxo) e no [`docs/relatorio-final.md`](../docs/relatorio-final.md).
