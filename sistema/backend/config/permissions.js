'use strict';

const { ROLES } = require('./constants');

const { COORDENADOR, DIRECAO, FUNCIONARIO } = ROLES;

/**
 * Matriz central de acessos. É a única fonte de verdade das permissões:
 * as rotas limitam-se a referenciar estas listas.
 *
 * - read: leitura de dados escolares (a Direcção só tem leitura — RN05);
 * - write: registo/alteração operacional de ocorrências e medidas (RN06);
 * - coordinatorOnly: utilizadores (RN04), estrutura base, turmas, alunos e
 *   gestão de encarregados, contactos e reuniões (RN07);
 * - followUp: leitura de encarregados, contactos e reuniões (Coordenador e
 *   Direcção). O Funcionário não lê estes dados pessoais (RN06);
 * - reports: relatórios (RN05, RN06).
 */
const ACCESS = Object.freeze({
  authenticated: Object.freeze([COORDENADOR, DIRECAO, FUNCIONARIO]),
  read: Object.freeze([COORDENADOR, DIRECAO, FUNCIONARIO]),
  write: Object.freeze([COORDENADOR, FUNCIONARIO]),
  coordinatorOnly: Object.freeze([COORDENADOR]),
  followUp: Object.freeze([COORDENADOR, DIRECAO]),
  reports: Object.freeze([COORDENADOR, DIRECAO]),
});

module.exports = { ACCESS };
