/* ==========================================================================
   Conta Única, Sincronização Completa e Ranking (Supabase) — Banco UFSM
   - Supabase é a fonte principal de verdade quando o aluno está logado.
   - localStorage atua apenas como cache local.
   - Não altera cálculos de XP, ofensiva ou missões do gamificacao.js.
   ========================================================================== */

(() => {
  "use strict";

  const CHAVE_XP_LOCAL = "banco_ufsm_xp_v1";
  const CHAVE_PROGRESSO_LOCAL = "banco_ufsm_progresso_v1";
  const CHAVE_SIMULADOS_LOCAL = "banco_ufsm_simulados_v1";
  const CHAVE_CICLOS_LOCAL = "banco_ufsm_ciclos_v1";

  const config = window.CONFIG_SUPABASE || {};
  const URL_PROJETO = config.urlProjeto || "";
  const CHAVE_PUBLICA = config.chavePublica || "";
  const TABELA_PROGRESSO = config.tabelaProgresso || "progresso";
  const LIMITE_RANKING = Number(config.limiteRanking) || 20;
  const TAMANHO_BLOCO = Number(config.tamanhoBlocoQuestoes) || 10;
  const ATRASO_DEBOUNCE_MS = 1800;

  const ABAS_RANKING = {
    nivel: {
      id: "nivel",
      rotulo: "Nível",
      coluna: "xp_total",
      desempate: "nivel",
      filtroPositivo: null,
      vazio: "Ainda não há estudantes participando do ranking.",
      formatar: (linha) => `Nível ${linha.nivel}`,
      detalhe: (linha) => `${formatarNumero(linha.xp_total)} XP`
    },
    questoes: {
      id: "questoes",
      rotulo: "Questões",
      coluna: "acertos",
      desempate: "xp_total",
      filtroPositivo: null,
      vazio: "Ainda não há estudantes participando do ranking.",
      formatar: (linha) => `${formatarNumero(linha.acertos)} acertos`,
      detalhe: (linha) => {
        const resp = Number(linha.questoes_respondidas) || 0;
        return resp > 0 ? `${formatarNumero(resp)} respondidas` : "";
      }
    },
    trilhas: {
      id: "trilhas",
      rotulo: "Trilhas",
      coluna: "trilhas_concluidas",
      desempate: "xp_total",
      filtroPositivo: null,
      exigeColunasNovas: true,
      vazio: "Ainda não há estudantes participando do ranking.",
      formatar: (linha) => {
        const n = Number(linha.trilhas_concluidas) || 0;
        return n === 1 ? "1 trilha" : `${formatarNumero(n)} trilhas`;
      },
      detalhe: (linha) => ((Number(linha.trilhas_concluidas) || 0) > 0 ? "concluídas" : "")
    },
    ofensiva: {
      id: "ofensiva",
      rotulo: "Ofensiva",
      coluna: "ofensiva_atual",
      desempate: "ofensiva_recorde",
      filtroPositivo: null,
      exigeColunasNovas: true,
      // Só entram ofensivas ainda vivas (estudou ontem/hoje, ou anteontem com escudo)
      aplicarFiltro: (consulta) => {
        const ontem = dataLocalISO(-1);
        const anteontem = dataLocalISO(-2);
        return consulta
          .gt("ofensiva_atual", 0)
          .or(`ofensiva_ultimo_dia.gte.${ontem},and(ofensiva_ultimo_dia.eq.${anteontem},ofensiva_escudos.gt.0)`);
      },
      participa: (perfil) => ofensivaViva(perfil) > 0,
      valorAluno: (perfil) => ofensivaViva(perfil),
      vazio: "Nenhum estudante com ofensiva ativa no momento. Estude hoje para aparecer aqui!",
      formatar: (linha) => {
        const n = ofensivaViva(linha);
        return n === 1 ? "1 dia" : `${formatarNumero(n)} dias`;
      },
      detalhe: (linha) => {
        const rec = Math.max(Number(linha.ofensiva_recorde) || 0, ofensivaViva(linha));
        return rec > 0 ? `Recorde: ${formatarNumero(rec)}d` : "";
      }
    },
    simulados: {
      id: "simulados",
      rotulo: "Simulados",
      coluna: "melhor_nota_simulado",
      desempate: "simulados_finalizados",
      filtroPositivo: null,
      descricao: "Considera apenas ciclos completos do vestibular (P1 + P2 + P3, ou P1 + P2 em 2023). Provas individuais avulsas não entram neste ranking.",
      vazio: "Ainda não há estudantes participando do ranking.",
      formatar: (linha) => {
        const qtd = Number(linha.simulados_finalizados) || 0;
        if (qtd <= 0) return "0%";
        const nota = Number(linha.melhor_nota_simulado) || 0;
        return `${nota.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%`;
      },
      detalhe: (linha) => {
        const qtd = Number(linha.simulados_finalizados) || 0;
        if (qtd <= 0) return "0 ciclos completos";
        return qtd === 1 ? "1 ciclo completo · Melhor nota" : `${qtd} ciclos completos · Melhor nota`;
      }
    }
  };

  const COLUNAS_BASE = [
    "xp_total",
    "nivel",
    "questoes_respondidas",
    "acertos",
    "simulados_finalizados",
    "melhor_nota_simulado"
  ];
  const COLUNAS_NOVAS = [
    "trilhas_concluidas",
    "ofensiva_atual",
    "ofensiva_recorde",
    "ofensiva_ultimo_dia",
    "ofensiva_escudos"
  ];
  // Fica false se a migração SQL das novas colunas ainda não foi executada no Supabase
  let colunasNovasDisponiveis = true;

  let clienteSupabase = null;
  let usuarioAtual = null;
  let perfilRemoto = null;
  let abaRankingAtiva = "nivel";
  let rankingAberto = false;
  let nivelAnterior = 1;
  let conquistasAnteriores = 0;
  let questoesNoBlocoAtual = 0;
  let sincronizandoAgora = false;
  let timerDebounce = null;
  let motivoPendente = "";
  let avisoPendente = false;
  let reenviarAposSincronizar = false;
  let contadorPedidosRanking = 0;
  let ultimaAssinaturaAutoSync = "";
  let ultimoUsuarioSincronizado = null;

  const $ = (id) => document.getElementById(id);

  /* ---------- Utilitários ---------- */
  function formatarNumero(valor) {
    return (Number(valor) || 0).toLocaleString("pt-BR");
  }

  function dataLocalISO(offsetDias = 0) {
    if (window.UFSMCore && typeof window.UFSMCore.dataLocalISO === "function") {
      return window.UFSMCore.dataLocalISO(offsetDias);
    }
    const d = new Date();
    d.setDate(d.getDate() + offsetDias);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  /** Ofensiva ainda válida hoje, a partir de uma linha da tabela. */
  function ofensivaViva(linha) {
    if (!linha) return 0;
    const streak = {
      atual: linha.ofensiva_atual,
      maior: linha.ofensiva_recorde,
      ultimoDia: linha.ofensiva_ultimo_dia ? String(linha.ofensiva_ultimo_dia).slice(0, 10) : "",
      escudos: linha.ofensiva_escudos
    };
    if (window.UFSMCore && typeof window.UFSMCore.calcularOfensivaEfetiva === "function") {
      return window.UFSMCore.calcularOfensivaEfetiva(streak).atual;
    }
    return Number(linha.ofensiva_atual) || 0;
  }

  function colunasSelecionaveis() {
    return colunasNovasDisponiveis ? [...COLUNAS_BASE, ...COLUNAS_NOVAS] : [...COLUNAS_BASE];
  }

  function erroDeColunaAusente(error) {
    if (!error) return false;
    const msg = `${error.code || ""} ${error.message || ""} ${error.details || ""}`.toLowerCase();
    return (
      msg.includes("pgrst204") ||
      msg.includes("42703") ||
      COLUNAS_NOVAS.some((c) => msg.includes(c))
    );
  }

  function escaparHTML(texto) {
    return String(texto == null ? "" : texto)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function lerJSON(chave, padrao) {
    try {
      const bruto = localStorage.getItem(chave);
      return bruto ? JSON.parse(bruto) : padrao;
    } catch (e) {
      return padrao;
    }
  }

  function mostrarAviso(tipo, mensagem) {
    const pilha = $("toast-stack");
    if (!pilha) return;
    const item = document.createElement("div");
    item.className = `toast ${tipo}`;
    item.textContent = mensagem;
    pilha.appendChild(item);
    setTimeout(() => {
      item.classList.add("saindo");
      setTimeout(() => item.remove(), 300);
    }, 3800);
  }

  function calcularNivelPorXP(xpTotal) {
    let nivel = 1;
    let resto = Math.max(0, Number(xpTotal) || 0);
    while (resto >= 60 * nivel) {
      resto -= 60 * nivel;
      nivel++;
    }
    return nivel;
  }

  /* ---------- Coleta e Mesclagem do Progresso Completo ---------- */
  function coletarDadosLocaisCompletos() {
    if (window.UFSM && typeof window.UFSM.exportarDadosCompletos === "function") {
      return window.UFSM.exportarDadosCompletos();
    }
    return {
      versao: 2,
      perfil: lerJSON("banco_ufsm_perfil_v1", { nome: "Estudante", foto: null, metas: {} }),
      progresso: lerJSON(CHAVE_PROGRESSO_LOCAL, {}),
      cadernoErros: lerJSON("banco_ufsm_caderno_erros_v1", {}),
      historicoDiario: lerJSON("banco_ufsm_historico_diario_v1", {}),
      simulados: lerJSON(CHAVE_SIMULADOS_LOCAL, []),
      ciclos: lerJSON(CHAVE_CICLOS_LOCAL, []),
      objetivoUnificado: window.UFSMCore ? window.UFSMCore.loadUnifiedState() : null,
      medtrack: lerJSON("medtrack_ufsm_2027_v1", null),
      gamificacao:
        window.UFSMGamificacao && typeof window.UFSMGamificacao.exportarEstadoGamificacao === "function"
          ? window.UFSMGamificacao.exportarEstadoGamificacao()
          : null
    };
  }

  function pontuacaoMedtrack(mt) {
    if (!mt || typeof mt !== "object") return 0;
    const hist = Array.isArray(mt.historico) ? mt.historico.length : 0;
    const unid = mt.progressoUnidades ? Object.keys(mt.progressoUnidades).length : 0;
    const red = Array.isArray(mt.redacoes) ? mt.redacoes.length : 0;
    const rev = mt.revisoes ? Object.keys(mt.revisoes).length : 0;
    return hist * 10 + unid * 5 + red * 5 + rev;
  }

  function mesclarMedtrack(mLocal, mRemoto) {
    const scoreL = pontuacaoMedtrack(mLocal);
    const scoreR = pontuacaoMedtrack(mRemoto);
    if (scoreL === 0 && scoreR === 0) return mRemoto || mLocal || null;
    if (scoreL > scoreR) return mLocal;
    if (scoreR > scoreL) return mRemoto;
    const dataL = String((mLocal && mLocal.updatedAt) || "");
    const dataR = String((mRemoto && mRemoto.updatedAt) || "");
    return dataL > dataR ? mLocal : mRemoto;
  }

  function temProgressoSignificativo(dados) {
    if (!dados || typeof dados !== "object") return false;
    const xp = dados.gamificacao && dados.gamificacao.xp ? Number(dados.gamificacao.xp.total) || 0 : 0;
    const qtdQuestoes = dados.progresso ? Object.keys(dados.progresso).length : 0;
    const qtdSimulados = Array.isArray(dados.simulados) ? dados.simulados.length : 0;
    const qtdConquistas =
      dados.gamificacao && Array.isArray(dados.gamificacao.conquistadas)
        ? dados.gamificacao.conquistadas.length
        : 0;
    const temMedtrack = pontuacaoMedtrack(dados.medtrack) > 0;
    return xp > 0 || qtdQuestoes > 0 || qtdSimulados > 0 || qtdConquistas > 0 || temMedtrack;
  }

  function calcularResumoNumerico(dados) {
    const xpTotal = Math.max(
      0,
      Math.floor(Number(dados && dados.gamificacao && dados.gamificacao.xp ? dados.gamificacao.xp.total : 0) || 0)
    );
    const nivel = calcularNivelPorXP(xpTotal);

    // Acertos gerais (banco + trilhas), trilhas concluídas e ofensiva: mesma fonte do Perfil
    let metricas = null;
    if (window.UFSMCore && typeof window.UFSMCore.calcularMetricasRanking === "function") {
      try {
        metricas = window.UFSMCore.calcularMetricasRanking(dados);
      } catch (e) {
        console.warn("Falha ao calcular métricas do ranking:", e);
      }
    }
    if (!metricas) {
      let resp = 0;
      let ac = 0;
      Object.values((dados && dados.progresso) || {}).forEach((item) => {
        if (item && typeof item === "object") {
          resp++;
          if (item.correta || item.acertou) ac++;
        }
      });
      metricas = {
        questoes_respondidas: resp,
        acertos: ac,
        trilhas_concluidas: 0,
        ofensiva_atual: 0,
        ofensiva_recorde: 0,
        ofensiva_ultimo_dia: null,
        ofensiva_escudos: 0
      };
    }

    // Ranking de simulados usa somente ciclos completos (ou integrados completos legados)
    const listaSimulados = Array.isArray(dados && dados.simulados) ? dados.simulados : [];
    const listaCiclos = Array.isArray(dados && dados.ciclos) ? dados.ciclos : [];
    const ehCompleto = (item) =>
      window.UFSMCore && typeof window.UFSMCore.ehSimuladoCompleto === "function"
        ? window.UFSMCore.ehSimuladoCompleto(item)
        : Boolean(item && (item.ehCiclo ? item.status === "concluido" : item.integrado));
    const completos = [
      ...listaCiclos.filter((c) => c && c.status === "concluido"),
      ...listaSimulados.filter((s) => ehCompleto(s)),
    ];
    const simuladosFinalizados = completos.length;
    let melhorNotaSimulado = 0;
    completos.forEach((sim) => {
      if (!sim || typeof sim !== "object") return;
      const temAprov = sim.aproveitamento !== null && sim.aproveitamento !== undefined && sim.aproveitamento !== "";
      let nota = temAprov ? Number(sim.aproveitamento) : NaN;
      if (Number.isNaN(nota) && Number(sim.totalValidas) > 0) {
        nota = ((Number(sim.acertos) || 0) / Number(sim.totalValidas)) * 100;
      }
      if (!Number.isNaN(nota) && nota > melhorNotaSimulado) {
        melhorNotaSimulado = Math.round(nota * 10) / 10;
      }
    });

    return {
      xp_total: xpTotal,
      nivel,
      questoes_respondidas: metricas.questoes_respondidas,
      acertos: metricas.acertos,
      simulados_finalizados: simuladosFinalizados,
      melhor_nota_simulado: melhorNotaSimulado,
      trilhas_concluidas: metricas.trilhas_concluidas,
      ofensiva_atual: metricas.ofensiva_atual,
      ofensiva_recorde: metricas.ofensiva_recorde,
      ofensiva_ultimo_dia: metricas.ofensiva_ultimo_dia,
      ofensiva_escudos: metricas.ofensiva_escudos
    };
  }

  /** Monta a linha enviada ao Supabase (sem colunas novas se a migração não foi executada). */
  function montarLinhaProgresso(resumo, extras) {
    const linha = { ...(extras || {}) };
    colunasSelecionaveis().forEach((col) => {
      linha[col] = resumo[col] === undefined ? null : resumo[col];
    });
    return linha;
  }

  function normalizarValorComparacao(col, valor) {
    if (col === "ofensiva_ultimo_dia") return valor ? String(valor).slice(0, 10) : "";
    return Number(valor) || 0;
  }

  /** true se algum número do ranking salvo na nuvem difere do progresso atual. */
  function resumoDifereDoRemoto(resumo, remoto) {
    if (!remoto) return true;
    return colunasSelecionaveis().some(
      (col) => normalizarValorComparacao(col, resumo[col]) !== normalizarValorComparacao(col, remoto[col])
    );
  }

  /** Upsert com recuo automático caso as colunas novas ainda não existam no banco. */
  async function upsertProgresso(resumo, extras) {
    let resposta = await clienteSupabase
      .from(TABELA_PROGRESSO)
      .upsert(montarLinhaProgresso(resumo, extras), { onConflict: "id" })
      .select()
      .single();

    if (resposta.error && colunasNovasDisponiveis && erroDeColunaAusente(resposta.error)) {
      console.warn(
        "Colunas de Trilhas/Ofensiva ausentes no Supabase. Execute supabase_ranking_trilhas_ofensiva.sql."
      );
      colunasNovasDisponiveis = false;
      resposta = await clienteSupabase
        .from(TABELA_PROGRESSO)
        .upsert(montarLinhaProgresso(resumo, extras), { onConflict: "id" })
        .select()
        .single();
    }
    return resposta;
  }

  function mesclarArraysUnicos(a, b) {
    const conjunto = new Set([...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])]);
    return Array.from(conjunto);
  }

  function mesclarSimulados(listaA, listaB) {
    const mapa = new Map();
    [...(Array.isArray(listaA) ? listaA : []), ...(Array.isArray(listaB) ? listaB : [])].forEach((sim, idx) => {
      if (!sim || typeof sim !== "object") return;
      const chave = sim.idCiclo || sim.idSimulado || sim.id || `${sim.ano || ""}_${sim.prova || ""}_${sim.data || idx}`;
      const existente = mapa.get(chave);
      if (!existente) {
        mapa.set(chave, sim);
      } else if (sim.ehCiclo && (Number(sim.provasConcluidas) || 0) > (Number(existente.provasConcluidas) || 0)) {
        mapa.set(chave, sim);
      }
    });
    return Array.from(mapa.values());
  }

  function mesclarHistoricoDiario(hA, hB) {
    const resultado = { ...(hA || {}) };
    Object.entries(hB || {}).forEach(([dia, val]) => {
      if (!resultado[dia]) {
        resultado[dia] = val;
      } else if (typeof val === "object" && typeof resultado[dia] === "object") {
        resultado[dia] = {
          respondidas: Math.max(Number(resultado[dia].respondidas) || 0, Number(val.respondidas) || 0),
          acertos: Math.max(Number(resultado[dia].acertos) || 0, Number(val.acertos) || 0),
          erros: Math.max(Number(resultado[dia].erros) || 0, Number(val.erros) || 0)
        };
      }
    });
    return resultado;
  }

  function mesclarGamificacao(gLocal, gRemoto) {
    const l = gLocal || {};
    const r = gRemoto || {};

    const xpL = l.xp || { total: 0, idsPontuadosHoje: {}, diaRef: "" };
    const xpR = r.xp || { total: 0, idsPontuadosHoje: {}, diaRef: "" };
    const xpMesclado = {
      ...(xpR.total >= xpL.total ? xpR : xpL),
      total: Math.max(Number(xpL.total) || 0, Number(xpR.total) || 0),
      idsPontuadosHoje: { ...(xpL.idsPontuadosHoje || {}), ...(xpR.idsPontuadosHoje || {}) }
    };

    const stL = l.streak || {};
    const stR = r.streak || {};
    const diaL = String(stL.ultimoDia || "");
    const diaR = String(stR.ultimoDia || "");
    const maisRecente = diaR >= diaL ? stR : stL;
    const streakMesclado = {
      ...maisRecente,
      atual: Math.max(Number(maisRecente.atual) || 0, diaR === diaL ? Math.max(Number(stL.atual) || 0, Number(stR.atual) || 0) : Number(maisRecente.atual) || 0),
      maior: Math.max(Number(stL.maior) || 0, Number(stR.maior) || 0),
      escudos: Math.max(Number(stL.escudos) || 0, Number(stR.escudos) || 0)
    };

    return {
      xp: xpMesclado,
      streak: streakMesclado,
      conquistadas: mesclarArraysUnicos(l.conquistadas, r.conquistadas),
      missoes: (r.missoes && r.missoes.dia >= ((l.missoes && l.missoes.dia) || "")) ? r.missoes : (l.missoes || r.missoes),
      semanais: (r.semanais && r.semanais.semanaRef >= ((l.semanais && l.semanais.semanaRef) || "")) ? r.semanais : (l.semanais || r.semanais),
      estadoDominio: { ...(l.estadoDominio || {}), ...(r.estadoDominio || {}) },
      marcosPremiados: mesclarArraysUnicos(l.marcosPremiados, r.marcosPremiados),
      etapasTematicosPremiadas: { ...(l.etapasTematicosPremiadas || {}), ...(r.etapasTematicosPremiadas || {}) }
    };
  }

  function mesclarDadosCompletos(local, remoto, apelidoBanco) {
    const nomeEscolhido =
      (apelidoBanco && apelidoBanco.trim()) ||
      (remoto.perfil && remoto.perfil.nome && remoto.perfil.nome !== "Estudante" ? remoto.perfil.nome : "") ||
      (local.perfil && local.perfil.nome && local.perfil.nome !== "Estudante" ? local.perfil.nome : "Estudante");

    return {
      versao: 2,
      exportadoEm: new Date().toISOString(),
      perfil: {
        nome: nomeEscolhido,
        foto: (remoto.perfil && remoto.perfil.foto) || (local.perfil && local.perfil.foto) || null,
        metas: { ...((local.perfil && local.perfil.metas) || {}), ...((remoto.perfil && remoto.perfil.metas) || {}) }
      },
      progresso: { ...(local.progresso || {}), ...(remoto.progresso || {}) },
      cadernoErros: { ...(local.cadernoErros || {}), ...(remoto.cadernoErros || {}) },
      historicoDiario: mesclarHistoricoDiario(local.historicoDiario, remoto.historicoDiario),
      simulados: mesclarSimulados(local.simulados, remoto.simulados),
      ciclos: mesclarSimulados(local.ciclos, remoto.ciclos),
      objetivoUnificado: remoto.objetivoUnificado || local.objetivoUnificado || null,
      medtrack: mesclarMedtrack(local.medtrack, remoto.medtrack),
      gamificacao: mesclarGamificacao(local.gamificacao, remoto.gamificacao)
    };
  }

  /* ---------- Comunicação com o Supabase ---------- */
  function iniciarClienteSupabase() {
    if (!URL_PROJETO || !CHAVE_PUBLICA) return null;
    if (!window.supabase || typeof window.supabase.createClient !== "function") {
      console.warn("Biblioteca do Supabase não foi carregada.");
      return null;
    }
    return window.supabase.createClient(URL_PROJETO, CHAVE_PUBLICA, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    });
  }

  async function carregarPerfilRemoto() {
    if (!clienteSupabase || !usuarioAtual) return null;

    const consultar = () =>
      clienteSupabase
        .from(TABELA_PROGRESSO)
        .select(["id", "apelido", "aparece_no_ranking", ...colunasSelecionaveis(), "dados", "atualizado_em"].join(", "))
        .eq("id", usuarioAtual.id)
        .maybeSingle();

    let { data, error } = await consultar();
    if (error && colunasNovasDisponiveis && erroDeColunaAusente(error)) {
      colunasNovasDisponiveis = false;
      ({ data, error } = await consultar());
    }

    if (error) {
      console.warn("Erro ao carregar progresso no Supabase:", error.message);
      return null;
    }

    perfilRemoto = data || null;
    return perfilRemoto;
  }

  async function enviarProgressoCompleto(motivo, silencioso = false) {
    if (!clienteSupabase || !usuarioAtual) return false;
    if (sincronizandoAgora) {
      // Já existe um envio em andamento: reenvia ao terminar para não perder progresso
      reenviarAposSincronizar = true;
      return false;
    }

    const dadosCompletos = coletarDadosLocaisCompletos();
    const apelidoAtual =
      (perfilRemoto && perfilRemoto.apelido) ||
      (dadosCompletos.perfil && dadosCompletos.perfil.nome && dadosCompletos.perfil.nome !== "Estudante"
        ? dadosCompletos.perfil.nome
        : "");

    if (!apelidoAtual) return false;

    sincronizandoAgora = true;
    let sucesso = false;
    try {
      const resumo = calcularResumoNumerico(dadosCompletos);
      const dadosLimpos = JSON.parse(JSON.stringify(dadosCompletos || {}));
      const { data, error } = await upsertProgresso(resumo, {
        id: usuarioAtual.id,
        apelido: apelidoAtual,
        aparece_no_ranking: Boolean(perfilRemoto && perfilRemoto.aparece_no_ranking),
        dados: dadosLimpos,
        atualizado_em: new Date().toISOString()
      });

      if (error) {
        console.warn("Não foi possível sincronizar progresso:", error.message);
        return false;
      }

      perfilRemoto = data;
      sucesso = true;
      atualizarContadoresBase();
      if (motivo && !silencioso) {
        mostrarAviso("ok", `Progresso salvo na nuvem (${motivo}).`);
      }
      return true;
    } finally {
      sincronizandoAgora = false;
      if (reenviarAposSincronizar) {
        reenviarAposSincronizar = false;
        agendarSincronizacao("", true);
      } else if (sucesso && rankingAberto) {
        carregarRanking();
      }
    }
  }

  function agendarSincronizacao(motivo, silencioso = false) {
    if (!usuarioAtual || !perfilRemoto || !perfilRemoto.apelido) return;
    motivoPendente = motivo || motivoPendente;
    if (!silencioso && motivo) avisoPendente = true;
    if (timerDebounce) clearTimeout(timerDebounce);
    timerDebounce = setTimeout(() => {
      const mot = motivoPendente;
      const mostrar = avisoPendente;
      motivoPendente = "";
      avisoPendente = false;
      timerDebounce = null;
      enviarProgressoCompleto(mot, !mostrar);
    }, ATRASO_DEBOUNCE_MS);
  }

  async function salvarConfiguracaoPerfil({ apelido, curso, cota, apareceNoRanking }) {
    if (!clienteSupabase || !usuarioAtual) return { erro: "Faça login para salvar seu perfil." };

    const apelidoLimpo = String(apelido || "").trim().slice(0, 40);
    if (apelidoLimpo.length < 2) {
      return { erro: "Digite um nome ou apelido com pelo menos 2 letras." };
    }

    // Atualiza nome no perfil local
    if (window.UFSM && typeof window.UFSM.definirNomePerfil === "function") {
      window.UFSM.definirNomePerfil(apelidoLimpo);
    }

    // Atualiza curso e cota no UFSMCore se preenchidos
    if (window.UFSMCore && typeof window.UFSMCore.loadUnifiedState === "function" && typeof window.UFSMCore.saveUnifiedState === "function") {
      const st = window.UFSMCore.loadUnifiedState();
      if (curso && curso.trim()) st.course = curso.trim();
      if (cota && cota.trim()) st.modality = cota.trim();
      window.UFSMCore.saveUnifiedState(st);
    }

    const dadosCompletos = coletarDadosLocaisCompletos();
    dadosCompletos.perfil = dadosCompletos.perfil || { nome: apelidoLimpo, foto: null, metas: {} };
    dadosCompletos.perfil.nome = apelidoLimpo;

    const resumo = calcularResumoNumerico(dadosCompletos);
    const dadosLimpos = JSON.parse(JSON.stringify(dadosCompletos || {}));
    const { data, error } = await upsertProgresso(resumo, {
      id: usuarioAtual.id,
      apelido: apelidoLimpo,
      aparece_no_ranking: Boolean(apareceNoRanking),
      dados: dadosLimpos,
      atualizado_em: new Date().toISOString()
    });

    if (error) {
      console.error("Erro ao salvar perfil no Supabase:", error);
      return { erro: `Não foi possível salvar agora (${error.message || "erro de conexão"}).` };
    }

    perfilRemoto = data;
    atualizarBotaoConta();
    document.dispatchEvent(new CustomEvent("ufsm:perfil"));
    if (rankingAberto) {
      carregarRanking();
    }
    return { ok: true, dados: data };
  }

  /* ---------- Sessão, Migração e Mesclagem ---------- */
  function atualizarContadoresBase() {
    const dados = coletarDadosLocaisCompletos();
    nivelAnterior = calcularResumoNumerico(dados).nivel;
    conquistasAnteriores =
      dados.gamificacao && Array.isArray(dados.gamificacao.conquistadas)
        ? dados.gamificacao.conquistadas.length
        : 0;
  }

  function atualizarAvisoVisitante() {
    const aviso = $("aviso-visitante-supabase");
    if (!aviso) return;
    aviso.classList.toggle("oculto", Boolean(usuarioAtual));
  }

  async function sincronizarAoEntrar() {
    if (!perfilRemoto || !window.UFSM || typeof window.UFSM.aplicarDadosCompletos !== "function") return;

    const local = coletarDadosLocaisCompletos();
    const remotoDados = perfilRemoto.dados && typeof perfilRemoto.dados === "object" ? perfilRemoto.dados : null;
    const localTem = temProgressoSignificativo(local);
    const remotoTem = temProgressoSignificativo(remotoDados);

    if (remotoTem && !localTem) {
      // Outro aparelho / cache vazio: restaura 100% do banco
      if (perfilRemoto.apelido && remotoDados.perfil) {
        remotoDados.perfil.nome = perfilRemoto.apelido;
      }
      window.UFSM.aplicarDadosCompletos(remotoDados);
      atualizarContadoresBase();
      // Se os contadores numéricos no banco estiverem desatualizados (ex: acertos=0 ou simulados_finalizados=0), atualiza agora
      const resumoAtual = calcularResumoNumerico(remotoDados);
      if (resumoDifereDoRemoto(resumoAtual, perfilRemoto)) {
        await enviarProgressoCompleto("", true);
      }
      mostrarAviso("ok", "Progresso restaurado da sua conta!");
      return;
    }

    if (!remotoTem && localTem) {
      // Migração única: banco ainda sem pacote completo, envia o local
      if (perfilRemoto.apelido) {
        window.UFSM.definirNomePerfil(perfilRemoto.apelido);
      }
      await enviarProgressoCompleto("migração inicial", true);
      mostrarAviso("ok", "Seu progresso local foi salvo na sua conta!");
      return;
    }

    if (remotoTem && localTem) {
      // Ambos têm dados: mescla sem perder nada
      const mesclado = mesclarDadosCompletos(local, remotoDados, perfilRemoto.apelido);
      window.UFSM.aplicarDadosCompletos(mesclado);
      atualizarContadoresBase();
      await enviarProgressoCompleto("progresso mesclado", true);
      mostrarAviso("ok", "Seu progresso local e da nuvem foram mesclados sem perder nada!");
      return;
    }

    // Nenhum tem progresso ainda, apenas aplica o nome salvo
    if (perfilRemoto.apelido) {
      window.UFSM.definirNomePerfil(perfilRemoto.apelido);
    }
  }

  async function tratarSessaoAtual(sessao) {
    usuarioAtual = sessao && sessao.user ? sessao.user : null;
    atualizarAvisoVisitante();

    if (!usuarioAtual) {
      perfilRemoto = null;
      ultimoUsuarioSincronizado = null;
      atualizarBotaoConta();
      if (rankingAberto) carregarRanking();
      return;
    }

    await carregarPerfilRemoto();
    atualizarBotaoConta();

    if (!perfilRemoto || !perfilRemoto.apelido) {
      abrirModalPrimeiraEntrada(true);
    } else if (ultimoUsuarioSincronizado !== usuarioAtual.id) {
      ultimoUsuarioSincronizado = usuarioAtual.id;
      await sincronizarAoEntrar();
    }

    if (rankingAberto) {
      carregarRanking();
    }
  }

  function atualizarBotaoConta() {
    const btnTopo = $("btn-conta-supabase");
    const rotuloTopo = $("rotulo-conta-supabase");
    const btnMobile = $("btn-menu-conta-supabase");

    if (usuarioAtual) {
      const nomeExibicao = (perfilRemoto && perfilRemoto.apelido)
        ? perfilRemoto.apelido
        : (usuarioAtual.email ? usuarioAtual.email.split("@")[0] : "Minha conta");

      if (rotuloTopo) rotuloTopo.textContent = nomeExibicao;
      if (btnTopo) {
        btnTopo.classList.add("logado");
        btnTopo.title = `Conectado como ${usuarioAtual.email || nomeExibicao}`;
      }
      if (btnMobile) btnMobile.textContent = `Conta: ${nomeExibicao}`;
    } else {
      if (rotuloTopo) rotuloTopo.textContent = "Entrar";
      if (btnTopo) {
        btnTopo.classList.remove("logado");
        btnTopo.title = "Entrar para salvar progresso e participar do ranking";
      }
      if (btnMobile) btnMobile.textContent = "Entrar / Criar conta";
    }
  }

  /* ---------- Modais (Login e Primeira Entrada / Conta) ---------- */
  function abrirModalLogin() {
    const modal = $("modal-login-supabase");
    if (!modal) return;
    const msg = $("login-mensagem-status");
    const formEmail = $("form-login-email");

    if (msg) {
      msg.textContent = "";
      msg.className = "supa-status oculto";
    }
    if (formEmail) formEmail.reset();

    modal.classList.remove("oculto");
  }

  function fecharModalLogin() {
    const modal = $("modal-login-supabase");
    if (modal) modal.classList.add("oculto");
  }

  function abrirModalPrimeiraEntrada(ehPrimeiraVez) {
    const modal = $("modal-perfil-supabase");
    if (!modal) return;

    const titulo = $("perfil-supa-titulo");
    const subtitulo = $("perfil-supa-subtitulo");
    const campoApelido = $("input-apelido-supabase");
    const campoCurso = $("input-curso-supabase");
    const selectCota = $("select-cota-supabase");
    const checkRanking = $("check-aparece-ranking");
    const btnSair = $("btn-sair-conta-supabase");
    const emailTexto = $("perfil-supa-email");
    const msg = $("perfil-supa-status");

    const dadosLocais = coletarDadosLocaisCompletos();
    const nomeLocal = dadosLocais.perfil && dadosLocais.perfil.nome && dadosLocais.perfil.nome !== "Estudante"
      ? dadosLocais.perfil.nome
      : "";
    const objAtual = window.UFSMCore ? window.UFSMCore.loadUnifiedState() : null;

    if (titulo) {
      titulo.textContent = ehPrimeiraVez ? "Bem-vindo(a)! Configure seu perfil" : "Sua conta e ranking";
    }
    if (subtitulo) {
      subtitulo.textContent = ehPrimeiraVez
        ? "Defina seu nome, curso e se deseja aparecer no ranking (opcional)."
        : "Altere seus dados ou escolha se deseja aparecer no ranking.";
    }
    if (emailTexto) {
      emailTexto.textContent = usuarioAtual && usuarioAtual.email ? usuarioAtual.email : "";
    }
    if (campoApelido) {
      campoApelido.value = (perfilRemoto && perfilRemoto.apelido) ? perfilRemoto.apelido : nomeLocal;
    }
    if (campoCurso) {
      campoCurso.value = (objAtual && objAtual.course) ? objAtual.course : "";
    }
    if (selectCota && objAtual && objAtual.modality) {
      selectCota.value = objAtual.modality;
    }
    if (checkRanking) {
      checkRanking.checked = ehPrimeiraVez
        ? false
        : Boolean(perfilRemoto && perfilRemoto.aparece_no_ranking);
    }
    if (btnSair) {
      btnSair.classList.toggle("oculto", Boolean(ehPrimeiraVez));
    }
    if (msg) {
      msg.textContent = "";
      msg.className = "supa-status oculto";
    }

    modal.classList.remove("oculto");
    if (campoApelido) setTimeout(() => campoApelido.focus(), 50);
  }

  function fecharModalPerfil() {
    const modal = $("modal-perfil-supabase");
    if (modal) modal.classList.add("oculto");
  }

  function exibirStatus(elemento, tipo, texto) {
    if (!elemento) return;
    elemento.textContent = texto;
    elemento.className = `supa-status ${tipo}`;
  }

  /* ---------- Navegação da aba Ranking ---------- */
  function abrirTelaRanking() {
    const secaoRanking = $("secao-ranking");
    if (!secaoRanking) return;

    [
      "secao-estudo",
      "secao-simulados",
      "secao-caderno",
      "secao-perfil",
      "painel-resultado-simulado",
      "barra-simulado"
    ].forEach((id) => {
      const el = $(id);
      if (el) el.classList.add("oculto");
    });

    document.querySelectorAll(".navbar-abas .aba-principal").forEach((aba) => {
      const ehRanking = aba.id === "aba-ranking";
      aba.classList.toggle("ativa", ehRanking);
      aba.setAttribute("aria-selected", String(ehRanking));
    });

    secaoRanking.classList.remove("oculto");
    rankingAberto = true;
    carregarRanking();
  }

  function fecharTelaRanking() {
    const secaoRanking = $("secao-ranking");
    const abaRanking = $("aba-ranking");
    if (secaoRanking) secaoRanking.classList.add("oculto");
    if (abaRanking) {
      abaRanking.classList.remove("ativa");
      abaRanking.setAttribute("aria-selected", "false");
    }
    rankingAberto = false;
  }

  /* ---------- Consulta e Renderização do Ranking ---------- */
  async function buscarPosicaoAluno(abaInfo) {
    if (!clienteSupabase || !usuarioAtual || !perfilRemoto || !perfilRemoto.aparece_no_ranking) {
      return null;
    }

    if (abaInfo.filtroPositivo && (Number(perfilRemoto[abaInfo.filtroPositivo]) || 0) <= 0) {
      return null;
    }
    if (typeof abaInfo.participa === "function" && !abaInfo.participa(perfilRemoto)) {
      return null;
    }

    const valorAluno = typeof abaInfo.valorAluno === "function"
      ? abaInfo.valorAluno(perfilRemoto)
      : Number(perfilRemoto[abaInfo.coluna]) || 0;
    let consulta = clienteSupabase
      .from(TABELA_PROGRESSO)
      .select("id", { count: "exact", head: true })
      .eq("aparece_no_ranking", true)
      .gt(abaInfo.coluna, valorAluno);

    if (abaInfo.filtroPositivo) {
      consulta = consulta.gt(abaInfo.filtroPositivo, 0);
    }
    if (typeof abaInfo.aplicarFiltro === "function") {
      consulta = abaInfo.aplicarFiltro(consulta);
    }

    const { count, error } = await consulta;

    if (error || typeof count !== "number") return null;
    return count + 1;
  }

  function renderizarBannerUsuario(listaTop, posicaoExata, abaInfo) {
    const caixa = $("ranking-status-usuario");
    if (!caixa) return;

    if (!usuarioAtual) {
      caixa.innerHTML = `
        <div class="ranking-convite-login">
          <div>
            <strong>Entre para salvar seu progresso e participar do ranking</strong>
            <p class="texto-suave texto-pequeno">
              Faça login com Google ou e-mail para sincronizar tudo entre computador e celular e aparecer no ranking quando quiser.
            </p>
          </div>
          <button type="button" class="botao-primario" id="btn-ranking-entrar">Entrar</button>
        </div>
      `;
      const btnEntrar = $("btn-ranking-entrar");
      if (btnEntrar) btnEntrar.addEventListener("click", abrirModalLogin);
      return;
    }

    if (!perfilRemoto || !perfilRemoto.apelido) {
      caixa.innerHTML = `
        <div class="ranking-convite-login">
          <div>
            <strong>Complete seu perfil para aparecer no ranking</strong>
            <p class="texto-suave texto-pequeno">Escolha um nome ou apelido e decida se quer exibir sua posição.</p>
          </div>
          <button type="button" class="botao-primario" id="btn-ranking-configurar">Configurar perfil</button>
        </div>
      `;
      const btnCfg = $("btn-ranking-configurar");
      if (btnCfg) btnCfg.addEventListener("click", () => abrirModalPrimeiraEntrada(true));
      return;
    }

    if (!perfilRemoto.aparece_no_ranking) {
      caixa.innerHTML = `
        <div class="ranking-convite-login">
          <div>
            <strong>Olá, ${escaparHTML(perfilRemoto.apelido)}! Você está no modo privado.</strong>
            <p class="texto-suave texto-pequeno">
              Seu progresso está salvo na nuvem, mas você optou por não aparecer no ranking público.
            </p>
          </div>
          <button type="button" class="botao-secundario" id="btn-ranking-participar">Quero aparecer no ranking</button>
        </div>
      `;
      const btnPart = $("btn-ranking-participar");
      if (btnPart) btnPart.addEventListener("click", () => abrirModalPrimeiraEntrada(false));
      return;
    }

    const indiceTop = listaTop.findIndex((item) => item.id === usuarioAtual.id);
    const posicaoFinal = indiceTop >= 0 ? indiceTop + 1 : posicaoExata;
    const textoPosicao = posicaoFinal
      ? `Sua posição em ${escaparHTML(abaInfo.rotulo)}: <strong>#${posicaoFinal}</strong>`
      : `Você ainda não pontuou em ${escaparHTML(abaInfo.rotulo)}.`;
    const resumoExtra =
      indiceTop < 0 && posicaoFinal
        ? ` · ${escaparHTML(abaInfo.formatar(perfilRemoto))}`
        : "";

    caixa.innerHTML = `
      <div class="ranking-faixa-posicao">
        <span>${textoPosicao}${resumoExtra}</span>
        <button type="button" class="botao-texto botao-pequeno" id="btn-ranking-editar-perfil">
          Configurar perfil
        </button>
      </div>
    `;
    const btnEditar = $("btn-ranking-editar-perfil");
    if (btnEditar) btnEditar.addEventListener("click", () => abrirModalPrimeiraEntrada(false));
  }

  async function carregarRanking() {
    const corpoTabela = $("ranking-lista-corpo");
    const estadoCarregando = $("ranking-estado");
    const criterioAba = $("ranking-criterio-aba");
    const abaInfo = ABAS_RANKING[abaRankingAtiva] || ABAS_RANKING.nivel;
    const pedido = ++contadorPedidosRanking;
    const pedidoObsoleto = () => pedido !== contadorPedidosRanking;

    if (criterioAba) {
      if (abaInfo.descricao) {
        criterioAba.textContent = abaInfo.descricao;
        criterioAba.classList.remove("oculto");
      } else {
        criterioAba.textContent = "";
        criterioAba.classList.add("oculto");
      }
    }

    if (!clienteSupabase) {
      if (estadoCarregando) {
        estadoCarregando.textContent = "Não foi possível conectar ao servidor do ranking. Verifique sua conexão.";
        estadoCarregando.classList.remove("oculto");
      }
      if (corpoTabela) corpoTabela.innerHTML = "";
      return;
    }

    if (estadoCarregando) {
      estadoCarregando.textContent = "Carregando ranking...";
      estadoCarregando.classList.remove("oculto");
    }

    if (usuarioAtual && perfilRemoto && perfilRemoto.apelido && !sincronizandoAgora) {
      // Garante que o ranking reflita o progresso atual (banco + trilhas) antes de exibir
      const resumoLocal = calcularResumoNumerico(coletarDadosLocaisCompletos());
      const assinatura = JSON.stringify(resumoLocal);
      if (resumoDifereDoRemoto(resumoLocal, perfilRemoto) && assinatura !== ultimaAssinaturaAutoSync) {
        ultimaAssinaturaAutoSync = assinatura; // evita repetir o mesmo envio em laço
        if (timerDebounce) {
          clearTimeout(timerDebounce);
          timerDebounce = null;
          motivoPendente = "";
          avisoPendente = false;
        }
        const enviou = await enviarProgressoCompleto("", true);
        if (enviou && rankingAberto) return; // enviarProgressoCompleto recarrega o ranking
      }
    }

    if (abaInfo.exigeColunasNovas && !colunasNovasDisponiveis) {
      if (corpoTabela) corpoTabela.innerHTML = "";
      if (estadoCarregando) {
        estadoCarregando.textContent = `O ranking de ${abaInfo.rotulo} ainda não está disponível. Tente novamente mais tarde.`;
        estadoCarregando.classList.remove("oculto");
      }
      renderizarBannerUsuario([], null, abaInfo);
      return;
    }

    let consulta = clienteSupabase
      .from(TABELA_PROGRESSO)
      .select(["id", "apelido", ...colunasSelecionaveis()].join(", "))
      .eq("aparece_no_ranking", true);

    if (abaInfo.filtroPositivo) {
      consulta = consulta.gt(abaInfo.filtroPositivo, 0);
    }
    if (typeof abaInfo.aplicarFiltro === "function") {
      consulta = abaInfo.aplicarFiltro(consulta);
    }

    const { data, error } = await consulta
      .order(abaInfo.coluna, { ascending: false })
      .order(abaInfo.desempate, { ascending: false })
      .limit(LIMITE_RANKING);

    if (pedidoObsoleto()) return;

    if (error) {
      if (colunasNovasDisponiveis && erroDeColunaAusente(error)) {
        colunasNovasDisponiveis = false;
        carregarRanking();
        return;
      }
      if (estadoCarregando) {
        estadoCarregando.textContent = "Não foi possível carregar o ranking agora. Tente novamente em instantes.";
        estadoCarregando.classList.remove("oculto");
      }
      if (corpoTabela) corpoTabela.innerHTML = "";
      renderizarBannerUsuario([], null, abaInfo);
      return;
    }

    const lista = Array.isArray(data) ? data : [];
    const posicaoExata = await buscarPosicaoAluno(abaInfo);
    if (pedidoObsoleto()) return;
    renderizarBannerUsuario(lista, posicaoExata, abaInfo);

    if (!corpoTabela) return;

    if (lista.length === 0) {
      corpoTabela.innerHTML = "";
      if (estadoCarregando) {
        estadoCarregando.textContent = abaInfo.vazio || "Ainda não há alunos participando do ranking.";
        estadoCarregando.classList.remove("oculto");
      }
      return;
    }

    if (estadoCarregando) estadoCarregando.classList.add("oculto");

    corpoTabela.innerHTML = lista
      .map((linha, idx) => {
        const pos = idx + 1;
        const ehUsuario = usuarioAtual && linha.id === usuarioAtual.id;
        const medalha = pos === 1 ? "🥇" : pos === 2 ? "🥈" : pos === 3 ? "🥉" : `${pos}º`;
        const classeLinha = `ranking-linha${ehUsuario ? " ranking-linha-voce" : ""}`;
        const nome = linha.apelido && linha.apelido.trim() ? linha.apelido.trim() : "Estudante UFSM";
        const detalhe = abaInfo.detalhe ? abaInfo.detalhe(linha) : "";

        return `
          <div class="${classeLinha}">
            <div class="ranking-col-pos">${medalha}</div>
            <div class="ranking-col-aluno">
              <span class="ranking-nome">${escaparHTML(nome)}</span>
              ${ehUsuario ? '<span class="ranking-tag-voce">Você</span>' : ""}
            </div>
            <div class="ranking-col-valor">
              <strong>${escaparHTML(abaInfo.formatar(linha))}</strong>
              ${detalhe ? `<small class="texto-suave">${escaparHTML(detalhe)}</small>` : ""}
            </div>
          </div>
        `;
      })
      .join("");
  }

  /* ---------- Gatilhos de Sincronização (com debounce) ---------- */
  function progressoLocalMudou() {
    if (!usuarioAtual || !perfilRemoto || !perfilRemoto.apelido) return false;
    try {
      return resumoDifereDoRemoto(calcularResumoNumerico(coletarDadosLocaisCompletos()), perfilRemoto);
    } catch (e) {
      return false;
    }
  }

  function registrarEventosSincronizacao() {
    atualizarContadoresBase();

    // 1. Ao responder questão: verifica subida de nível, nova conquista ou fim de bloco
    document.addEventListener("ufsm:resposta", () => {
      setTimeout(() => {
        const dados = coletarDadosLocaisCompletos();
        const resumoAtual = calcularResumoNumerico(dados);
        const qtdConq =
          dados.gamificacao && Array.isArray(dados.gamificacao.conquistadas)
            ? dados.gamificacao.conquistadas.length
            : 0;

        if (resumoAtual.nivel > nivelAnterior) {
          nivelAnterior = resumoAtual.nivel;
          agendarSincronizacao(`Nível ${resumoAtual.nivel}`);
          return;
        }
        if (qtdConq > conquistasAnteriores) {
          conquistasAnteriores = qtdConq;
          agendarSincronizacao("nova conquista");
          return;
        }

        // Toda resposta atualiza o ranking (silenciosamente, com debounce)
        questoesNoBlocoAtual++;
        if (questoesNoBlocoAtual >= TAMANHO_BLOCO) {
          questoesNoBlocoAtual = 0;
          agendarSincronizacao("bloco de questões");
          return;
        }
        agendarSincronizacao("", true);
      }, 300);
    });

    // 2. Ao finalizar bloco / desafio de domínio
    document.addEventListener("ufsm:desafio-dominio-concluido", () => {
      setTimeout(() => {
        questoesNoBlocoAtual = 0;
        agendarSincronizacao("bloco finalizado");
      }, 350);
    });

    // 3. Ao finalizar simulado
    document.addEventListener("ufsm:simulado-finalizado", () => {
      setTimeout(() => {
        agendarSincronizacao("simulado finalizado");
      }, 350);
    });

    // 4. Progresso feito nas Trilhas em outra aba (Metas & Trilhas) ou ofensiva atualizada
    window.addEventListener("storage", (ev) => {
      const chavesObservadas = [
        "medtrack_ufsm_2027_v1",
        "banco_ufsm_streak_v1",
        window.UFSMCore ? window.UFSMCore.UNIFIED_KEY : "ufsm_unified_state_v1"
      ];
      if (!ev.key || !chavesObservadas.includes(ev.key)) return;
      if (progressoLocalMudou()) agendarSincronizacao("", true);
    });

    // 5. Ao voltar para esta aba do navegador: recarrega o progresso e o ranking
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState !== "visible" || !usuarioAtual) return;
      if (rankingAberto) {
        carregarRanking();
      } else if (progressoLocalMudou()) {
        agendarSincronizacao("", true);
      }
    });

    // 6. Ao editar "Nome do estudante" na aba Perfil: atualiza apelido no banco
    document.addEventListener("ufsm:perfil-atualizado", (ev) => {
      if (!usuarioAtual) return;
      const novoNome = ev && ev.detail && ev.detail.nome ? String(ev.detail.nome).trim() : "";
      if (novoNome && perfilRemoto) {
        perfilRemoto.apelido = novoNome;
        atualizarBotaoConta();
        agendarSincronizacao("perfil atualizado");
      }
    });
  }

  /* ---------- Eventos de Interface ---------- */
  function registrarEventosInterface() {
    const abaRanking = $("aba-ranking");
    if (abaRanking) abaRanking.addEventListener("click", abrirTelaRanking);

    document.querySelectorAll(".navbar-abas .aba-principal:not(#aba-ranking)").forEach((aba) => {
      aba.addEventListener("click", fecharTelaRanking);
    });
    const btnAtalhoPerfil = $("btn-atalho-perfil");
    if (btnAtalhoPerfil) btnAtalhoPerfil.addEventListener("click", fecharTelaRanking);

    const btnAvisoVisitante = $("btn-aviso-visitante-entrar");
    if (btnAvisoVisitante) btnAvisoVisitante.addEventListener("click", abrirModalLogin);

    document.querySelectorAll(".ranking-subaba").forEach((btn) => {
      btn.addEventListener("click", () => {
        const novaAba = btn.getAttribute("data-ranking-aba");
        if (!novaAba || !ABAS_RANKING[novaAba]) return;
        abaRankingAtiva = novaAba;
        document.querySelectorAll(".ranking-subaba").forEach((b) => {
          const ativa = b === btn;
          b.classList.toggle("ativa", ativa);
          b.setAttribute("aria-selected", String(ativa));
        });
        carregarRanking();
      });
    });

    const btnAtualizar = $("btn-atualizar-ranking");
    if (btnAtualizar) btnAtualizar.addEventListener("click", carregarRanking);

    const acaoBotaoConta = () => {
      if (usuarioAtual) {
        abrirModalPrimeiraEntrada(!perfilRemoto || !perfilRemoto.apelido);
      } else {
        abrirModalLogin();
      }
    };
    const btnConta = $("btn-conta-supabase");
    if (btnConta) btnConta.addEventListener("click", acaoBotaoConta);
    const btnMenuConta = $("btn-menu-conta-supabase");
    if (btnMenuConta) btnMenuConta.addEventListener("click", acaoBotaoConta);

    const btnFecharLogin = $("btn-fechar-modal-login");
    if (btnFecharLogin) btnFecharLogin.addEventListener("click", fecharModalLogin);
    const btnFecharPerfil = $("btn-fechar-modal-perfil");
    if (btnFecharPerfil) btnFecharPerfil.addEventListener("click", fecharModalPerfil);

    const modalLogin = $("modal-login-supabase");
    if (modalLogin) {
      modalLogin.addEventListener("click", (ev) => {
        if (ev.target === modalLogin) fecharModalLogin();
      });
    }
    const modalPerfil = $("modal-perfil-supabase");
    if (modalPerfil) {
      modalPerfil.addEventListener("click", (ev) => {
        if (ev.target === modalPerfil) fecharModalPerfil();
      });
    }

    // Botão "Continuar com Google"
    const btnGoogle = $("btn-login-google");
    if (btnGoogle) {
      btnGoogle.addEventListener("click", async () => {
        if (!clienteSupabase) return;
        const status = $("login-mensagem-status");
        btnGoogle.disabled = true;
        exibirStatus(status, "info", "Redirecionando para o Google...");

        const opcoes = {};
        if (window.location.protocol === "http:" || window.location.protocol === "https:") {
          opcoes.redirectTo = window.location.origin + window.location.pathname;
        }

        const { error } = await clienteSupabase.auth.signInWithOAuth({
          provider: "google",
          options: opcoes
        });

        if (error) {
          btnGoogle.disabled = false;
          exibirStatus(
            status,
            "erro",
            "Não foi possível entrar com o Google agora. Você pode usar o e-mail abaixo."
          );
        }
      });
    }

    // Formulário de envio de link por e-mail
    const formEmail = $("form-login-email");
    if (formEmail) {
      formEmail.addEventListener("submit", async (ev) => {
        ev.preventDefault();
        if (!clienteSupabase) return;

        const campoEmail = $("input-login-email");
        const btnEnviar = $("btn-enviar-login-email");
        const status = $("login-mensagem-status");
        const email = campoEmail ? campoEmail.value.trim() : "";

        if (!email || !email.includes("@")) {
          exibirStatus(status, "erro", "Digite um endereço de e-mail válido.");
          return;
        }

        if (btnEnviar) btnEnviar.disabled = true;
        exibirStatus(status, "info", "Enviando link de acesso para seu e-mail...");

        const opcoes = {};
        if (window.location.protocol === "http:" || window.location.protocol === "https:") {
          opcoes.emailRedirectTo = window.location.origin + window.location.pathname;
        }

        const { error } = await clienteSupabase.auth.signInWithOtp({
          email,
          options: opcoes
        });

        if (btnEnviar) btnEnviar.disabled = false;

        if (error) {
          exibirStatus(status, "erro", "Não foi possível enviar o e-mail. Tente novamente em instantes.");
          return;
        }

        exibirStatus(
          status,
          "sucesso",
          "Pronto! Abra seu e-mail e clique no link \"Sign in\" para entrar."
        );
      });
    }

    // Formulário de primeira entrada / configuração de perfil
    const formPerfil = $("form-perfil-supabase");
    if (formPerfil) {
      formPerfil.addEventListener("submit", async (ev) => {
        ev.preventDefault();
        const campoApelido = $("input-apelido-supabase");
        const campoCurso = $("input-curso-supabase");
        const selectCota = $("select-cota-supabase");
        const checkRanking = $("check-aparece-ranking");
        const btnSalvar = $("btn-salvar-perfil-supabase");
        const status = $("perfil-supa-status");

        if (btnSalvar) btnSalvar.disabled = true;
        exibirStatus(status, "info", "Salvando...");

        const resultado = await salvarConfiguracaoPerfil({
          apelido: campoApelido ? campoApelido.value : "",
          curso: campoCurso ? campoCurso.value : "",
          cota: selectCota ? selectCota.value : "",
          apareceNoRanking: checkRanking ? checkRanking.checked : false
        });

        if (btnSalvar) btnSalvar.disabled = false;

        if (resultado.erro) {
          exibirStatus(status, "erro", resultado.erro);
          return;
        }

        ultimoUsuarioSincronizado = usuarioAtual ? usuarioAtual.id : null;
        fecharModalPerfil();
        mostrarAviso("ok", "Perfil salvo com sucesso!");
      });
    }

    // Botão sair da conta: limpa o cache local para não misturar contas
    const btnSair = $("btn-sair-conta-supabase");
    if (btnSair) {
      btnSair.addEventListener("click", async () => {
        if (!clienteSupabase) return;
        await clienteSupabase.auth.signOut();
        if (window.UFSM && typeof window.UFSM.limparDadosLocais === "function") {
          window.UFSM.limparDadosLocais();
        }
        fecharModalPerfil();
        mostrarAviso("ok", "Você saiu da conta. Os dados locais foram limpos para proteger sua privacidade.");
      });
    }
  }

  /* ---------- Inicialização ---------- */
  async function iniciar() {
    registrarEventosInterface();
    registrarEventosSincronizacao();

    clienteSupabase = iniciarClienteSupabase();
    if (!clienteSupabase) {
      atualizarAvisoVisitante();
      return;
    }

    const { data } = await clienteSupabase.auth.getSession();
    await tratarSessaoAtual(data ? data.session : null);

    clienteSupabase.auth.onAuthStateChange((_evento, sessao) => {
      tratarSessaoAtual(sessao);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
