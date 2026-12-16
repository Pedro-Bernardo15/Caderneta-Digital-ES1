-- =====================================================================
-- Caderneta Digital — limpeza do lote duplicado de dados de demonstração
--
-- Porque é necessário:
--   Na primeira publicação, dois arranques do backend na Vercel correram
--   ao mesmo tempo, viram a base de dados vazia e semearam os dados de
--   demonstração duas vezes (e criaram duas contas "coordenador").
--   Resultado: turmas, alunos, ocorrências, medidas, encarregados,
--   reuniões e contactos aparecem todos a dobrar na aplicação.
--
-- Esta limpeza mantém UM lote completo e remove o outro:
--   MANTÉM  2e40b5d3-24c7-4e38-ab90-c5155f067e33  (coordenador activo)
--   REMOVE  37fc1a48-08f7-4fd7-91be-51c28a796433  (conta duplicada,
--                                                  já renomeada para
--                                                  coordenador.duplicado)
--
-- Como usar: Supabase > SQL Editor > New query > cole TUDO > Run.
-- A operação é uma transacção: ou corre toda, ou não altera nada.
-- Se os dois IDs não existirem, aborta com erro (não apaga nada).
--
-- Antes de executar, confirme os IDs com:
--   select id, data->>'username' as username, data->>'role' as role,
--          data->>'activo' as activo
--   from public.users order by seq;
-- =====================================================================

begin;

-- 1) Abortar se as contas esperadas não estiverem exactamente como previsto.
do $$
declare
  manter  text := '2e40b5d3-24c7-4e38-ab90-c5155f067e33';
  remover text := '37fc1a48-08f7-4fd7-91be-51c28a796433';
  n int;
begin
  select count(*) into n from public.users where id = manter;
  if n <> 1 then
    raise exception 'Conta a manter (%) não existe. Limpeza abortada.', manter;
  end if;

  select count(*) into n from public.users where id = remover;
  if n <> 1 then
    raise exception 'Conta a remover (%) não existe. Limpeza abortada.', remover;
  end if;
end $$;

-- 2) Remover os registos criados pelo lote duplicado.
delete from public.student_guardians where data->>'createdBy' = '37fc1a48-08f7-4fd7-91be-51c28a796433';
delete from public.contacts          where data->>'createdBy' = '37fc1a48-08f7-4fd7-91be-51c28a796433';
delete from public.meetings          where data->>'createdBy' = '37fc1a48-08f7-4fd7-91be-51c28a796433';
delete from public.measures          where data->>'createdBy' = '37fc1a48-08f7-4fd7-91be-51c28a796433';
delete from public.occurrences       where data->>'createdBy' = '37fc1a48-08f7-4fd7-91be-51c28a796433';
delete from public.students          where data->>'createdBy' = '37fc1a48-08f7-4fd7-91be-51c28a796433';
delete from public.guardians         where data->>'createdBy' = '37fc1a48-08f7-4fd7-91be-51c28a796433';
delete from public.turmas            where data->>'createdBy' = '37fc1a48-08f7-4fd7-91be-51c28a796433';
delete from public.classes           where data->>'createdBy' = '37fc1a48-08f7-4fd7-91be-51c28a796433';
delete from public.courses           where data->>'createdBy' = '37fc1a48-08f7-4fd7-91be-51c28a796433';
delete from public.shifts            where data->>'createdBy' = '37fc1a48-08f7-4fd7-91be-51c28a796433';
delete from public.notifications     where data->>'userId'    = '37fc1a48-08f7-4fd7-91be-51c28a796433';
delete from public.sessions          where data->>'userId'    = '37fc1a48-08f7-4fd7-91be-51c28a796433';

-- 3) Remover a conta duplicada.
delete from public.users where id = '37fc1a48-08f7-4fd7-91be-51c28a796433';

commit;

-- 4) Conferência: no fim devem existir 3 utilizadores (coordenador, direcao,
--    funcionario), 3 turnos, 2 cursos, 3 classes, 4 turmas, 16 alunos,
--    6 encarregados, 4 ocorrências, 7 medidas, 3 contactos e 2 reuniões.
select 'users'     as tabela, count(*) as total from public.users
union all select 'shifts',            count(*) from public.shifts
union all select 'courses',           count(*) from public.courses
union all select 'classes',           count(*) from public.classes
union all select 'turmas',            count(*) from public.turmas
union all select 'students',          count(*) from public.students
union all select 'guardians',         count(*) from public.guardians
union all select 'student_guardians', count(*) from public.student_guardians
union all select 'occurrences',       count(*) from public.occurrences
union all select 'measures',          count(*) from public.measures
union all select 'contacts',          count(*) from public.contacts
union all select 'meetings',          count(*) from public.meetings
union all select 'notifications',     count(*) from public.notifications
union all select 'sessions',          count(*) from public.sessions;
