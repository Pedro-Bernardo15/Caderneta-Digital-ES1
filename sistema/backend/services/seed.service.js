'use strict';

const { ROLES } = require('../config/constants');
const { hashPasswordSync } = require('../utils/password');
const { newId } = require('../utils/ids');
const { todayString, addDays } = require('../utils/dates');
const { AppError } = require('../utils/errors');

/**
 * Contas de demonstração (documentadas no README). Em produção devem ser
 * alteradas ou desactivadas logo após o primeiro arranque.
 */
const DEMO_ACCOUNTS = Object.freeze({
  coordenador: { nome: 'Coordenador de Demonstração', username: 'coordenador', password: 'Coord#2026', role: ROLES.COORDENADOR },
  direcao: { nome: 'Direcção de Demonstração', username: 'direcao', password: 'Direcao#2026', role: ROLES.DIRECAO },
  funcionario: { nome: 'Funcionário de Demonstração', username: 'funcionario', password: 'Func#2026', role: ROLES.FUNCIONARIO },
});

const ADMIN_USERNAME_RE = /^[a-zA-Z0-9._-]{3,40}$/;

const notConfigured = (message) => new AppError(message, { status: 503, code: 'NOT_CONFIGURED' });

/**
 * Contas a criar quando não há utilizadores:
 * - ADMIN_USERNAME/ADMIN_PASSWORD definidos → apenas esse Coordenador;
 * - em produção sem eles → erro (nunca se criam contas públicas online);
 * - caso contrário (desenvolvimento) → as três contas de demonstração.
 */
function initialAccounts(config) {
  const admin = config.initialAdmin;
  if (admin) {
    if (!ADMIN_USERNAME_RE.test(admin.username)) {
      throw notConfigured('ADMIN_USERNAME inválido: use 3 a 40 caracteres (letras, números, ponto, hífen ou sublinhado).');
    }
    if (admin.password.length < 8 || !/[A-Za-z]/.test(admin.password) || !/\d/.test(admin.password)) {
      throw notConfigured('ADMIN_PASSWORD inválida: use pelo menos 8 caracteres, com letras e números.');
    }
    return {
      coordenador: {
        nome: admin.nome, username: admin.username, password: admin.password, role: ROLES.COORDENADOR,
      },
    };
  }
  if (config.env === 'production') {
    throw notConfigured('Servidor sem utilizadores. Defina ADMIN_USERNAME e ADMIN_PASSWORD para criar o primeiro Coordenador.');
  }
  return DEMO_ACCOUNTS;
}

/**
 * Arranque inicial:
 * - se não existirem utilizadores, cria o primeiro Coordenador (ADMIN_*) ou,
 *   em desenvolvimento, as três contas de demonstração
 *   (sem elas ninguém conseguiria entrar);
 * - se a base de dados acabou de ser criada e `withDemoData` está activo,
 *   cria também dados escolares totalmente fictícios.
 *
 * É idempotente por username: se dois arranques do servidor (serverless)
 * correrem quase ao mesmo tempo, o segundo não volta a criar contas que já
 * existam. O índice único de username na base de dados (ver
 * supabase/schema.sql) é a garantia final contra duplicados.
 */
function seedDatabase({ db, config, clock, withDemoData }) {
  const users = db.collection('users');
  const sameUsername = (a, b) => String(a).toLowerCase() === String(b).toLowerCase();
  const needsUsers = users.count() === 0;
  // Além de a base ter sido criada agora, é preciso que ainda não tenha
  // alunos: assim a função pode ser chamada mais do que uma vez sem duplicar
  // os dados de demonstração.
  const needsDemoData = withDemoData && db.created && db.collection('students').count() === 0;
  if (!needsUsers && !needsDemoData) return;

  db.transaction(() => {
    const now = clock.now().toISOString();
    const today = todayString(clock.now(), config.timezone);
    const userIds = {};

    if (needsUsers) {
      for (const [key, account] of Object.entries(initialAccounts(config))) {
        if (users.count((u) => sameUsername(u.username, account.username)) > 0) continue;
        const user = users.insert({
          id: newId(),
          nome: account.nome,
          username: account.username,
          passwordHash: hashPasswordSync(account.password),
          role: account.role,
          activo: true,
          createdAt: now,
          updatedAt: now,
        });
        userIds[key] = user.id;
      }
    }
    if (needsDemoData) seedDemoData({ db, now, today, userIds });
  });
}

function seedDemoData({ db, now, today, userIds }) {
  const add = (collection, record) => db.collection(collection).insert({
    id: newId(), ...record, createdAt: now, updatedAt: now,
  });
  const ago = (days) => addDays(today, -days);
  const ahead = (days) => addDays(today, days);
  // Autor dos registos: a conta criada neste arranque ou, se outra instância já
  // criou o Coordenador, essa conta (nunca `undefined`).
  const by = userIds.coordenador
    || db.collection('users').findOne((u) => u.role === ROLES.COORDENADOR)?.id
    || null;
  // Com um único administrador inicial (ADMIN_*), os registos de exemplo ficam em nome dele.
  const staffId = userIds.funcionario || by;

  // Estrutura académica
  const manha = add('shifts', { nome: 'Manhã', descricao: 'Das 07h00 às 12h30', createdBy: by });
  const tarde = add('shifts', { nome: 'Tarde', descricao: 'Das 13h00 às 18h30', createdBy: by });
  add('shifts', { nome: 'Noite', descricao: 'Das 18h30 às 22h30', createdBy: by });

  const informatica = add('courses', { nome: 'Informática', descricao: 'Curso técnico de informática', createdBy: by });
  const contabilidade = add('courses', { nome: 'Contabilidade e Gestão', descricao: 'Curso técnico de contabilidade', createdBy: by });

  const info10 = add('classes', { nome: '10ª Classe', cursoId: informatica.id, createdBy: by });
  const info12 = add('classes', { nome: '12ª Classe', cursoId: informatica.id, createdBy: by });
  const cont11 = add('classes', { nome: '11ª Classe', cursoId: contabilidade.id, createdBy: by });

  const anoLectivo = '2026/2027';
  const turmaA = add('turmas', { nome: '10ª Informática A', turnoId: manha.id, cursoId: informatica.id, classeId: info10.id, anoLectivo, createdBy: by });
  const turmaB = add('turmas', { nome: '10ª Informática B', turnoId: tarde.id, cursoId: informatica.id, classeId: info10.id, anoLectivo, createdBy: by });
  const turmaC = add('turmas', { nome: '11ª Contabilidade A', turnoId: manha.id, cursoId: contabilidade.id, classeId: cont11.id, anoLectivo, createdBy: by });
  const turmaD = add('turmas', { nome: '12ª Informática A', turnoId: tarde.id, cursoId: informatica.id, classeId: info12.id, anoLectivo, createdBy: by });

  // Alunos (todos fictícios)
  let seq = 0;
  const student = (nome, genero, nascimento, turma) => {
    seq += 1;
    return add('students', {
      nome, numeroProcesso: `DEMO-2026-${String(seq).padStart(3, '0')}`, dataNascimento: nascimento,
      genero, turmaId: turma.id, turnoId: turma.turnoId, estado: 'activo', dataRegisto: ago(90), createdBy: by,
    });
  };
  const s1 = student('Mateus Domingos', 'masculino', '2010-03-14', turmaA);
  const s2 = student('Luzia Fernandes', 'feminino', '2010-07-02', turmaA);
  const s3 = student('Pedro Cardoso', 'masculino', '2010-11-21', turmaA);
  const s4 = student('Beatriz Sousa', 'feminino', '2010-01-30', turmaA);
  student('Tiago Lopes', 'masculino', '2009-09-09', turmaA);
  const s6 = student('Carla Mendes', 'feminino', '2010-05-17', turmaB);
  const s7 = student('João Baptista', 'masculino', '2010-12-05', turmaB);
  student('Sofia Almeida', 'feminino', '2010-02-11', turmaB);
  student('Rui Gonçalves', 'masculino', '2009-10-28', turmaB);
  const s10 = student('Inês Costa', 'feminino', '2009-04-19', turmaC);
  const s11 = student('Fábio Rocha', 'masculino', '2009-08-23', turmaC);
  student('Marta Pinto', 'feminino', '2009-06-06', turmaC);
  student('Hugo Teixeira', 'masculino', '2009-01-15', turmaC);
  const s14 = student('Nádia Correia', 'feminino', '2008-03-27', turmaD);
  student('Samuel Vieira', 'masculino', '2008-11-12', turmaD);
  student('Teresa Duarte', 'feminino', '2008-09-01', turmaD);

  // Encarregados e associações (contactos e emails fictícios)
  let phone = 0;
  const guardian = (nome, student_, parentesco) => {
    phone += 1;
    const g = add('guardians', {
      nome, contacto: `+244 900 000 ${String(phone).padStart(3, '0')}`,
      email: `encarregado${phone}@exemplo.test`, observacoes: 'Dados fictícios de demonstração.', createdBy: by,
    });
    add('studentGuardians', { alunoId: student_.id, encarregadoId: g.id, parentesco, createdBy: by });
    return g;
  };
  const g1 = guardian('Manuel Domingos', s1, 'Pai');
  guardian('Rosa Fernandes', s2, 'Mãe');
  const g3 = guardian('António Cardoso', s3, 'Pai');
  guardian('Helena Sousa', s4, 'Mãe');
  guardian('Francisco Mendes', s6, 'Tio');
  const g11 = guardian('Jorge Rocha', s11, 'Pai');

  // Ocorrências
  const occurrence = (titulo, descricao, data, gravidade, alunos, extra, createdBy) => add('occurrences', {
    titulo, descricao, data, gravidade, alunoIds: alunos.map((s) => s.id),
    testemunhas: extra.testemunhas || [], intervenientes: extra.intervenientes || [], createdBy,
  });
  const o1 = occurrence('Desentendimento físico no recreio',
    'Dois alunos envolveram-se numa discussão que evoluiu para agressão física durante o intervalo.',
    ago(21), 'grave', [s1, s3], { testemunhas: ['Prof. Armando (Matemática)'], intervenientes: ['Funcionária da cantina'] }, staffId);
  const o2 = occurrence('Uso de telemóvel durante a aula',
    'Aluna utilizou o telemóvel repetidamente na aula de Programação, após advertência.',
    ago(13), 'leve', [s4], { testemunhas: ['Prof.ª Luísa (Programação)'] }, staffId);
  const o3 = occurrence('Danos no laboratório de informática',
    'Três alunos danificaram equipamento do laboratório durante uma aula prática.',
    ago(8), 'media', [s6, s7, s14], { testemunhas: ['Prof. Ricardo (Redes)'] }, userIds.coordenador);
  const o4 = occurrence('Agressão verbal a professor',
    'Aluno dirigiu expressões ofensivas ao professor perante a turma.',
    ago(3), 'muito_grave', [s11], { testemunhas: ['Turma 11ª Contabilidade A'], intervenientes: ['Prof. Nuno (Contabilidade)'] }, userIds.coordenador);

  // Medidas: cumpridas, vencida, próximas do prazo e dentro do prazo
  const measure = (ocorrencia, aluno, descricao, prazo, done, createdBy) => add('measures', {
    ocorrenciaId: ocorrencia.id, alunoId: aluno.id, descricao, prazo,
    estado: done ? 'Cumprida' : 'Por cumprir',
    dataCumprimento: done || null,
    dataAplicacao: ocorrencia.data,
    createdBy,
    ...(done ? { cumpridaPor: createdBy, observacoesCumprimento: '' } : {}),
  });
  measure(o1, s1, 'Suspensão de 2 dias lectivos', ago(17), ago(18), userIds.coordenador);
  measure(o1, s3, 'Trabalho de interesse comunitário na biblioteca', ago(5), null, userIds.coordenador);
  measure(o2, s4, 'Advertência verbal e comunicação ao encarregado', ago(12), ago(12), staffId);
  measure(o3, s6, 'Contribuição para a reparação do material danificado', ahead(2), null, userIds.coordenador);
  measure(o3, s7, 'Trabalho de interesse comunitário no laboratório', ahead(9), null, staffId);
  measure(o3, s14, 'Participação em palestra sobre conservação de equipamentos', ahead(14), null, staffId);
  measure(o4, s11, 'Suspensão de 3 dias lectivos e reunião com o encarregado', ahead(1), null, userIds.coordenador);

  // Contactos e reuniões
  add('contacts', { alunoId: s1.id, encarregadoId: g1.id, data: ago(20), meioContacto: 'telefone', resumo: 'Informado da ocorrência e da medida aplicada.', createdBy: by });
  add('contacts', { alunoId: s3.id, encarregadoId: g3.id, data: ago(20), meioContacto: 'presencial', resumo: 'Encarregado compareceu à escola e tomou conhecimento da ocorrência.', createdBy: by });
  add('contacts', { alunoId: s11.id, encarregadoId: g11.id, data: ago(2), meioContacto: 'telefone', resumo: 'Convocado para reunião disciplinar.', createdBy: by });
  add('meetings', {
    alunoIds: [s1.id, s3.id], data: ago(19), objectivo: 'Reunião com encarregados sobre o desentendimento no recreio',
    participantes: ['Coordenador de Turno', 'Manuel Domingos', 'António Cardoso'],
    observacoes: 'Acordado acompanhamento semanal.', estado: 'Realizada', createdBy: by,
  });
  add('meetings', {
    alunoIds: [s11.id], data: `${ahead(2)}T10:00`, objectivo: 'Reunião disciplinar com o encarregado',
    participantes: ['Coordenador de Turno', 'Jorge Rocha'], observacoes: '', estado: 'Agendada', createdBy: by,
  });
}

module.exports = { seedDatabase, DEMO_ACCOUNTS };
