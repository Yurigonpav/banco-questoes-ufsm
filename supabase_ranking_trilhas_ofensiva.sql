-- ============================================================================
-- Migração segura: Rankings de Trilhas e Ofensiva — Banco de Questões UFSM
-- Adiciona as colunas usadas pelas novas abas "Trilhas" e "Ofensiva" do ranking,
-- sem apagar a tabela nem perder os dados já salvos.
-- Cole no SQL Editor do Supabase e clique em "Run" (pode ser executado mais de uma vez).
-- ============================================================================

-- 1. Novas colunas numéricas do ranking
alter table public.progresso
  add column if not exists trilhas_concluidas integer not null default 0 check (trilhas_concluidas >= 0);

alter table public.progresso
  add column if not exists ofensiva_atual integer not null default 0 check (ofensiva_atual >= 0);

alter table public.progresso
  add column if not exists ofensiva_recorde integer not null default 0 check (ofensiva_recorde >= 0);

-- Último dia (data local do aluno) em que a ofensiva foi registrada.
-- Usado para não exibir ofensivas já quebradas no ranking.
alter table public.progresso
  add column if not exists ofensiva_ultimo_dia date;

-- Escudos de constância disponíveis (protegem 1 dia de pausa)
alter table public.progresso
  add column if not exists ofensiva_escudos integer not null default 0 check (ofensiva_escudos >= 0);

-- 2. Índices para acelerar as novas abas
create index if not exists idx_progresso_ranking_acertos
  on public.progresso (acertos desc, xp_total desc)
  where aparece_no_ranking = true;

create index if not exists idx_progresso_ranking_trilhas
  on public.progresso (trilhas_concluidas desc, xp_total desc)
  where aparece_no_ranking = true;

create index if not exists idx_progresso_ranking_ofensiva
  on public.progresso (ofensiva_atual desc, ofensiva_recorde desc)
  where aparece_no_ranking = true;

-- 3. Garantir que o RLS continue ativado (políticas existentes são mantidas)
alter table public.progresso enable row level security;

-- 4. Recarregar o cache da API do Supabase para reconhecer as novas colunas
notify pgrst, 'reload schema';
