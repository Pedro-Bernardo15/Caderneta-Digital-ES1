-- =====================================================================
-- Caderneta Digital — esquema da base de dados (Supabase / Postgres)
--
-- Como usar: Supabase > SQL Editor > New query > cole TUDO > Run.
-- É seguro executar mais de uma vez (não apaga dados).
--
-- Cada tabela tem: seq (ordem de inserção), id (identificador do registo)
-- e data (o registo completo em JSON). O backend é o único que lhes acede,
-- através da chave secreta do servidor; o RLS bloqueia o acesso público.
-- =====================================================================

-- 1) Tabelas ----------------------------------------------------------
do $$
declare
  t text;
begin
  foreach t in array array[
    'users', 'shifts', 'courses', 'classes', 'turmas', 'students',
    'occurrences', 'measures', 'guardians', 'student_guardians',
    'contacts', 'meetings', 'notifications', 'sessions'
  ] loop
    execute format(
      'create table if not exists public.%I (
         seq        bigint generated always as identity,
         id         text primary key,
         data       jsonb not null,
         updated_at timestamptz not null default now()
       )', t);
    -- RLS ligado e sem políticas: anon/authenticated não leem nem escrevem nada.
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on table public.%I from anon, authenticated', t);
    execute format('grant all on table public.%I to service_role', t);
  end loop;
end $$;

-- 2) Correspondência colecção do backend -> tabela ------------------------
create or replace function public.caderneta_tables()
returns jsonb
language sql
immutable
as $$
  select '{
    "users": "users", "shifts": "shifts", "courses": "courses",
    "classes": "classes", "turmas": "turmas", "students": "students",
    "occurrences": "occurrences", "measures": "measures",
    "guardians": "guardians", "studentGuardians": "student_guardians",
    "contacts": "contacts", "meetings": "meetings",
    "notifications": "notifications", "sessions": "sessions"
  }'::jsonb
$$;

-- 3) Ler tudo num único JSON ---------------------------------------------
create or replace function public.caderneta_load()
returns jsonb
language plpgsql
stable
set search_path = public
as $$
declare
  result jsonb := '{}'::jsonb;
  col    text;
  tbl    text;
  rows_  jsonb;
begin
  for col, tbl in
    select key, value #>> '{}' from jsonb_each(public.caderneta_tables())
  loop
    execute format(
      'select coalesce(jsonb_agg(data order by seq), ''[]''::jsonb) from public.%I', tbl
    ) into rows_;
    result := result || jsonb_build_object(col, rows_);
  end loop;
  return result;
end;
$$;

-- 4) Gravar alterações, tudo ou nada (uma única transacção) ---------------
-- changes = { "students": { "upserts": [ {"id": "...", "data": {...}} ], "deletes": ["id"] } }
create or replace function public.caderneta_apply(changes jsonb)
returns void
language plpgsql
set search_path = public
as $$
declare
  col text;
  tbl text;
  ups jsonb;
  dels jsonb;
begin
  if jsonb_typeof(changes) is distinct from 'object' then
    raise exception 'Argumento "changes" inválido';
  end if;

  for col in select jsonb_object_keys(changes) loop
    tbl := public.caderneta_tables() ->> col;
    if tbl is null then
      raise exception 'Colecção desconhecida: %', col;
    end if;

    ups  := coalesce(changes -> col -> 'upserts', '[]'::jsonb);
    dels := coalesce(changes -> col -> 'deletes', '[]'::jsonb);

    execute format(
      'insert into public.%I (id, data)
         select r ->> ''id'', r -> ''data'' from jsonb_array_elements($1) as r
       on conflict (id) do update set data = excluded.data, updated_at = now()', tbl
    ) using ups;

    execute format(
      'delete from public.%I where id in (select jsonb_array_elements_text($1))', tbl
    ) using dels;
  end loop;
end;
$$;

-- 5) Só o backend (service_role) pode chamar estas funções ----------------
revoke all on function public.caderneta_tables()        from public, anon, authenticated;
revoke all on function public.caderneta_load()          from public, anon, authenticated;
revoke all on function public.caderneta_apply(jsonb)    from public, anon, authenticated;
grant execute on function public.caderneta_tables()     to service_role;
grant execute on function public.caderneta_load()       to service_role;
grant execute on function public.caderneta_apply(jsonb) to service_role;

-- 6) Integridade: um username não pode existir duas vezes ------------------
-- O código compara usernames sem distinguir maiúsculas de minúsculas.
-- Sem este índice, dois arranques do backend em simultâneo numa base vazia
-- podiam criar a mesma conta duas vezes (foi o que aconteceu na publicação).
--
-- Nota: se já existirem usernames repetidos, este comando falha de propósito.
-- Corra primeiro supabase/limpar-duplicados.sql e depois este ficheiro.
create unique index if not exists users_username_unique
  on public.users (lower(data ->> 'username'));
