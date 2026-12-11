/* ==========================================================================
   Configuração do Supabase — Banco de Questões UFSM
   Atenção: utilize APENAS a chave pública (publishable / anon) no navegador.
   Nunca coloque chave secreta nem service_role neste arquivo.
   ========================================================================== */

window.CONFIG_SUPABASE = {
  // Endereço (URL) do projeto no Supabase
  urlProjeto: "https://dxhrkctmgtsvkbjzsvyl.supabase.co",

  // Chave pública segura para uso no cliente (protegida por RLS no banco)
  chavePublica: "sb_publishable_w2CuGON3CZZ5iLSr3va96w_-2pfhFxz",

  // Nome da tabela de progresso dos alunos
  tabelaProgresso: "progresso",

  // Quantidade de alunos exibidos no ranking
  limiteRanking: 20,

  // Quantidade de questões respondidas em sequência que define um bloco de estudo
  tamanhoBlocoQuestoes: 10
};
