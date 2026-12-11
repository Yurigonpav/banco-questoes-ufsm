-- ============================================================================
-- Tabela "progresso" e políticas de segurança (RLS) — Banco de Questões UFSM
-- Cole este SQL inteiro no SQL Editor do Supabase e clique em "Run".
-- ============================================================================

-- 1. Criar a tabela de progresso (uma linha por aluno)
create table if not exists public.progresso (
  id uuid primary key references auth.users (id) on delete cascade,
  apelido text not null default '',
  aparece_no_ranking boolean not null default false,
  xp_total integer not null default 0 check (xp_total >= 0),
  nivel integer not null default 1 check (nivel >= 1),
  questoes_respondidas integer not null default 0 check (questoes_respondidas >= 0),
  acertos integer not null default 0 check (acertos >= 0),
  simulados_finalizados integer not null default 0 check (simulados_finalizados >= 0),
  atualizado_em timestamptz not null default now()
);

-- 2. Índices para acelerar as 4 abas do ranking
create index if not exists idx_progresso_ranking_nivel
  on public.progresso (nivel desc, xp_total desc)
  where aparece_no_ranking = true;

create index if not exists idx_progresso_ranking_questoes
  on public.progresso (questoes_respondidas desc, acertos desc)
  where aparece_no_ranking = true;

create index if not exists idx_progresso_ranking_xp
  on public.progresso (xp_total desc, nivel desc)
  where aparece_no_ranking = true;

create index if not exists idx_progresso_ranking_simulados
  on public.progresso (simulados_finalizados desc, xp_total desc)
  where aparece_no_ranking = true;

-- 3. Ativar Row Level Security (RLS)
alter table public.progresso enable row level security;

-- Remover políticas antigas se estiver reexecutando o script
drop policy if exists "Aluno le proprio progresso" on public.progresso;
drop policy if exists "Ranking le alunos autorizados" on public.progresso;
drop policy if exists "Aluno insere proprio progresso" on public.progresso;
drop policy if exists "Aluno atualiza proprio progresso" on public.progresso;

-- 4. Políticas de leitura (SELECT)
-- Cada aluno pode ler a própria linha (mesmo se não aparecer no ranking)
create policy "Aluno le proprio progresso"
  on public.progresso
  for select
  using (auth.uid() = id);

-- O ranking só pode ler linhas de quem marcou aparece_no_ranking = true
create policy "Ranking le alunos autorizados"
  on public.progresso
  for select
  using (aparece_no_ranking = true);

-- 5. Políticas de escrita (INSERT / UPDATE)
-- Cada aluno só pode criar a própria linha
create policy "Aluno insere proprio progresso"
  on public.progresso
  for insert
  with check (auth.uid() = id);

-- Cada aluno só pode atualizar a própria linha
create policy "Aluno atualiza proprio progresso"
  on public.progresso
  for update
  using (auth.uid() = id)
  with check (auth.uid() = id);
