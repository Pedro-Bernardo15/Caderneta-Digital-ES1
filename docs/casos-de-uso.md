# Casos de uso

![Diagrama UML de casos de uso da Caderneta Digital](casos-de-uso.svg)

O diagrama segue a notação UML de casos de uso do Lab #03: os actores estão fora do sistema, os casos de uso são elipses dentro do limite do sistema e as associações são linhas simples entre cada actor e os casos de uso em que participa. Fonte: OMG UML 2.5.1 (2017) e Larman (2004).

O código-fonte PlantUML está em [`casos-de-uso.puml`](casos-de-uso.puml) e a imagem renderizada em [`casos-de-uso.svg`](casos-de-uso.svg). A lista de issues que dá origem a estes casos de uso está em [Lista de issues](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues).

No diagrama, as elipses mostram apenas o **nome** do caso de uso; o identificador `UCxx` fica na tabela seguinte e nas especificações, como manda o UML.

**Método:** Um caso de uso é um **objectivo do utilizador**, contado do princípio ao fim. Por isso, **entrar no sistema não é um caso de uso** — é pré-condição de todos os outros — e um passo interno (como associar alunos) não é uma elipse separada. O modelo de especificação tem dez campos: identificador e nome, actor principal, actores secundários, descrição breve, pré-condições, fluxo principal, fluxos alternativos, pós-condições, regras de negócio e requisitos não funcionais.

## Lista de casos de uso

| UC | Caso de uso | Actor principal | Actores secundários | Fluxo principal (resumo) | RF / RNF / RN | Issue |
|---|---|---|---|---|---|---|
| UC01 | Gerir turmas e alunos | Coordenador de Turno | — | Criar turma/turno/curso/classe → registar aluno → consultar lista. | RF03, RF04; RNF01–RNF03 | [#2](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/2) |
| UC02 | Registar ocorrência | Coordenador de Turno, Funcionário | — | Preencher descrição e data → seleccionar alunos → indicar testemunhas → guardar. | RF05, RF06; RN01; RNF01–RNF04 | [#3](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/3) |
| UC03 | Registar medida | Coordenador de Turno, Funcionário | — | Escolher aluno envolvido → descrever medida → definir prazo → guardar. | RF07; RN02, RN03; RNF01–RNF04 | [#4](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/4) |
| UC04 | Registar cumprimento | Coordenador de Turno, Funcionário | — | Consultar medida → registar cumprimento → actualizar estado. | RF08; RN03; RNF01, RNF04 | [#4](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/4) |
| UC05 | Consultar histórico do aluno | Coordenador de Turno, Direcção, Funcionário | — | Abrir aluno → ver ocorrências e medidas; o Coordenador e a Direcção vêem também encarregados, contactos e reuniões. | RF09; RN05, RN06, RN07; RNF01–RNF03 | [#5](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/5) |
| UC06 | Gerir encarregados e contactos | Coordenador de Turno | — | Criar encarregado → associar a aluno → registar contactos (data, meio e resumo). | RF10, RF11; RN07; RNF01–RNF05 | [#6](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/6) |
| UC07 | Agendar reunião | Coordenador de Turno | — | Definir data, participantes e objectivo → guardar. | RF12; RN07; RNF01–RNF03 | [#7](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/7) |
| UC08 | Consultar relatórios | Coordenador de Turno, Direcção | — | Escolher turma → ver ocorrências por turma e medidas por cumprir. | RF14; RN05, RN06; RNF01–RNF03 | [#8](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/8) |
| UC09 | Consultar lembretes | Coordenador de Turno | Tempo | Ver medidas com prazo próximo ou vencido e configurar o canal de aviso. | RF13; RN02, RN03; RNF01–RNF03 | [#9](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/9) |
| UC10 | Gerir utilizadores e perfis | Coordenador de Turno | — | Criar conta → atribuir perfil → consultar contas. | RF15; RN04; RNF04 | [#10](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/10) |

Fazem parte do **produto mínimo** os casos de uso **UC01–UC05** (issues #1–#5). Os restantes estão previstos na lista do produto para as sprints seguintes.

## Expressões rejeitadas

| Expressão rejeitada | Porque não é um caso de uso |
|---|---|
| Entrar no sistema / autenticar-se | É a **pré-condição** para começar os outros casos de uso; ninguém entra no sistema só para entrar. Fica nas pré-condições de cada especificação e no diagrama como ausência de elipse. |
| Associar vários alunos | É um **passo** de «Registar ocorrência» (UC02). Sozinho, não dá ao coordenador o objectivo completo. |
| Validar palavra-passe | É um passo interno da autenticação, que é pré-condição; não é um objectivo do utilizador. |
| Calcular o estado da medida | É processamento interno de «Registar medida» (UC03) e «Registar cumprimento» (UC04); não é uma tarefa do utilizador. |
| Gravar na base de dados | É uma operação interna do sistema, não um objectivo de quem o usa. |
| Receber lembretes | Está escrito na voz passiva e não descreve uma acção do utilizador. Substituído por «Consultar lembretes» (UC09), com o actor **Tempo** a accionar a geração automática. |
| Gerar relatório | É o sistema a trabalhar por dentro; o objectivo do utilizador é «Consultar relatórios» (UC08). |

## Especificações

O Lab #03 recomenda especificar primeiro os casos de uso que são o centro do negócio, aplicam regras de negócio e têm fluxos alternativos. Escolhemos **UC02 (Registar ocorrência)** e **UC03 (Registar medida)**: são o centro do acompanhamento, aplicam as regras RN01–RN03 e têm erros que o programador tem de tratar.

### UC02: Registar ocorrência

| Campo | Descrição |
|---|---|
| **Identificador e nome** | UC02: Registar ocorrência |
| **Actor principal** | Coordenador de Turno (o Funcionário partilha o mesmo objectivo) |
| **Actores secundários** | Nenhum. Os alunos, as testemunhas e os intervenientes são dados registados, não usam o sistema. |
| **Descrição breve** | O coordenador regista uma ocorrência disciplinar, descreve o sucedido e associa os alunos envolvidos. |
| **Pré-condições** | O utilizador entrou no sistema com perfil `coordenador` ou `funcionario`. Os alunos estão registados (UC01). |
| **Fluxo principal** | 1. O coordenador indica que quer registar uma ocorrência.<br>2. O sistema pede a data, a gravidade, a descrição, os alunos, as testemunhas e os intervenientes.<br>3. O coordenador preenche os dados e selecciona pelo menos um aluno.<br>4. O sistema verifica que há pelo menos um aluno associado (RN01).<br>5. O sistema regista a ocorrência e associa os alunos seleccionados.<br>6. O sistema mostra a ocorrência registada com os alunos associados. |
| **Fluxos alternativos** | **3a.** O coordenador não selecciona nenhum aluno: o sistema informa que é obrigatório associar pelo menos um aluno (RN01) e não deixa guardar.<br>**3b.** A data ou a descrição estão em falta: o sistema indica o campo em falta e como corrigir (RNF01).<br>**3c.** Tentativa de associar um aluno com estado «Inactivo» ou «Transferido» a uma nova ocorrência: o sistema recusa a associação (mantendo o histórico existente) e apresenta a mensagem explicativa (RN01).<br>**4a.** O sistema não consegue guardar os dados: informa o coordenador e mantém o formulário preenchido. |
| **Pós-condições** | A ocorrência fica registada com pelo menos um aluno associado e aparece no histórico dos alunos (UC05). |
| **Regras de negócio** | RN01 |
| **Requisitos não funcionais** | RNF01, RNF02, RNF03, RNF04 |

### UC03: Registar medida

| Campo | Descrição |
|---|---|
| **Identificador e nome** | UC03: Registar medida |
| **Actor principal** | Coordenador de Turno (o Funcionário partilha o mesmo objectivo) |
| **Actores secundários** | Nenhum. O aluno é o visado pela medida, mas não usa o sistema. |
| **Descrição breve** | O coordenador regista a medida aplicada a um aluno na sequência de uma ocorrência, com prazo e estado inicial. |
| **Pré-condições** | O utilizador entrou no sistema. Existe uma ocorrência registada com o aluno associado (UC02). |
| **Fluxo principal** | 1. O coordenador, no detalhe da ocorrência, indica que quer registar uma medida.<br>2. O sistema pede a descrição da medida, o aluno e o prazo.<br>3. O coordenador descreve a medida, escolhe o aluno e indica o prazo.<br>4. O sistema verifica que o prazo foi indicado (RN02).<br>5. O sistema regista a medida com o estado «Por cumprir» (RN03).<br>6. O sistema mostra a medida no detalhe da ocorrência e no histórico do aluno. |
| **Fluxos alternativos** | **3a.** O prazo não é indicado: o sistema informa que o prazo é obrigatório e não deixa guardar (RN02).<br>**3b.** O aluno indicado não está associado à ocorrência: o sistema apresenta a lista de alunos da ocorrência e pede nova selecção.<br>**4a.** O sistema não consegue guardar os dados: informa o coordenador e mantém o formulário preenchido. |
| **Pós-condições** | A medida fica registada para o aluno, com prazo e estado «Por cumprir»; passa a constar do histórico (UC05) e dos lembretes (UC09). |
| **Regras de negócio** | RN02, RN03 |
| **Requisitos não funcionais** | RNF01, RNF02, RNF03, RNF04 |

## Rastreabilidade

| UC | Caso de uso | RF | RNF | RN | Issue | Produto mínimo |
|---|---|---|---|---|---|---|
| UC01 | Gerir turmas e alunos | RF03, RF04 | RNF01, RNF02, RNF03 | — | [#2](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/2) | Sim |
| UC02 | Registar ocorrência | RF05, RF06 | RNF01, RNF02, RNF03, RNF04 | RN01 | [#3](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/3) | Sim |
| UC03 | Registar medida | RF07 | RNF01, RNF02, RNF03, RNF04 | RN02, RN03 | [#4](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/4) | Sim |
| UC04 | Registar cumprimento | RF08 | RNF01, RNF04 | RN03 | [#4](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/4) | Sim |
| UC05 | Consultar histórico do aluno | RF09 | RNF01, RNF02, RNF03 | RN05, RN06, RN07 | [#5](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/5) | Sim |
| UC06 | Gerir encarregados e contactos | RF10, RF11 | RNF01, RNF02, RNF03, RNF04, RNF05 | RN07 | [#6](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/6) | Não (Sprint 2) |
| UC07 | Agendar reunião | RF12 | RNF01, RNF02, RNF03 | RN07 | [#7](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/7) | Não (Sprint 3) |
| UC08 | Consultar relatórios | RF14 | RNF01, RNF02, RNF03 | RN05, RN06 | [#8](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/8) | Não (Sprint 4) |
| UC09 | Consultar lembretes | RF13 | RNF01, RNF02, RNF03 | RN02, RN03 | [#9](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/9) | Não (Sprint 4) |
| UC10 | Gerir utilizadores e perfis | RF15 | RNF04 | RN04 | [#10](https://github.com/Pedro-Bernardo15/Caderneta-Digital-ES1/issues/10) | Não (Sprint 5) |

## Nota sobre o diagrama

- **Entrar no sistema** não aparece como caso de uso: é pré-condição, como manda o Lab #03.
- **Associar vários alunos** não aparece como elipse nem como `<<include>>`: é um passo de UC02, tal como  «verificar se o aluno tem menos de três livros».
- O actor **Tempo** (não humano) está ligado a UC09, porque é ele que acciona a geração automática dos lembretes quando um prazo se aproxima.
- O **Encarregado de Educação** e o **Professor** não são actores: não têm conta nem acesso ao sistema nesta versão. São entidades de dados, registadas pelo coordenador.
- A **Direcção** só aparece ligada aos casos de uso de consulta (UC05 e UC08), para não sugerir permissão de escrita. A aplicação aplica o perfil só de leitura (RN05).
- O **Funcionário** consulta o histórico operacional (ocorrências e medidas), mas os encarregados, contactos e reuniões ficam reservados ao Coordenador e à Direcção (RN06, RN07).
