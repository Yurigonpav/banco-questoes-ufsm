/* ==========================================================================
   UFSMCore — Módulo Unificado de Estado, Cursos e Metas (Escala Real UFSM)
   Fórmula oficial (Edital UFSM 2027, item 10.2.3):
     Pontuação Final (0 a 130 pts) = Acertos P1 (0–40) + Acertos P2 (0–40)
                                   + Acertos P3 (0–40) + Redação (0–10)
   Cada questão objetiva vale 1,0 ponto. Redação vale de 0 a 10 pontos.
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
      modalidade: "AC",
      perfilMeta: "media", // "minimo" | "media" | "personalizada"
      metaPersonalizada: 108.5, // escala real 0–130 pts
      metaRedacao: 8.8, // 0 a 10 pontos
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

  function listCourses() {
    return Object.keys(getCursosCatalog()).sort((a, b) => a.localeCompare(b, "pt-BR"));
  }

  function loadUnifiedState() {
    const base = defaultUnified();
    const existing = safeRead(UNIFIED_KEY);
    if (existing) {
      const merged = { ...base, ...existing, bancoStats: { ...base.bancoStats, ...(existing.bancoStats || {}) } };
      if (!getCursosCatalog()[merged.curso]) merged.curso = "Medicina";
      if (!MODALIDADES_META[merged.modalidade]) merged.modalidade = "AC";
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
   * Retorna as notas REAIS do PDF (escala 0–130 pontos) para o curso e modalidade.
   */
  function getCourseQuotaData(cursoNome, modalidadeId) {
    const catalog = getCursosCatalog();
    const curso = catalog[cursoNome] ? cursoNome : "Medicina";
    const modId = MODALIDADES_META[modalidadeId] ? modalidadeId : "AC";
    const modMeta = MODALIDADES_META[modId];
    const courseMap = catalog[curso] || {};
    const exact = courseMap[modId] || null;

    if (exact) {
      const rMin = Number(exact.rawMin);
      const rMedia = Number(exact.rawMedia);
      const rMax = Number(exact.rawMax);
      const unico = exact.vagas === 1;
      const faixaSeguraMin = rMedia;
      const faixaSeguraMax = Math.min(130, Number((unico ? rMedia + 3.0 : Math.max(rMax, rMedia + 2.0)).toFixed(1)));
      return {
        curso,
        modalidade: modId,
        id: modId,
        label: modMeta.label,
        curto: modMeta.curto,
        hasExactData: true,
        tipoDado: unico ? "exato_unico" : "exato",
        vagas: exact.vagas,
        min: rMin,
        media: rMedia,
        max: rMax,
        rawMin: rMin,
        rawMedia: rMedia,
        rawMax: rMax,
        faixaSeguraMin,
        faixaSeguraMax,
        notaObservacao: unico
          ? `Apenas 1 classificado em 2026 (${fmtPt(rMin, 1)} pts). Recomenda-se mirar +3 pts de margem.`
          : `Notas reais da Lista Definitiva UFSM 2026 (${exact.vagas} classificados).`
      };
    }

    // Modalidade sem classificado registrado em 2026 para este curso: fallback transparente baseado em AC
    const refAC = courseMap.AC || Object.values(courseMap)[0] || { rawMin: 60, rawMedia: 68, rawMax: 75, vagas: 0 };
    const estMin = Math.max(20, Math.min(130, Number((refAC.rawMin * modMeta.fatorFallback).toFixed(1))));
    const estMedia = Math.max(estMin, Math.min(130, Number((refAC.rawMedia * modMeta.fatorFallback).toFixed(1))));
    const estMax = Math.min(130, Number((estMedia + 3.0).toFixed(1)));
    return {
      curso,
      modalidade: modId,
      id: modId,
      label: modMeta.label,
      curto: modMeta.curto,
      hasExactData: false,
      tipoDado: "estimado",
      vagas: 0,
      min: estMin,
      media: estMedia,
      max: estMax,
      rawMin: estMin,
      rawMedia: estMedia,
      rawMax: estMax,
      faixaSeguraMin: estMedia,
      faixaSeguraMax: estMax,
      notaObservacao: `Sem classificados nesta cota em 2026 para ${curso}. Estimativa proporcional à AC (${fmtPt(refAC.rawMin, 1)} a ${fmtPt(refAC.rawMax, 1)} pts).`
    };
  }

  /**
   * Fórmula Oficial UFSM (0 a 130 pontos):
   *   Pontuação Final = Acertos P1 (0–40) + Acertos P2 (0–40) + Acertos P3 (0–40) + Redação (0–10)
   *   Logo: Acertos Objetivos Necessários (de 120) = Pontuação Alvo - Nota de Redação.
   */
  function calcGoalPlan(override) {
    const base = loadUnifiedState();
    const prof = override ? { ...base, ...override } : base;
    const quota = getCourseQuotaData(prof.curso, prof.modalidade);
    const perfilMeta = prof.perfilMeta || "media";
    const notaRedacao = Math.max(3.0, Math.min(10.0, Number(prof.metaRedacao ?? 8.8)));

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
    listCourses,
    loadUnifiedState,
    saveUnifiedState,
    getCourseQuotaData,
    calcGoalPlan,
    syncBancoStats,
    syncMedtrackStats,
    getCombinedStats
  };
})(window);
