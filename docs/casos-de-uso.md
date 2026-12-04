# Diagrama de casos de uso

![Diagrama UML de casos de uso da Caderneta Digital](casos-de-uso.svg)

O diagrama segue a notação UML de casos de uso: os actores estão fora do sistema, os casos de uso dentro do limite do sistema e as relações `<<include>>` mostram os casos de uso incluídos. Fonte: Sommerville, *Software Engineering*, capítulo 4 (modelação de casos de uso).

O código-fonte PlantUML está em [`casos-de-uso.puml`](casos-de-uso.puml) e a imagem renderizada em [`casos-de-uso.svg`](casos-de-uso.svg). A lista de issues que dá origem a estes casos de uso está em [Lista de issues](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues).

## Descrições resumidas

| Caso de uso | Actor principal | Fluxo principal |
|---|---|---|
| Autenticar-se | Todos | Introduzir utilizador e palavra-passe → validar → abrir sessão com perfil. |
| Gerir turmas e alunos | Coordenador, Funcionário | Criar turma/turno/curso/classe → registar aluno → consultar lista. |
| Registar ocorrência | Coordenador, Funcionário | Preencher descrição e data → seleccionar alunos → indicar testemunhas → guardar. |
| Associar vários alunos | Coordenador | Incluído no registo de ocorrência; selecção múltipla obrigatória. |
| Registar medidas | Coordenador, Funcionário | Escolher aluno envolvido → descrever medida → definir prazo → guardar. |
| Acompanhar cumprimento | Coordenador, Funcionário | Consultar medida → marcar como cumprida. |
| Consultar histórico | Coordenador, Direcção, Funcionário | Abrir aluno → ver ocorrências, medidas e encarregados. |
| Registar contactos | Coordenador | Registar data, meio e resultado do contacto com encarregado. |
| Agendar reuniões | Coordenador | Definir data, participantes e objectivo. |
| Consultar relatórios | Direcção, Coordenador | Ver ocorrências por turma e medidas por cumprir. |
| Gerir utilizadores | Coordenador | Criar conta, atribuir perfil, consultar contas. |
| Receber lembretes | Coordenador | Ver medidas com prazo próximo ou vencido e configurar o canal de aviso. |

**Nota:** os casos de uso “Registar contactos”, “Agendar reuniões”, “Consultar relatórios”, “Gerir utilizadores” e “Receber lembretes” estão previstos na lista do produto, mas só os casos de uso associados às issues #1–#5 fazem parte do produto mínimo da Sprint 1.

## Rastreabilidade para as issues

| Caso de uso | Issue | Produto mínimo |
|---|---|---|
| Autenticar-se | [#1](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/1) | Sim |
| Gerir turmas e alunos | [#2](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/2) | Sim |
| Registar ocorrência / associar vários alunos | [#3](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/3) | Sim |
| Registar medidas / acompanhar cumprimento | [#4](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/4) | Sim |
| Consultar histórico do aluno | [#5](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/5) | Sim |
| Registar contactos | [#6](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/6) | Não (Sprint 2) |
| Agendar reuniões | [#7](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/7) | Não (Sprint 3) |
| Consultar relatórios | [#8](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/8) | Não (Sprint 4) |
| Receber lembretes | [#9](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/9) | Não (Sprint 4) |
| Gerir utilizadores | [#10](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/10) | Não (Sprint 5) |
