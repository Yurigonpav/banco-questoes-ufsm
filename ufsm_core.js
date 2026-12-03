/* ==========================================================================
   UFSMCore — Módulo Unificado de Estado, Cursos, Metas e Análise de Aprovação
   Fórmula oficial (Edital UFSM 2027, itens 10.1 e 10.2.3):
     Pontuação Final (0 a 130 pts) = Acertos P1 (0–40) + Acertos P2 (0–40)
                                   + Acertos P3 (0–40) + Redação (0–10)
   Cada questão objetiva vale 1,0 ponto. Redação vale de 0 a 10 pontos (mín. 3,0).
   Integra as 3 listas oficiais de 2026:
     1) Lista Definitiva dos Classificados (1ª Chamada Regular)
     2) Lista Definitiva de Aptos à Lista de Espera (Suplentes)
     3) Classificados na Chamada Oral (Edital 012/2026 — Retificado)
   + Quadro Oficial de Vagas (Anexo 1 — Edital UFSM 2027)
   ========================================================================== */
(function (global) {
  "use strict";

  const UNIFIED_KEY = "ufsm_unified_state_v1";
  const MEDTRACK_KEY = "medtrack_ufsm_2027_v1";
  const BANCO_PERFIL_KEY = "banco_ufsm_perfil_v1";
  const BANCO_PROGRESSO_KEY = "banco_ufsm_progresso_v1";

  // Data oficial única de início do Vestibular UFSM 2027 (Prova 1 — Edital 061/2026)
  const EXAM_START_ISO = "2027-01-09T13:30:00-03:00";

  function getCountdownParts(isoTarget = EXAM_START_ISO) {
    const targetMs = new Date(isoTarget).getTime();
    const diff = targetMs - Date.now();
    if (isNaN(targetMs) || diff <= 0) {
      return { past: true, days: 0, hours: 0, mins: 0, secs: 0 };
    }
    const s = Math.floor(diff / 1000);
    return {
      past: false,
      days: Math.floor(s / 86400),
      hours: Math.floor((s % 86400) / 3600),
      mins: Math.floor((s % 3600) / 60),
      secs: s % 60
    };
  }

  const MODALIDADES_META = {
    AC:     { id: "AC",     curto: "AC",     label: "Ampla Concorrência (AC)",                         fatorFallback: 1.00 },
    LI_EP:  { id: "LI_EP",  curto: "LI_EP",  label: "Escola Pública — Indep. Renda (LI_EP)",           fatorFallback: 0.96 },
    LB_EP:  { id: "LB_EP",  curto: "LB_EP",  label: "Escola Pública — Baixa Renda (LB_EP)",            fatorFallback: 0.89 },
    LI_PPI: { id: "LI_PPI", curto: "LI_PPI", label: "Escola Pública — PPI Indep. Renda (LI_PPI)",      fatorFallback: 0.84 },
    LB_PPI: { id: "LB_PPI", curto: "LB_PPI", label: "Escola Pública — PPI Baixa Renda (LB_PPI)",       fatorFallback: 0.76 },
    LI_PCD: { id: "LI_PCD", curto: "LI_PCD", label: "Escola Pública — PcD Indep. Renda (LI_PCD)",      fatorFallback: 0.85 },
    LB_PCD: { id: "LB_PCD", curto: "LB_PCD", label: "Escola Pública — PcD Baixa Renda (LB_PCD)",       fatorFallback: 0.74 },
    LI_Q:   { id: "LI_Q",   curto: "LI_Q",   label: "Escola Pública — Quilombola Indep. Renda (LI_Q)", fatorFallback: 0.65 },
    LB_Q:   { id: "LB_Q",   curto: "LB_Q",   label: "Escola Pública — Quilombola Baixa Renda (LB_Q)",  fatorFallback: 0.58 }
  };

  function fmtPt(num, dec = 1) {
    if (num === null || num === undefined || isNaN(num)) return "—";
    return Number(num).toFixed(dec).replace(".", ",");
  }

  function defaultUnified() {
    return {
      version: 2,
      updatedAt: new Date().toISOString(),
      nomeUsuario: "Estudante",
      curso: "Medicina",
      modalidade: "LB_PPI",
      perfilMeta: "media", // "minimo" | "media" | "personalizada"
      metaPersonalizada: 78.6, // escala real 0–130 pts
      metaRedacao: 8.0, // 0 a 10 pontos
      linguaEstrangeira: "ing",
      ritmoSemanalAlvo: 60,
      bancoStats: {
        respondidas: 0,
        acertos: 0,
        erros: 0,
        aproveitamento: 0,
        porProva: { 1: { acertos: 0, total: 0 }, 2: { acertos: 0, total: 0 }, 3: { acertos: 0, total: 0 } }
      },
      medtrackStats: {
        respondidas: 0,
        acertos: 0,
        erros: 0
      }
    };
  }

  function safeRead(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function safeWrite(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch (e) {
      return false;
    }
  }

  function getCursosCatalog() {
    return global.UFSM_CURSOS_2026 || {
      Medicina: {
        AC:     { vagas: 18, rawMin: 106.3, rawMedia: 108.36, rawMax: 113.4 },
        LI_EP:  { vagas: 3,  rawMin: 105.2, rawMedia: 105.37, rawMax: 105.7 },
        LB_EP:  { vagas: 3,  rawMin: 94.3,  rawMedia: 96.70,  rawMax: 98.7  },
        LI_PPI: { vagas: 3,  rawMin: 85.6,  rawMedia: 88.80,  rawMax: 90.7  },
        LB_PPI: { vagas: 3,  rawMin: 69.1,  rawMedia: 78.60,  rawMax: 85.4  },
        LI_PCD: { vagas: 2,  rawMin: 90.4,  rawMedia: 91.75,  rawMax: 93.1  },
        LB_PCD: { vagas: 2,  rawMin: 74.9,  rawMedia: 75.00,  rawMax: 75.1  },
        LI_Q:   { vagas: 1,  rawMin: 59.8,  rawMedia: 59.80,  rawMax: 59.8  },
        LB_Q:   { vagas: 1,  rawMin: 47.6,  rawMedia: 47.60,  rawMax: 47.6  }
      }
    };
  }

  function getConvocacoesCatalog() {
    return global.UFSM_CONVOCACOES_2026 || {};
  }

  function listCourses() {
    return Object.keys(getCursosCatalog()).sort((a, b) => a.localeCompare(b, "pt-BR"));
  }

  function loadUnifiedState() {
    const base = defaultUnified();
    const existing = safeRead(UNIFIED_KEY);
    if (existing) {
      const merged = { ...base, ...existing, bancoStats: { ...base.bancoStats, ...(existing.bancoStats || {}) } };
      if (!getCursosCatalog()[merged.curso]) merged.curso = "Medicina";
      if (!MODALIDADES_META[merged.modalidade]) merged.modalidade = "LB_PPI";
      // Migração v1 (escala 0–10) -> v2 (escala real 0–130 pts)
      if (!merged.version || merged.version < 2 || (typeof merged.metaPersonalizada === "number" && merged.metaPersonalizada <= 13)) {
        const q = getCourseQuotaData(merged.curso, merged.modalidade);
        merged.metaPersonalizada = q.media;
        merged.version = 2;
        safeWrite(UNIFIED_KEY, merged);
      }
      return merged;
    }

    const med = safeRead(MEDTRACK_KEY);
    const bPerf = safeRead(BANCO_PERFIL_KEY);
    if (med && med.profile) {
      if (med.profile.curso && getCursosCatalog()[med.profile.curso]) base.curso = med.profile.curso;
      if (med.profile.modalidade && MODALIDADES_META[med.profile.modalidade]) base.modalidade = med.profile.modalidade;
      if (["minimo", "media", "personalizada"].includes(med.profile.perfilMeta)) base.perfilMeta = med.profile.perfilMeta;
      if (typeof med.profile.metaRedacao === "number") base.metaRedacao = med.profile.metaRedacao;
      if (med.profile.linguaEstrangeira) base.linguaEstrangeira = med.profile.linguaEstrangeira;
    }
    if (bPerf && bPerf.nome) base.nomeUsuario = bPerf.nome;
    safeWrite(UNIFIED_KEY, base);
    return base;
  }

  function saveUnifiedState(patch) {
    const cur = loadUnifiedState();
    const next = {
      ...cur,
      ...(patch || {}),
      version: 2,
      bancoStats: patch && patch.bancoStats ? { ...cur.bancoStats, ...patch.bancoStats } : cur.bancoStats,
      medtrackStats: patch && patch.medtrackStats ? { ...cur.medtrackStats, ...patch.medtrackStats } : cur.medtrackStats,
      updatedAt: new Date().toISOString()
    };
    safeWrite(UNIFIED_KEY, next);

    const med = safeRead(MEDTRACK_KEY);
    if (med && med.profile) {
      med.profile.curso = next.curso;
      med.profile.modalidade = next.modalidade;
      med.profile.perfilMeta = next.perfilMeta;
      med.profile.metaPersonalizada = next.metaPersonalizada;
      med.profile.metaRedacao = next.metaRedacao;
      med.profile.linguaEstrangeira = next.linguaEstrangeira;
      const plan = calcGoalPlan(next);
      med.profile.metaAcertos = plan.acertosTotal120;
      safeWrite(MEDTRACK_KEY, med);
    }

    const bPerf = safeRead(BANCO_PERFIL_KEY);
    if (bPerf && next.nomeUsuario && bPerf.nome !== next.nomeUsuario) {
      bPerf.nome = next.nomeUsuario;
      safeWrite(BANCO_PERFIL_KEY, bPerf);
    }

    try {
      global.dispatchEvent(new CustomEvent("ufsm:unified-change", { detail: next }));
    } catch (e) {}
    return next;
  }

  /**
   * Retorna as notas REAIS da 1ª Chamada (escala 0–130 pontos) + metadados de vagas do Edital 2027.
   */
  function getCourseQuotaData(cursoNome, modalidadeId) {
    const catalog = getCursosCatalog();
    const convocCatalog = getConvocacoesCatalog();
    const curso = catalog[cursoNome] ? cursoNome : "Medicina";
    const modId = MODALIDADES_META[modalidadeId] ? modalidadeId : "LB_PPI";
    const modMeta = MODALIDADES_META[modId];
    const courseMap = catalog[curso] || {};
    const exact = courseMap[modId] || null;
    const convCurso = convocCatalog[curso] || null;
    const convMod = convCurso && convCurso.modalidades ? convCurso.modalidades[modId] : null;
    const vagasEdital = convMod && typeof convMod.vagasEdital === "number" ? convMod.vagasEdital : null;
    const campus = convCurso ? convCurso.campus : "Santa Maria";
    const turno = convCurso ? convCurso.turno : "Diurno / Integral";

    if (exact) {
      const rMin = Number(exact.rawMin);
      const rMedia = Number(exact.rawMedia);
      const rMax = Number(exact.rawMax);
      const unico = exact.vagas === 1;
      const faixaSeguraMin = rMedia;
      const faixaSeguraMax = Math.min(130, Number((unico ? rMedia + 3.0 : Math.max(rMax, rMedia + 2.0)).toFixed(1)));
      const oralMin = convMod && convMod.oral && convMod.oral.min !== null ? convMod.oral.min : null;
      const oralN = convMod && convMod.oral ? convMod.oral.n : 0;

      return {
        curso,
        campus,
        turno,
        modalidade: modId,
        id: modId,
        label: modMeta.label,
        curto: modMeta.curto,
        hasExactData: true,
        tipoDado: unico ? "exato_unico" : "exato",
        vagas: exact.vagas,
        vagasEdital,
        oralMin,
        oralN,
        min: rMin,
        media: rMedia,
        max: rMax,
        rawMin: rMin,
        rawMedia: rMedia,
        rawMax: rMax,
        faixaSeguraMin,
        faixaSeguraMax,
        notaObservacao: unico
          ? `Apenas 1 classificado na 1ª chamada em 2026 (${fmtPt(rMin, 1)} pts). Recomenda-se mirar +3 pts de margem.`
          : `Notas reais da 1ª Chamada UFSM 2026 (${exact.vagas} classificados${oralN > 0 ? ` · +${oralN} na Chamada Oral até ${fmtPt(oralMin, 1)} pts` : ""}).`
      };
    }

    // Modalidade sem classificado registrado em 2026 para este curso: fallback transparente baseado em AC
    const refAC = courseMap.AC || Object.values(courseMap)[0] || { rawMin: 60, rawMedia: 68, rawMax: 75, vagas: 0 };
    const estMin = Math.max(20, Math.min(130, Number((refAC.rawMin * modMeta.fatorFallback).toFixed(1))));
    const estMedia = Math.max(estMin, Math.min(130, Number((refAC.rawMedia * modMeta.fatorFallback).toFixed(1))));
    const estMax = Math.min(130, Number((estMedia + 3.0).toFixed(1)));
    return {
      curso,
      campus,
      turno,
      modalidade: modId,
      id: modId,
      label: modMeta.label,
      curto: modMeta.curto,
      hasExactData: false,
      tipoDado: "estimado",
      vagas: 0,
      vagasEdital,
      oralMin: null,
      oralN: 0,
      min: estMin,
      media: estMedia,
      max: estMax,
      rawMin: estMin,
      rawMedia: estMedia,
      rawMax: estMax,
      faixaSeguraMin: estMedia,
      faixaSeguraMax: estMax,
      notaObservacao: `Sem classificados em ${modId} na 1ª chamada de 2026 para ${curso}${vagasEdital ? ` (Edital prevê ${vagasEdital} vaga(s) nesta cota)` : ""}. Referência estimada a partir da AC (${fmtPt(refAC.rawMin, 1)} a ${fmtPt(refAC.rawMax, 1)} pts).`
    };
  }

  /**
   * Fórmula Oficial UFSM (0 a 130 pontos):
   *   Pontuação Final = Acertos P1 (0–40) + Acertos P2 (0–40) + Acertos P3 (0–40) + Redação (0–10)
   */
  function calcGoalPlan(override) {
    const base = loadUnifiedState();
    const prof = override ? { ...base, ...override } : base;
    const quota = getCourseQuotaData(prof.curso, prof.modalidade);
    const perfilMeta = prof.perfilMeta || "media";
    const notaRedacao = Math.max(0.0, Math.min(10.0, Number(prof.metaRedacao ?? 8.0)));

    let notaFinalAlvo = quota.media;
    let tipoAlvo = quota.hasExactData ? "oficial" : "estimado";
    if (perfilMeta === "minimo") {
      notaFinalAlvo = quota.min;
    } else if (perfilMeta === "personalizada") {
      notaFinalAlvo = Math.max(20, Math.min(130, Number(prof.metaPersonalizada ?? quota.media)));
      tipoAlvo = "manual";
    }

    const objPorPontuacao = (pts) => {
      const acertosExatosTotal = Math.max(0, Math.min(120, pts - notaRedacao));
      const acertosTotal120 = Math.min(120, Math.max(0, Math.ceil(acertosExatosTotal - 1e-6)));
      const acertosPorProva = Math.min(40, Math.max(0, Math.ceil(acertosTotal120 / 3)));
      const taxaPct = Math.min(100, Math.max(0, Math.round((acertosExatosTotal / 120) * 1000) / 10));
      return { acertosExatosTotal, acertosTotal120, acertosPorProva, taxaPct };
    };

    const alvo = objPorPontuacao(notaFinalAlvo);
    const minObj = objPorPontuacao(quota.min);
    const medObj = objPorPontuacao(quota.media);

    return {
      curso: quota.curso,
      campus: quota.campus,
      turno: quota.turno,
      cota: quota,
      perfilMeta,
      tipoAlvo,
      notaRedacao,
      notaFinalAlvo,
      notaMinCota: quota.min,
      notaMediaCota: quota.media,
      notaMaxCota: quota.max,
      faixaSeguraMin: quota.faixaSeguraMin,
      faixaSeguraMax: quota.faixaSeguraMax,
      acertosTotal120: alvo.acertosTotal120,
      acertosPorProva: alvo.acertosPorProva,
      taxaAlvoPct: alvo.taxaPct,
      taxaMinPct: minObj.taxaPct,
      taxaMediaPct: medObj.taxaPct,
      acertosMinTotal: minObj.acertosTotal120,
      acertosMediaTotal: medObj.acertosTotal120,
      acertosMinPorProva: minObj.acertosPorProva,
      acertosMediaPorProva: medObj.acertosPorProva
    };
  }

  /**
   * Estima a Pontuação Oficial UFSM (0 a 130 pts) respeitando o Edital UFSM:
   *  - 120 questões objetivas = 120,0 pts (1,0 pt/questão)
   *  - Questões anuladas: em prova oficial, atribuem ponto a todos os candidatos (item 10.1.6)
   *  - Redação: 0,0 a 10,0 pts (eliminado se < 3,0 — item 10.2.5.1)
   */
  function estimarPontuacaoUFSM({
    acertos = 0,
    totalValidas = 40,
    anuladas = 0,
    notaRedacao = null,
    integrado120 = false,
    anoProva = null
  }) {
    const st = loadUnifiedState();
    const red = notaRedacao !== null && notaRedacao !== undefined && !isNaN(notaRedacao)
      ? Math.max(0, Math.min(10, Number(notaRedacao)))
      : Math.max(0, Math.min(10, Number(st.metaRedacao ?? 8.0)));

    const totalQuestoesProva = totalValidas + anuladas;
    const aproveitamentoValidoPct = totalValidas > 0
      ? Math.round((acertos / totalValidas) * 1000) / 10
      : 0;

    let escoreObjetivo120 = 0;
    let metodo = "projecao_proporcional";
    let descricaoMetodo = "";

    if (integrado120 && totalQuestoesProva === 120) {
      // Prova oficial integrada no formato atual (3 provas x 40q = 120q): soma direta oficial (acertos + anuladas)
      escoreObjetivo120 = Number((acertos + anuladas).toFixed(2));
      metodo = "soma_direta_120q";
      descricaoMetodo = anuladas > 0
        ? `Cálculo oficial direto sobre 120 questões: ${acertos} acertos válidos + ${anuladas} ponto(s) de questão anulada (item 10.1.6 do Edital) = ${fmtPt(escoreObjetivo120, 1)}/120 pts.`
        : `Cálculo oficial direto sobre as 120 questões objetivas (P1 + P2 + P3): ${acertos}/120 pts.`;
    } else {
      // Prova individual (ex.: 40q) ou formato 2023 (56q/30q/86q) ou bateria temática:
      // Projeta a taxa real sobre questões válidas para a escala oficial de 120 questões objetivas
      escoreObjetivo120 = totalValidas > 0
        ? Number(((acertos / totalValidas) * 120).toFixed(1))
        : 0;
      metodo = Number(anoProva) === 2023 && integrado120 ? "equivalencia_2023_120q" : "projecao_proporcional";
      descricaoMetodo = `Projeção proporcional para a escala oficial de 120 questões objetivas: ${acertos}/${totalValidas} válidas (${fmtPt(aproveitamentoValidoPct, 1)}%) equivale a ~${fmtPt(escoreObjetivo120, 1)}/120 pts.`;
    }

    const escoreFinal130 = Number(Math.min(130, escoreObjetivo120 + red).toFixed(2));
    const eliminadoRedacao = red < 3.0;

    return {
      acertos,
      totalValidas,
      anuladas,
      totalQuestoesProva,
      aproveitamentoValidoPct,
      escoreObjetivo120,
      notaRedacao: red,
      escoreFinal130,
      eliminadoRedacao,
      metodo,
      descricaoMetodo
    };
  }

  /**
   * Reconstrói o percurso oficial de classificação e convocação do Vestibular UFSM 2026
   * usando conjuntamente:
   *   1) Lista Definitiva dos Classificados (1ª Chamada Regular)
   *   2) Lista Definitiva de Suplentes (Aptos à Lista de Espera — desduplicada por inscrição)
   *   3) Classificados na Chamada Oral (Edital 012/2026)
   *   + Quadro Oficial de Vagas do Edital 2027 (Anexo 1)
   *
   * Isola rigorosamente a modalidade e o curso/campus selecionados, sem inventar probabilidades.
   */
  function analyzeAdmissionChances({
    curso = null,
    modalidade = null,
    escoreFinal130 = 0,
    escoreObjetivo120 = 0,
    notaRedacao = 8.0,
    eliminadoRedacao = false
  } = {}) {
    const st = loadUnifiedState();
    const catalog = getCursosCatalog();
    const convCat = getConvocacoesCatalog();

    const nomeCurso = curso && catalog[curso] ? curso : st.curso;
    const modId = modalidade && MODALIDADES_META[modalidade] ? modalidade : st.modalidade;
    const modMeta = MODALIDADES_META[modId];
    const quotaRef = getCourseQuotaData(nomeCurso, modId);

    const convCurso = convCat[nomeCurso] || null;
    const dadosMod = (convCurso && convCurso.modalidades && convCurso.modalidades[modId]) || {
      vagasEdital: quotaRef.vagasEdital,
      c1: {
        n: quotaRef.hasExactData ? quotaRef.vagas : 0,
        min: quotaRef.hasExactData ? quotaRef.min : null,
        med: quotaRef.hasExactData ? quotaRef.media : null,
        mediana: quotaRef.hasExactData ? quotaRef.media : null,
        max: quotaRef.hasExactData ? quotaRef.max : null,
        notas: []
      },
      supl: { n: 0, min: null, max: null, notas: [] },
      oral: {
        n: 0, nOutraMod: 0, min: null, max: null, corteContinuo: null,
        maxOrdemSupl: null, maxCotaPos: null, saltosAbstencao: 0,
        convocados: [], emOutraMod: []
      }
    };

    const c1 = dadosMod.c1;
    const supl = dadosMod.supl;
    const oral = dadosMod.oral;
    const vagasEdital = dadosMod.vagasEdital;
    const pt = Number(Number(escoreFinal130 || 0).toFixed(2));

    // Pool completo e desduplicado da modalidade (1ª chamada + suplentes aptos à espera naquela modalidade)
    const notasC1 = Array.isArray(c1.notas) ? c1.notas : [];
    const notasSupl = Array.isArray(supl.notas) ? supl.notas : [];
    const todasNotasMod = [...notasC1, ...notasSupl].sort((a, b) => b - a);
    const totalQualificadosMod = todasNotasMod.length;

    // Posição estimada estritamente dentro da modalidade selecionada
    let acimaMod = 0;
    let empatadosMod = 0;
    todasNotasMod.forEach((n) => {
      if (n > pt + 1e-6) acimaMod++;
      else if (Math.abs(n - pt) <= 1e-6) empatadosMod++;
    });

    const posModalidadeMin = totalQualificadosMod > 0 ? acimaMod + 1 : null;
    const posModalidadeMax = totalQualificadosMod > 0 ? acimaMod + empatadosMod + 1 : null;

    // Posição específica dentro da Lista de Espera (caso abaixo da 1ª chamada)
    let acimaSupl = 0;
    let empatadosSupl = 0;
    notasSupl.forEach((n) => {
      if (n > pt + 1e-6) acimaSupl++;
      else if (Math.abs(n - pt) <= 1e-6) empatadosSupl++;
    });
    const posListaEspera = notasSupl.length > 0 ? acimaSupl + 1 : null;

    // Detecção de migração de vagas (Lei de Cotas — item 10.3.1.8)
    const vagasMigradasParaCota = (typeof vagasEdital === "number" && c1.n > vagasEdital)
      ? c1.n - vagasEdital
      : 0;
    const vagasNaoPreenchidasNaCota = (typeof vagasEdital === "number" && c1.n < vagasEdital)
      ? vagasEdital - c1.n
      : 0;

    // -----------------------------------------------------------------------
    // Avaliação fundamentada em 3 cenários (sem percentuais inventados)
    // -----------------------------------------------------------------------
    let cenario1aChamada = {};
    if (eliminadoRedacao) {
      cenario1aChamada = {
        status: "eliminado_redacao",
        tom: "rose",
        selo: "Retido pelo critério de Redação (< 3,0)",
        resumo: "Pelo item 10.2.5.1 do Edital UFSM, nota inferior a 3,0 na Redação elimina o candidato da 2ª etapa independentemente dos acertos objetivos.",
        diferencaPts: c1.min !== null ? Number((pt - c1.min).toFixed(2)) : null
      };
    } else if (c1.n === 0) {
      cenario1aChamada = {
        status: "sem_classificados_2026",
        tom: "amber",
        selo: "Sem corte histórico na cota em 2026",
        resumo: vagasEdital > 0
          ? `Em 2026 não houve candidatos classificados em ${modMeta.curto} neste curso, embora o Edital preveja ${vagasEdital} vaga(s) nesta modalidade. Na prática, atingir o ponto de corte da 1ª etapa e nota ≥ 3,0 na Redação teria garantido vaga em 2026. Como margem de segurança, compare sua nota com a referência estimada (${fmtPt(quotaRef.min, 1)} pts).`
          : `Não houve oferta direta nem classificados em ${modMeta.curto} neste curso em 2026 (ingresso dependeria de migração residual ou Ampla Concorrência).`,
        diferencaPts: Number((pt - quotaRef.min).toFixed(2))
      };
    } else if (pt >= c1.med - 1e-6) {
      const diffMed = Number((pt - c1.med).toFixed(2));
      const diffMin = Number((pt - c1.min).toFixed(2));
      cenario1aChamada = {
        status: "faixa_forte_1a",
        tom: "green",
        selo: "Faixa histórica de 1ª Chamada (acima da média)",
        resumo: `Sua pontuação estimada supera a média dos classificados em ${modMeta.curto} na 1ª Chamada de 2026 (${fmtPt(c1.med, 2)} pts) em +${fmtPt(diffMed, 1)} pt(s) e fica +${fmtPt(diffMin, 1)} pt(s) acima do último classificado (${fmtPt(c1.min, 1)} pts).`,
        diferencaPts: diffMin
      };
    } else if (pt > c1.min + 1e-6) {
      const diffMin = Number((pt - c1.min).toFixed(2));
      const faltaMed = Number((c1.med - pt).toFixed(2));
      cenario1aChamada = {
        status: "dentro_corte_1a",
        tom: "green",
        selo: "Dentro da faixa de corte da 1ª Chamada 2026",
        resumo: `Supera a nota de corte da 1ª Chamada 2026 em ${modMeta.curto} (${fmtPt(c1.min, 1)} pts) por +${fmtPt(diffMin, 1)} pt(s), mas ainda está ${fmtPt(faltaMed, 1)} pt(s) abaixo da média dos aprovados (${fmtPt(c1.med, 2)} pts). Pequenas oscilações anuais de corte exigem cautela.`,
        diferencaPts: diffMin
      };
    } else if (Math.abs(pt - c1.min) <= 1e-6) {
      cenario1aChamada = {
        status: "empate_corte_1a",
        tom: "amber",
        selo: "Empate exato no corte da 1ª Chamada 2026",
        resumo: `Pontuação idêntica à do último classificado na 1ª Chamada de 2026 em ${modMeta.curto} (${fmtPt(c1.min, 1)} pts). Em 2026, a definição da vaga dependeria dos critérios oficiais de desempate (Redação, Linguagens, Matemática, Natureza e Humanas — item 10.3.1.9).`,
        diferencaPts: 0
      };
    } else {
      const faltaMin = Number((c1.min - pt).toFixed(2));
      const acertosFaltam = Math.ceil(faltaMin - 1e-6);
      cenario1aChamada = {
        status: "abaixo_corte_1a",
        tom: faltaMin <= 4.0 ? "amber" : "rose",
        selo: faltaMin <= 4.0 ? "Próximo ao corte da 1ª Chamada" : "Abaixo do corte da 1ª Chamada 2026",
        resumo: `Faltam ${fmtPt(faltaMin, 1)} pt(s) (cerca de +${acertosFaltam} acerto(s) objetivo(s)) para alcançar a nota mínima da 1ª Chamada de 2026 em ${modMeta.curto} (${fmtPt(c1.min, 1)} pts).`,
        diferencaPts: -faltaMin
      };
    }

    // Cenário 2: Chamada Oral / Convocações Posteriores (Edital 012/2026)
    let cenarioChamadaOral = {};
    if (eliminadoRedacao) {
      cenarioChamadaOral = {
        status: "eliminado_redacao",
        tom: "rose",
        selo: "Inelegível às chamadas posteriores",
        resumo: "Candidatos com nota inferior a 3,0 na Redação não integram a lista de espera nem participam da Chamada Oral."
      };
    } else if (c1.n > 0 && pt > c1.min + 1e-6) {
      cenarioChamadaOral = {
        status: "ja_em_1a_chamada",
        tom: "green",
        selo: "Acima da faixa de 2ª convocação",
        resumo: oral.n > 0
          ? `Em 2026, a Chamada Oral (Edital 012/2026) convocou mais ${oral.n} candidato(s) em ${modMeta.curto} (até ${fmtPt(oral.min, 1)} pts · ${oral.maxOrdemSupl}º suplente). Sua pontuação já estaria acima dessa etapa, na faixa da 1ª Chamada.`
          : `Em 2026 não houve convocados adicionais em ${modMeta.curto} na Chamada Oral, mas sua pontuação já supera o corte da 1ª Chamada.`
      };
    } else if (oral.n === 0 && oral.nOutraMod === 0) {
      cenarioChamadaOral = {
        status: "sem_vagas_oral_2026",
        tom: "neutral",
        selo: "Sem convocação na Chamada Oral em 2026",
        resumo: convCurso && convCurso.resumoCurso.teveChamadaOral
          ? `O curso teve Chamada Oral no Edital 012/2026 em outras modalidades, mas nenhuma vaga remanescente abriu especificamente em ${modMeta.curto} (todos os ${c1.n} classificados da 1ª chamada ocuparam as vagas ou não houve suplentes habilitados).`
          : `Este curso não registrou convocações na Chamada Oral (Edital 012/2026) em 2026.`
      };
    } else if (oral.n === 0 && oral.nOutraMod > 0) {
      const ex = oral.emOutraMod[0];
      cenarioChamadaOral = {
        status: "absorvido_outra_cota",
        tom: "amber",
        selo: "Movimentação via cota concomitante em 2026",
        resumo: `Não abriu vaga direta em ${modMeta.curto} na Chamada Oral de 2026, porém ${oral.nOutraMod} suplente(s) inscrito(s) em ${modMeta.curto} foi(ram) convocado(s) via modalidade concomitante (${ex.modConvocada}, com ${fmtPt(ex.pts, 1)} pts), conforme a cascata da Lei nº 14.723/2023.`
      };
    } else if (oral.corteContinuo !== null && pt >= oral.corteContinuo - 1e-6) {
      cenarioChamadaOral = {
        status: "dentro_corte_continuo_oral",
        tom: "green",
        selo: "Dentro da faixa contínua convocada na Chamada Oral",
        resumo: `Em 2026, a Chamada Oral (Edital 012/2026) convocou continuamente os suplentes de ${modMeta.curto} até ${fmtPt(oral.corteContinuo, 1)} pts (${oral.maxOrdemSupl}º suplente / ${oral.maxCotaPos}º da cota). Sua nota (${fmtPt(pt, 1)} pts) ficaria dentro dessa faixa efetivamente convocada.`
      };
    } else if (oral.min !== null && pt >= oral.min - 1e-6 && oral.saltosAbstencao > 0) {
      cenarioChamadaOral = {
        status: "faixa_oral_com_abstencao",
        tom: "amber",
        selo: "Na faixa convocada por abstenções na Chamada Oral",
        resumo: `Em 2026, a Chamada Oral chegou até ${fmtPt(oral.min, 1)} pts (${oral.maxOrdemSupl}º suplente / ${oral.maxCotaPos}º da cota) porque ${oral.saltosAbstencao} suplente(s) mais bem colocado(s) não compareceu(ram) à habilitação oral. Sua pontuação supera esse mínimo, mas o ingresso nessa faixa dependeu de ausências de concorrentes à frente.`
      };
    } else {
      const faltaOral = Number(((oral.min || 0) - pt).toFixed(2));
      cenarioChamadaOral = {
        status: "abaixo_corte_oral",
        tom: faltaOral <= 3.5 ? "amber" : "rose",
        selo: "Abaixo da última convocação da Chamada Oral 2026",
        resumo: `Em 2026, a Chamada Oral em ${modMeta.curto} avançou até o ${oral.maxOrdemSupl}º suplente (${oral.maxCotaPos}º da cota), com nota mínima de ${fmtPt(oral.min, 1)} pts. Sua estimativa atual está ${fmtPt(faltaOral, 1)} pt(s) abaixo desse patamar.`
      };
    }

    // Cenário 3: Aptidão e Posição na Lista de Espera (Suplentes)
    let cenarioListaEspera = {};
    if (eliminadoRedacao) {
      cenarioListaEspera = {
        status: "eliminado_redacao",
        tom: "rose",
        selo: "Fora da Lista de Espera",
        resumo: "Requer nota mínima de 3,0 na Redação (item 10.8 do Edital)."
      };
    } else if (supl.n === 0) {
      cenarioListaEspera = {
        status: "sem_lista_espera_2026",
        tom: "neutral",
        selo: "0 suplentes em 2026 nesta cota",
        resumo: c1.n > 0
          ? `Em 2026, todos os candidatos aprovados em ${modMeta.curto} que atingiram o ponto de corte já foram absorvidos na 1ª Chamada, não restando suplentes na lista de espera desta cota.`
          : `Não houve candidatos na lista de espera em ${modMeta.curto} neste curso em 2026.`
      };
    } else if (c1.n > 0 && pt > c1.min + 1e-6) {
      cenarioListaEspera = {
        status: "acima_lista_espera",
        tom: "green",
        selo: "Acima de todos os suplentes de 2026",
        resumo: `Pontuação superior aos ${supl.n} candidato(s) apto(s) à lista de espera em ${modMeta.curto} em 2026 (maior suplente: ${fmtPt(supl.max, 1)} pts; menor: ${fmtPt(supl.min, 1)} pts).`
      };
    } else if (pt >= supl.min - 1e-6) {
      const limiteProximo = Math.max(2, vagasEdital || c1.n || 2);
      const proximo = posListaEspera !== null && posListaEspera <= limiteProximo;
      cenarioListaEspera = {
        status: proximo ? "suplencia_proxima" : "suplencia_intermediaria",
        tom: proximo ? "amber" : "neutral",
        selo: `Posição estimada na espera: ~${posListaEspera}º de ${supl.n} suplentes`,
        resumo: `Em 2026, você figuraria como "Apto(a) à lista de espera" em ${modMeta.curto} na ~${posListaEspera}ª posição (faixa dos suplentes: ${fmtPt(supl.max, 1)} a ${fmtPt(supl.min, 1)} pts). Importante: estar na lista de suplentes NÃO significa convocação garantida — em 2026, de ${supl.n} suplentes aptos nesta cota, ${oral.n} foi(ram) efetivamente classificado(s) na Chamada Oral${oral.nOutraMod > 0 ? ` (e ${oral.nOutraMod} via outra cota)` : ""}.`
      };
    } else {
      const faltaEspera = Number((supl.min - pt).toFixed(2));
      cenarioListaEspera = {
        status: "abaixo_lista_espera",
        tom: "rose",
        selo: "Abaixo do último suplente apto de 2026",
        resumo: `Fica ${fmtPt(faltaEspera, 1)} pt(s) abaixo da menor pontuação registrada na lista de espera de ${modMeta.curto} em 2026 (${fmtPt(supl.min, 1)} pts). Há risco de não atingir o ponto de corte da 1ª etapa (3× vagas da cota — item 10.1.1).`
      };
    }

    // Pontos de referência para régua gráfica (escala 0 a 130)
    const totalIngressantesDocumentados = c1.n + oral.n;
    const menorNotaIngressanteDoc = oral.min !== null
      ? (c1.min !== null ? Math.min(c1.min, oral.min) : oral.min)
      : c1.min;

    return {
      curso: nomeCurso,
      campus: quotaRef.campus,
      turno: quotaRef.turno,
      modalidade: modId,
      modalidadeLabel: modMeta.label,
      modalidadeCurto: modMeta.curto,
      pontuacao: {
        final130: pt,
        objetiva120: Number(Number(escoreObjetivo120 || 0).toFixed(1)),
        redacao10: Number(Number(notaRedacao || 0).toFixed(1)),
        eliminadoRedacao
      },
      oficial2026: {
        vagasEdital2027: vagasEdital,
        vagasTotalCursoEdital: convCurso ? convCurso.vagasTotalEdital : null,
        vagasMigradasParaCota,
        vagasNaoPreenchidasNaCota,
        chamada1: c1,
        suplentes: supl,
        chamadaOral: oral,
        resumoCurso: convCurso ? convCurso.resumoCurso : null,
        totalQualificadosMod,
        totalIngressantesDocumentados,
        menorNotaIngressanteDoc
      },
      posicaoEstimada: {
        posModalidadeMin,
        posModalidadeMax,
        temEmpate: empatadosMod > 0,
        empatadosCount: empatadosMod,
        totalQualificadosMod,
        posListaEspera,
        totalSuplentesMod: supl.n
      },
      cenarios: {
        primeiraChamada: cenario1aChamada,
        chamadaOral: cenarioChamadaOral,
        listaEspera: cenarioListaEspera
      },
      transparencia: {
        dadosOficiais: [
          `Lista Definitiva de Classificados UFSM 2026 (1ª Chamada): ${c1.n} classificado(s) em ${modMeta.curto}.`,
          `Lista Definitiva de Suplentes UFSM 2026: ${supl.n} candidato(s) único(s) apto(s) à espera em ${modMeta.curto} (desduplicados por inscrição; ${convCurso ? convCurso.resumoCurso.suplentesUnicosCurso : 0} inscrições únicas no curso inteiro).`,
          `Classificados na Chamada Oral (Edital 012/2026 Retificado): ${oral.n} convocado(s) diretamente em ${modMeta.curto}${oral.nOutraMod > 0 ? ` e ${oral.nOutraMod} suplente(s) desta cota absorvido(s) por outra modalidade` : ""}.`,
          typeof vagasEdital === "number"
            ? `Quadro de Vagas do Edital UFSM 2027 (Anexo 1): ${vagasEdital} vaga(s) ofertada(s) em ${modMeta.curto} (${convCurso ? convCurso.vagasTotalEdital : "—"} vagas totais no curso).`
            : "Quadro de Vagas consultado a partir dos registros históricos."
        ],
        estimativasSistema: [
          "A pontuação do estudante na escala de 0 a 130 pts combina o desempenho objetivo (projetado ou somado em 120 questões) com a nota de Redação selecionada (0 a 10 pts).",
          "A posição estimada compara sua pontuação exclusivamente contra os candidatos de mesma modalidade e curso/campus em 2026, sem misturar modalidades distintas."
        ],
        limitacoes: [
          "As notas de corte e a rotatividade da lista de espera variam a cada edição conforme o nível de dificuldade das provas, número de inscritos por cota e desistências.",
          "Na Chamada Oral (Edital 012/2026), apenas suplentes que manifestam presença/habilitação concorrem às vagas remanescentes; por isso, eventuais convocações em ordens mais distantes não significam corte automático garantido.",
          "Os documentos analisados cobrem a 1ª Chamada Regular, a Lista Definitiva de Suplentes e a Chamada Oral (Edital 012/2026); eventuais cancelamentos ou convocações administrativas extraordinárias posteriores a esse edital não constam nos PDFs oficiais."
        ]
      }
    };
  }

  function syncBancoStats(stats) {
    if (!stats) return;
    return saveUnifiedState({ bancoStats: stats });
  }

  function syncMedtrackStats(stats) {
    if (!stats) return;
    return saveUnifiedState({ medtrackStats: stats });
  }

  function getCombinedStats() {
    const st = loadUnifiedState();
    const b = st.bancoStats || { respondidas: 0, acertos: 0, erros: 0 };
    const m = st.medtrackStats || { respondidas: 0, acertos: 0, erros: 0 };
    const respondidas = (b.respondidas || 0) + (m.respondidas || 0);
    const acertos = (b.acertos || 0) + (m.acertos || 0);
    const erros = (b.erros || 0) + (m.erros || 0);
    const aproveitamento = respondidas > 0 ? Math.round((acertos / respondidas) * 100) : 0;
    return { respondidas, acertos, erros, aproveitamento, banco: b, medtrack: m };
  }

  global.UFSMCore = {
    UNIFIED_KEY,
    MEDTRACK_KEY,
    BANCO_PERFIL_KEY,
    BANCO_PROGRESSO_KEY,
    EXAM_START_ISO,
    MODALIDADES_META,
    fmtPt,
    getCountdownParts,
    getCursosCatalog,
    getConvocacoesCatalog,
    listCourses,
    loadUnifiedState,
    saveUnifiedState,
    getCourseQuotaData,
    calcGoalPlan,
    estimarPontuacaoUFSM,
    analyzeAdmissionChances,
    syncBancoStats,
    syncMedtrackStats,
    getCombinedStats
  };
})(window);
