-- ============================================================================
-- Migração segura da tabela "progresso" — Banco de Questões UFSM
-- Adiciona a coluna JSONB "dados" para sincronizar todo o progresso do aluno,
-- sem apagar a tabela nem perder os dados já salvos.
-- Cole no SQL Editor do Supabase e clique em "Run".
-- ============================================================================

-- 1. Adicionar coluna "dados" (jsonb) para o pacote completo de progresso
alter table public.progresso
  add column if not exists dados jsonb not null default '{}'::jsonb;

-- 2. Garantir que o RLS continue ativado (sem remover políticas existentes)
alter table public.progresso enable row level security;

-- 3. Recarregar o cache da API do Supabase para reconhecer a nova coluna imediatamente
notify pgrst, 'reload schema';
