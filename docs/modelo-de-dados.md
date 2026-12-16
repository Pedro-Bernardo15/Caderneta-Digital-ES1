# Modelo de dados — Caderneta Digital

Documento de apoio ao entregável **«Modelo de dados: modelo da base de dados ou descrição da estrutura dos ficheiros»** do Lab #02. Descreve a estrutura realmente usada pela aplicação; não contém dados de alunos.

## 1. Persistência

A aplicação suporta dois modos, com o mesmo modelo lógico:

| Modo | Onde | Quando usar |
|---|---|---|
| Ficheiro JSON (predefinido) | `sistema/backend/data/database.json` | Execução local e demonstração; não exige instalação de base de dados. |
| Supabase / Postgres (opcional) | Tabelas `users`, `shifts`, … | Publicação online; ver `sistema/backend/supabase/schema.sql`. |

No modo JSON, o ficheiro tem a forma:

```json
{
  "schemaVersion": 1,
  "users": [],
  "shifts": [],
  "courses": [],
  "classes": [],
  "turmas": [],
  "students": [],
  "occurrences": [],
  "measures": [],
  "guardians": [],
  "studentGuardians": [],
  "contacts": [],
  "meetings": [],
  "notifications": [],
  "sessions": []
}
```

No modo Supabase, cada colecção corresponde a uma tabela com `id` (chave primária), `data` (`jsonb` com o registo completo), `seq` (ordem de inserção) e `updated_at`. O backend é o único que acede às tabelas, através da chave `service_role`; o RLS bloqueia o acesso público.

Convenções:

- Identificadores: UUID gerados pelo servidor (`newId()`).
- Datas: `AAAA-MM-DD`; data/hora em ISO 8601 (`createdAt`, `updatedAt`, `data` de contactos e reuniões).
- Campos de auditoria: `createdAt`, `updatedAt` e, quando aplicável, `createdBy` (id do utilizador que criou o registo).
- Os nomes apresentados na interface (`turmaNome`, `alunoNome`, `encarregadoNome`, …), a situação das medidas (`situacao`, `diasRestantes`, `vencida`) e a paginação (`meta`) são **calculados** e não ficam gravados.

## 2. Colecções e campos

### `users` — contas e perfis (RN04)

| Campo | Tipo | Obrigatório | Notas |
|---|---|---|---|
| `id` | UUID | sim | Chave primária. |
| `nome` | texto | sim | Até 120 caracteres. |
| `username` | texto | sim | Único (sem distinguir maiúsculas); 3–40 caracteres. |
| `passwordHash` | texto | sim | `scrypt` + salt; nunca é devolvido pela API. |
| `role` | enum | sim | `coordenador`, `direcao`, `funcionario`. |
| `activo` | booleano | sim | Uma conta inactiva não inicia sessão. |
| `createdAt`, `updatedAt` | ISO 8601 | sim | Auditoria. |

### `shifts` — turnos

| Campo | Tipo | Obrigatório | Notas |
|---|---|---|---|
| `id` | UUID | sim | — |
| `nome` | texto | sim | Único. |
| `descricao` | texto | não | Ex.: horário do turno. |
| `createdBy`, `createdAt`, `updatedAt` | — | sim | Auditoria. |

### `courses` — cursos

| Campo | Tipo | Obrigatório | Notas |
|---|---|---|---|
| `id` | UUID | sim | — |
| `nome` | texto | sim | Único. |
| `descricao` | texto | não | — |
| `createdBy`, `createdAt`, `updatedAt` | — | sim | Auditoria. |

### `classes` — classes

| Campo | Tipo | Obrigatório | Notas |
|---|---|---|---|
| `id` | UUID | sim | — |
| `nome` | texto | sim | Ex.: «10ª Classe». |
| `cursoId` | UUID | sim | Referência a `courses.id`. |
| `createdBy`, `createdAt`, `updatedAt` | — | sim | Auditoria. |

### `turmas` — turmas

| Campo | Tipo | Obrigatório | Notas |
|---|---|---|---|
| `id` | UUID | sim | — |
| `nome` | texto | sim | Ex.: «10ª Informática A». |
| `turnoId` | UUID | sim | Referência a `shifts.id`. |
| `cursoId` | UUID | sim | Referência a `courses.id`. |
| `classeId` | UUID | sim | Referência a `classes.id`. |
| `anoLectivo` | texto | sim | Ex.: `2026/2027`. |
| `createdBy`, `createdAt`, `updatedAt` | — | sim | Auditoria. |

### `students` — alunos (RF04, RF05)

| Campo | Tipo | Obrigatório | Notas |
|---|---|---|---|
| `id` | UUID | sim | — |
| `nome` | texto | sim | — |
| `numeroProcesso` | texto | sim | Único. |
| `dataNascimento` | data | sim | Data real do calendário. |
| `genero` | enum | sim | `masculino`, `feminino`, `outro`. |
| `turmaId` | UUID | sim | Referência a `turmas.id`; a turma determina o turno. |
| `turnoId` | UUID | sim | Copiado da turma para consulta rápida. |
| `estado` | enum | sim | `activo`, `inactivo`, `transferido` (predefinição: `activo`). |
| `dataRegisto` | data | sim | Data de inscrição. |
| `createdBy`, `createdAt`, `updatedAt` | — | sim | Auditoria. |

### `occurrences` — ocorrências (RF06–RF09, RN01, RN08)

| Campo | Tipo | Obrigatório | Notas |
|---|---|---|---|
| `id` | UUID | sim | — |
| `titulo` | texto | sim | — |
| `descricao` | texto | sim | Descrição detalhada do acontecimento. |
| `data` | data | sim | Data da ocorrência. |
| `gravidade` | enum | sim | `leve`, `media`, `grave`, `muito_grave`. |
| `alunoIds` | lista de UUID | sim | Pelo menos um aluno (RN01). |
| `testemunhas` | lista de texto | não | Texto livre; professores/funcionários não têm conta (RN08). |
| `intervenientes` | lista de texto | não | Texto livre. |
| `createdBy`, `createdAt`, `updatedAt` | — | sim | Auditoria. |

### `measures` — medidas aplicadas (RF10, RF11, RN02, RN03)

| Campo | Tipo | Obrigatório | Notas |
|---|---|---|---|
| `id` | UUID | sim | — |
| `ocorrenciaId` | UUID | sim | Referência a `occurrences.id`. |
| `alunoId` | UUID | sim | Referência a `students.id`. |
| `descricao` | texto | sim | Medida decidida. |
| `prazo` | data | sim | Não pode ser anterior à data da ocorrência (RN02). |
| `estado` | enum | sim | `Por cumprir` ou `Cumprida`; nasce sempre `Por cumprir` (RN03). |
| `dataAplicacao` | data | sim | — |
| `dataCumprimento` | data | não | Preenchida no `PATCH /api/measures/:id/complete`. |
| `createdBy`, `createdAt`, `updatedAt` | — | sim | Auditoria. |

### `guardians` — encarregados de educação (RF12)

| Campo | Tipo | Obrigatório | Notas |
|---|---|---|---|
| `id` | UUID | sim | — |
| `nome` | texto | sim | — |
| `contacto` | texto | sim | Telefone/contacto do encarregado. |
| `email` | texto | não | — |
| `observacoes` | texto | não | — |
| `createdBy`, `createdAt`, `updatedAt` | — | sim | Auditoria. |

### `studentGuardians` — associação aluno–encarregado

| Campo | Tipo | Obrigatório | Notas |
|---|---|---|---|
| `id` | UUID | sim | — |
| `alunoId` | UUID | sim | Referência a `students.id`. |
| `encarregadoId` | UUID | sim | Referência a `guardians.id`. |
| `parentesco` | texto | sim | Ex.: «Mãe», «Pai», «Tutor». |
| `createdBy`, `createdAt` | — | sim | Auditoria. |

### `contacts` — contactos com encarregados (RF13, RN07)

| Campo | Tipo | Obrigatório | Notas |
|---|---|---|---|
| `id` | UUID | sim | — |
| `alunoId` | UUID | sim | Referência a `students.id`. |
| `encarregadoId` | UUID | sim | Tem de estar associado ao aluno (RN07). |
| `data` | ISO 8601 | sim | Data/hora do contacto. |
| `meioContacto` | enum | sim | `telefone`, `sms`, `whatsapp`, `email`, `presencial`, `carta`, `outro`. |
| `resumo` | texto | sim | O que foi comunicado. |
| `createdBy`, `createdAt` | — | sim | Auditoria. |

### `meetings` — reuniões (RF13)

| Campo | Tipo | Obrigatório | Notas |
|---|---|---|---|
| `id` | UUID | sim | — |
| `alunoIds` | lista de UUID | sim | Alunos abrangidos. |
| `data` | ISO 8601 | sim | Data/hora da reunião. |
| `objectivo` | texto | sim | — |
| `participantes` | lista de texto | não | Texto livre. |
| `observacoes` | texto | não | — |
| `estado` | enum | sim | `Agendada`, `Realizada`, `Cancelada`. |
| `createdBy`, `createdAt`, `updatedAt` | — | sim | Auditoria. |

### `notifications` — notificações e lembretes (RF14)

| Campo | Tipo | Obrigatório | Notas |
|---|---|---|---|
| `id` | UUID | sim | — |
| `utilizadorId` | UUID | sim | Destinatário (referência a `users.id`). |
| `medidaId` | UUID | sim | Referência a `measures.id`. |
| `alunoId` | UUID | sim | Referência a `students.id`. |
| `mensagem` | texto | sim | Texto apresentado. |
| `tipo` | enum | sim | `lembrete` (prazo próximo) ou `vencida` (prazo ultrapassado). |
| `data` | ISO 8601 | sim | Data de criação. |
| `lida` | booleano | sim | `false` até o utilizador abrir a notificação. |
| `lidaEm` | ISO 8601 | não | Preenchida em `PATCH /api/notifications/:id/read`. |

Há no máximo uma notificação por combinação `(utilizadorId, medidaId, tipo)`.

### `sessions` — sessões autenticadas

| Campo | Tipo | Obrigatório | Notas |
|---|---|---|---|
| `id` | texto | sim | SHA-256 do token da cookie; o token em claro não é guardado. |
| `userId` | UUID | sim | Referência a `users.id`. |
| `createdAt` | ISO 8601 | sim | — |
| `expiresAt` | número (epoch ms) | sim | Expira 8 h após a criação. |

## 3. Relações

```text
shifts 1 ─── N turmas        courses 1 ─── N classes
courses 1 ─── N turmas        classes 1 ─── N turmas
turmas 1 ─── N students
students N ─── N guardians   (studentGuardians.parentesco)
occurrences N ─── N students (occurrences.alunoIds)
occurrences 1 ─── N measures
students 1 ─── N measures
students 1 ─── N contacts ─── 1 guardians
students N ─── N meetings    (meetings.alunoIds)
users 1 ─── N notifications ─── 1 measures
users 1 ─── N sessions
users 1 ─── N registos criados (createdBy)
```

## 4. Regras de integridade

| Regra | Onde é garantida |
|---|---|
| `username` e `numeroProcesso` únicos | Serviços de utilizadores e de alunos (409 em duplicado). |
| Uma ocorrência tem pelo menos um aluno existente | RN01, no serviço de ocorrências. |
| Uma medida tem prazo válido e não anterior à ocorrência | RN02, no serviço de medidas. |
| A medida nasce `Por cumprir` e só passa a `Cumprida` pelo endpoint próprio | RN03. |
| Não é possível remover o último Coordenador activo | RN04. |
| A Direcção só lê; o Funcionário não cria nem altera turmas/alunos, não acede a utilizadores nem a relatórios | Matriz `ACCESS` (`config/permissions.js`). |
| Encarregados, contactos e reuniões são escritos só pelo Coordenador e lidos apenas por Coordenador e Direcção | RN06, RN07. |
| Um contacto exige um encarregado associado ao aluno | RN07, no serviço de contactos. |
| As referências (`turmaId`, `cursoId`, `alunoIds`, …) têm de existir | Validação dos serviços (422). |

## 5. Dados fictícios

Os dados criados no primeiro arranque são integralmente fictícios, em cumprimento da Lei n.º 22/11, de 17 de Junho (Lei da Protecção de Dados Pessoais). Para arrancar sem dados escolares de demonstração, usar `SEED_DEMO_DATA=false`; num servidor publicado esses dados só são criados com `SEED_DEMO_DATA=true` explícito; as três contas de demonstração continuam a ser criadas enquanto não existir nenhum utilizador. Em produção, definir `ADMIN_USERNAME` e `ADMIN_PASSWORD` e alterar/desactivar as contas de demonstração.
