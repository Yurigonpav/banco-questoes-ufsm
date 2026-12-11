-- ============================================================================
-- Migração segura da tabela "progresso" — Banco de Questões UFSM
-- Adiciona a coluna JSONB "dados" para sincronizar todo o progresso do aluno,
-- sem apagar a tabela nem perder os dados já salvos.
-- Cole no SQL Editor do Supabase e clique em "Run".
-- ============================================================================

-- 1. Adicionar coluna "dados" (jsonb) e "melhor_nota_simulado" para o ranking
alter table public.progresso
  add column if not exists dados jsonb not null default '{}'::jsonb;

alter table public.progresso
  add column if not exists melhor_nota_simulado numeric(5,1) not null default 0;

create index if not exists idx_progresso_ranking_melhor_simulado
  on public.progresso (melhor_nota_simulado desc, xp_total desc)
  where aparece_no_ranking = true;

-- 2. Garantir que o RLS continue ativado (sem remover políticas existentes)
alter table public.progresso enable row level security;

-- 3. Recarregar o cache da API do Supabase para reconhecer as novas colunas imediatamente
notify pgrst, 'reload schema';
