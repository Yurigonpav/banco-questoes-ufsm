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

  /* ------------------------------------------------------------------------
     ESTRUTURA OFICIAL POR ANO (PROVA, LIMITE DE TEMPO E ESCALA)
     - 2024–2026: P1 (40q · 3h), P2 (40q · 3h), P3 (40q · 5h c/ Redação) = 120q + Redação (0–10) = 130 pts
     - 2023 (Vestibular Extraordinário): P1 (56q · 4h), P2 (30q · 4h c/ Redação) = 86q (0–80) + Redação (0–20) = 100 pts
     - 2012–2013 (Provas Seletivas): PS1 (38q), PS2 (52q), PS3 (53q, sem LE) = 143q (sem dados de classificados nem conversão para 0–130)
     ------------------------------------------------------------------------ */
  function obterConfigAnoVestibular(ano) {
    const anoNum = Number(ano);
    if (anoNum === 2012 || anoNum === 2013) {
      return {
        ano: anoNum,
        semDadosClassificados: true,
        escalaMaxima: null,
        pesoObjetivaTotal: 143,
        pesoRedacaoTotal: 0,
        fatorRedacao: 0,
        notaMinimaRedacao: null,
        totalQuestoesCiclo: 143,
        provas: [
          { p: "1", esperado: 38, duracao: "3h · PS1 (30 comuns + 8 LE)", limiteSegundos: 3 * 3600, temRedacao: false, faixa: "1–38" },
          { p: "2", esperado: 52, duracao: "4h · PS2 (45 comuns + 7 LE)", limiteSegundos: 4 * 3600, temRedacao: false, faixa: "1–52" },
          { p: "3", esperado: 53, duracao: "4h · PS3 (sem LE)", limiteSegundos: 4 * 3600, temRedacao: false, faixa: "1–53" }
        ],
        rotuloIntegrado: "PS1 + PS2 + PS3",
        subtituloAno: `Vestibular UFSM ${anoNum}`,
        descricaoFormula: `Edição histórica UFSM ${anoNum} (143 questões objetivas): exibe apenas desempenho objetivo real, sem chance de aprovação e sem conversão para a escala de 0 a 130.`
      };
    }
    if (anoNum === 2023) {
      return {
        ano: 2023,
        semDadosClassificados: false,
        escalaMaxima: 100,
        pesoObjetivaTotal: 80,
        pesoRedacaoTotal: 20,
        fatorRedacao: 2, // nota 0–10 multiplicada por 2 -> 0–20 pts
        notaMinimaRedacao: 3.0,
        totalQuestoesCiclo: 86,
        provas: [
          { p: "1", esperado: 56, duracao: "4h (Manhã)", limiteSegundos: 4 * 3600, temRedacao: false, faixa: "1–56" },
          { p: "2", esperado: 30, duracao: "4h (Tarde · com Redação)", limiteSegundos: 4 * 3600, temRedacao: true, faixa: "1–30" }
        ],
        rotuloIntegrado: "P1 + P2",
        subtituloAno: "Vestibular Extraordinário UFSM 2023",
        descricaoFormula: "Fórmula 2023 (escala 0–100 pts): 86 questões objetivas valendo 80 pts ((acertos + anuladas) / 86 × 80) + Redação valendo 20 pts (nota 0–10 × 2; mínimo 3,0)."
      };
    }
    return {
      ano: anoNum || 2026,
      escalaMaxima: 130,
      pesoObjetivaTotal: 120,
      pesoRedacaoTotal: 10,
      fatorRedacao: 1,
      notaMinimaRedacao: 3.0,
      totalQuestoesCiclo: 120,
      provas: [
        { p: "1", esperado: 40, duracao: "3h de duração", limiteSegundos: 3 * 3600, temRedacao: false, faixa: "1–40" },
        { p: "2", esperado: 40, duracao: "3h de duração", limiteSegundos: 3 * 3600, temRedacao: false, faixa: "1–40" },
        { p: "3", esperado: 40, duracao: "5h (com Redação)", limiteSegundos: 5 * 3600, temRedacao: true, faixa: "1–40" }
      ],
      rotuloIntegrado: "P1 + P2 + P3",
      subtituloAno: `Vestibular UFSM ${anoNum || 2026}`,
      descricaoFormula: "Fórmula Oficial (escala 0–130 pts): Acertos Objetivos (0–120, 1,0 pt/questão) + Redação (0–10 pts; mínimo 3,0)."
    };
  }

  /**
   * Verifica se um simulado legado ou ciclo representa um vestibular completo.
   */
  function ehSimuladoCompleto(sim) {
    if (!sim || typeof sim !== "object") return false;
    if (sim.ehCiclo) return sim.status === "concluido";
    const cfg = obterConfigAnoVestibular(sim.ano);
    const totalQ = (Number(sim.totalValidas) || 0) + (Number(sim.anuladas) || 0);
    const ehIntegrado = Boolean(sim.integrado) || String(sim.prova || "").includes("+");
    return ehIntegrado && totalQ >= cfg.totalQuestoesCiclo;
  }

  /* ------------------------------------------------------------------------
     FÓRMULA OFICIAL ÚNICA DE PONTUAÇÃO (SEM PROJEÇÃO DE PROVA PARCIAL)
     - Ciclo completo 2024–2026: Acertos reais (0–120) + Redação (0–10) = 0–130 pts
     - Ciclo completo 2023: (Acertos reais / 86 × 80) + (Redação × 2) = 0–100 pts
     - Prova avulsa / parcial: NUNCA projeta para 120/130; retorna apenas acertos reais.
     ------------------------------------------------------------------------ */
  const FORMULA_UFSM_OFICIAL = {
    pesoQuestaoObjetiva: 1.0,
    totalQuestoesObjetivas: 120,
    notaMinimaRedacao: 3.0,
    notaMaximaRedacao: 10.0,
    notaMaximaTotal: 130.0,
    descricao: "Pontuação Final (0–130 pts) = Acertos Objetivos reais (0–120, peso 1,0 pt/questão) + Redação (0–10 pts; mínimo 3,0).",
    calcularPontuacao({
      acertos = 0,
      totalValidas = 40,
      anuladas = 0,
      notaRedacao = null,
      pularRedacao = false,
      integrado120 = false,
      cicloCompleto = false,
      anoProva = null
    } = {}) {
      const cfg = obterConfigAnoVestibular(anoProva || 2026);
      const totalQuestoesProva = totalValidas + anuladas;
      const aproveitamentoValidoPct = totalValidas > 0
        ? Math.round((acertos / totalValidas) * 1000) / 10
        : 0;
      const pontosBrutosReais = acertos + anuladas;
      const completo = Boolean(
        cicloCompleto ||
        (integrado120 && totalQuestoesProva >= cfg.totalQuestoesCiclo)
      );

      // Anos históricos sem dados de classificados (2012/2013): NUNCA converter para 0–130!
      if (cfg.semDadosClassificados) {
        return {
          acertos,
          totalValidas,
          anuladas,
          totalQuestoesProva,
          aproveitamentoValidoPct,
          ehParcial: !completo,
          semDadosClassificados: true,
          escalaMaxima: null,
          escoreObjetivoReal: pontosBrutosReais,
          escoreObjetivoEscala: null,
          escoreObjetivo120: null,
          notaRedacao: null,
          escoreFinalEscala: null,
          escoreFinal130: null,
          apenasObjetiva: true,
          eliminadoRedacao: false,
          metodo: "historico_sem_classificados",
          descricaoMetodo: `Resultado real UFSM ${cfg.ano}: ${acertos}/${totalValidas} questões válidas (${fmtPt(aproveitamentoValidoPct, 1)}%)${anuladas > 0 ? ` + ${anuladas} anulada(s)` : ""}. Sem dados de classificados e sem conversão para 0–130.`
        };
      }

      // Prova avulsa ou parcial: NUNCA projetar para 120 ou 130!
      if (!completo) {
        return {
          acertos,
          totalValidas,
          anuladas,
          totalQuestoesProva,
          aproveitamentoValidoPct,
          ehParcial: true,
          escalaMaxima: cfg.escalaMaxima,
          escoreObjetivoReal: pontosBrutosReais,
          escoreObjetivo120: null,
          notaRedacao: null,
          escoreFinalEscala: null,
          escoreFinal130: null,
          apenasObjetiva: true,
          eliminadoRedacao: false,
          metodo: "parcial_sem_projecao",
          descricaoMetodo: `Resultado real da prova: ${acertos}/${totalValidas} questões válidas (${fmtPt(aproveitamentoValidoPct, 1)}%)${anuladas > 0 ? ` + ${anuladas} anulada(s)` : ""}. Sem projeção para o vestibular completo.`
        };
      }

      // Ciclo completo (2023 usa fórmula de 100 pts; 2024–2026 usa 130 pts)
      const is2023 = Number(anoProva) === 2023;
      const escoreObjetivoEscala = is2023
        ? Number(((pontosBrutosReais / cfg.totalQuestoesCiclo) * cfg.pesoObjetivaTotal).toFixed(2))
        : Number((pontosBrutosReais * this.pesoQuestaoObjetiva).toFixed(2));
      const metodo = is2023 ? "formula_real_2023_100pts" : "soma_direta_120q";
      const descricaoMetodo = is2023
        ? `Fórmula real UFSM 2023 (86 questões → 80 pts): ${pontosBrutosReais}/86 = ${fmtPt(escoreObjetivoEscala, 2)}/80 pts objetivos.`
        : (anuladas > 0
            ? `Cálculo oficial direto sobre 120 questões: ${acertos} acertos válidos + ${anuladas} ponto(s) de questão anulada (item 10.1.6 do Edital) = ${fmtPt(escoreObjetivoEscala, 1)}/120 pts.`
            : `Cálculo oficial direto sobre as 120 questões objetivas (P1 + P2 + P3): ${acertos}/120 pts.`);

      if (pularRedacao || notaRedacao === null || notaRedacao === undefined || isNaN(notaRedacao)) {
        return {
          acertos,
          totalValidas,
          anuladas,
          totalQuestoesProva,
          aproveitamentoValidoPct,
          ehParcial: false,
          escalaMaxima: cfg.escalaMaxima,
          escoreObjetivoReal: pontosBrutosReais,
          escoreObjetivoEscala,
          escoreObjetivo120: is2023 ? null : escoreObjetivoEscala,
          notaRedacao: null,
          escoreFinalEscala: null,
          escoreFinal130: null,
          apenasObjetiva: true,
          eliminadoRedacao: false,
          metodo,
          descricaoMetodo
        };
      }

      const red = Math.max(0, Math.min(this.notaMaximaRedacao, Number(notaRedacao)));
      const redNaEscala = Number((red * cfg.fatorRedacao).toFixed(2));
      const escoreFinalEscala = Number(Math.min(cfg.escalaMaxima, escoreObjetivoEscala + redNaEscala).toFixed(2));
      const eliminadoRedacao = red < this.notaMinimaRedacao;

      return {
        acertos,
        totalValidas,
        anuladas,
        totalQuestoesProva,
        aproveitamentoValidoPct,
        ehParcial: false,
        escalaMaxima: cfg.escalaMaxima,
        escoreObjetivoReal: pontosBrutosReais,
        escoreObjetivoEscala,
        escoreObjetivo120: is2023 ? null : escoreObjetivoEscala,
        notaRedacao: red,
        notaRedacaoNaEscala: redNaEscala,
        escoreFinalEscala,
        escoreFinal130: is2023 ? null : escoreFinalEscala,
        apenasObjetiva: false,
        eliminadoRedacao,
        metodo,
        descricaoMetodo
      };
    }
  };

  /**
   * Calcula quanto falta no Ciclo de Vestibular parcial para alcançar o corte do MESMO ano.
   * Sem projeção de nota: calcula exatamente quantos acertos faltam nas questões restantes.
   */
  function calcularMetaRestanteCiclo({
    ano = 2026,
    curso = null,
    modalidade = null,
    acertosAtuais = 0,
    anuladasAtuais = 0,
    questoesFeitas = 0,
    notaRedacaoEstimada = 8.0
  } = {}) {
    const st = loadUnifiedState();
    const hist = getHistoricoCatalog();
    const nomeCurso = curso && (hist.porCurso?.[curso] || getCursosCatalog()[curso]) ? curso : st.curso;
    const modId = modalidade && MODALIDADES_META[modalidade] ? modalidade : st.modalidade;
    const cfg = obterConfigAnoVestibular(ano);
    if (cfg.semDadosClassificados) {
      return {
        ano: cfg.ano,
        curso: nomeCurso,
        modalidade: modId,
        escalaMaxima: null,
        semDadosClassificados: true,
        disponivel: false,
        corteAno: null,
        notaRedacaoEstimada: null,
        pontosAtuaisObj: acertosAtuais + anuladasAtuais,
        questoesFeitas,
        questoesRestantes: Math.max(0, cfg.totalQuestoesCiclo - questoesFeitas),
        totalQuestoesCiclo: cfg.totalQuestoesCiclo,
        faltamAcertos: null,
        pctNecessarioRestante: null,
        jaAtingiu: false,
        impossivel: false
      };
    }
    const anoStr = String(cfg.ano);
    const regAno = hist.porCurso?.[nomeCurso]?.[anoStr]?.[modId] || null;
    const disponivel = Boolean(regAno && regAno.disponivel && typeof regAno.nota_ultimo_classificado === "number");

    const questoesRestantes = Math.max(0, cfg.totalQuestoesCiclo - questoesFeitas);
    const pontosAtuaisObj = acertosAtuais + anuladasAtuais;
    const redEst = Math.max(0, Math.min(10, Number(notaRedacaoEstimada ?? st.metaRedacao ?? 8.0)));

    if (!disponivel) {
      return {
        ano: cfg.ano,
        curso: nomeCurso,
        modalidade: modId,
        escalaMaxima: cfg.escalaMaxima,
        disponivel: false,
        corteAno: null,
        notaRedacaoEstimada: redEst,
        pontosAtuaisObj,
        questoesFeitas,
        questoesRestantes,
        totalQuestoesCiclo: cfg.totalQuestoesCiclo,
        faltamAcertos: null,
        pctNecessarioRestante: null,
        jaAtingiu: false,
        impossivel: false
      };
    }

    const corteAno = Number(regAno.nota_ultimo_classificado);
    const primeiroAno = Number(regAno.nota_primeiro_classificado);
    let acertosTotaisNecessarios = 0;

    if (cfg.ano === 2023) {
      const redEscala20 = redEst * cfg.fatorRedacao;
      const objNec80 = Math.max(0, corteAno - redEscala20);
      acertosTotaisNecessarios = Math.ceil((objNec80 / cfg.pesoObjetivaTotal) * cfg.totalQuestoesCiclo - 1e-6);
    } else {
      const objNec120 = Math.max(0, corteAno - redEst);
      acertosTotaisNecessarios = Math.ceil(objNec120 - 1e-6);
    }

    const faltamAcertos = Math.max(0, acertosTotaisNecessarios - pontosAtuaisObj);
    const jaAtingiu = faltamAcertos === 0;
    const impossivel = faltamAcertos > questoesRestantes;
    const pctNecessarioRestante = questoesRestantes > 0
      ? Number(((faltamAcertos / questoesRestantes) * 100).toFixed(1))
      : null;

    return {
      ano: cfg.ano,
      curso: nomeCurso,
      modalidade: modId,
      escalaMaxima: cfg.escalaMaxima,
      disponivel: true,
      vagas: regAno.vagas,
      corteAno,
      primeiroAno,
      notaRedacaoEstimada: redEst,
      pontosAtuaisObj,
      questoesFeitas,
      questoesRestantes,
      totalQuestoesCiclo: cfg.totalQuestoesCiclo,
      acertosTotaisNecessarios,
      faltamAcertos,
      pctNecessarioRestante,
      jaAtingiu,
      impossivel
    };
  }

  function validarNotaRedacao(valorBruto) {
    const txt = String(valorBruto ?? "").trim().replace(",", ".");
    if (!txt) {
      return { ok: false, erro: "Informe uma nota de redação entre 0 e 10 (ou clique em 'Pular redação')." };
    }
    if (!/^-?\d+(\.\d+)?$/.test(txt)) {
      return { ok: false, erro: "Digite um número válido entre 0,0 e 10,0 (ex.: 7,5)." };
    }
    const num = Number(txt);
    if (!Number.isFinite(num) || num < 0 || num > FORMULA_UFSM_OFICIAL.notaMaximaRedacao) {
      return { ok: false, erro: `A nota de redação deve estar entre 0,0 e ${fmtPt(FORMULA_UFSM_OFICIAL.notaMaximaRedacao, 1)}.` };
    }
    return { ok: true, valor: Number(num.toFixed(2)) };
  }

  const FAIXAS_CHANCE_CRITERIO = [
    { id: "alta",        rotulo: "Alta",        tom: "green", regra: "≥ +3,0 pts acima da nota de corte" },
    { id: "media",       rotulo: "Média",       tom: "amber", regra: "entre -2,0 pts e +2,9 pts em relação à nota de corte" },
    { id: "baixa",       rotulo: "Baixa",       tom: "amber", regra: "entre -2,1 pts e -8,0 pts abaixo da nota de corte" },
    { id: "muito_baixa", rotulo: "Muito baixa", tom: "rose",  regra: "mais de 8,0 pts abaixo da nota de corte" }
  ];

  function classificarFaixaChance({ diffPontos = 0, eliminadoRedacao = false } = {}) {
    if (eliminadoRedacao) {
      return {
        id: "eliminado",
        rotulo: "Eliminado (Redação < 3,0)",
        tom: "rose",
        regra: "Redação inferior a 3,0 elimina o candidato independente da nota objetiva (item 10.2.5.1 do Edital)."
      };
    }
    if (diffPontos >= 3.0) return FAIXAS_CHANCE_CRITERIO[0];
    if (diffPontos >= -2.0) return FAIXAS_CHANCE_CRITERIO[1];
    if (diffPontos >= -8.0) return FAIXAS_CHANCE_CRITERIO[2];
    return FAIXAS_CHANCE_CRITERIO[3];
  }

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

  function getHistoricoCatalog() {
    if (global.UFSM_CLASSIFICADOS_HISTORICO && global.UFSM_CLASSIFICADOS_HISTORICO.porCurso) {
      return global.UFSM_CLASSIFICADOS_HISTORICO;
    }
    // Fallback compatível caso apenas UFSM_CURSOS_2026 esteja carregado
    const c26 = getCursosCatalog();
    const porCurso = {};
    Object.keys(c26).forEach((curso) => {
      porCurso[curso] = { "2026": {} };
      Object.keys(MODALIDADES_META).forEach((mod) => {
        const d = c26[curso][mod];
        porCurso[curso]["2026"][mod] = d
          ? {
              disponivel: true,
              vagas: d.vagas,
              nota_ultimo_classificado: d.rawMin,
              nota_primeiro_classificado: d.rawMax,
              escala_maxima: 130,
              cota_original: mod
            }
          : {
              disponivel: false,
              vagas: "indisponível",
              nota_ultimo_classificado: "indisponível",
              nota_primeiro_classificado: "indisponível",
              escala_maxima: 130,
              cota_original: "indisponível"
            };
      });
    });
    return {
      metadata: {
        anos: [2026],
        escalas: { "2026": { escala_maxima: 130, escala_diferente: false, rotulo: "Vestibular UFSM 2026 (escala 0–130)" } }
      },
      porCurso
    };
  }

  function listCourses() {
    const hist = getHistoricoCatalog();
    const set = new Set([...Object.keys(getCursosCatalog()), ...Object.keys(hist.porCurso || {})]);
    return [...set].sort((a, b) => a.localeCompare(b, "pt-BR"));
  }

  function loadUnifiedState() {
    const base = defaultUnified();
    const existing = safeRead(UNIFIED_KEY);
    if (existing) {
      const merged = { ...base, ...existing, bancoStats: { ...base.bancoStats, ...(existing.bancoStats || {}) } };
      const hist = getHistoricoCatalog();
      if (!getCursosCatalog()[merged.curso] && !(hist.porCurso && hist.porCurso[merged.curso])) merged.curso = "Medicina";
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
    const hist = getHistoricoCatalog();
    const convocCatalog = getConvocacoesCatalog();
    const temCurso26 = Boolean(catalog[cursoNome]);
    const temCursoHist = Boolean(hist.porCurso && hist.porCurso[cursoNome]);
    const curso = (temCurso26 || temCursoHist) ? cursoNome : "Medicina";
    const modId = MODALIDADES_META[modalidadeId] ? modalidadeId : "LB_PPI";
    const modMeta = MODALIDADES_META[modId];
    const courseMap = catalog[curso] || {};
    let exact = courseMap[modId] || null;
    if (!exact && hist.porCurso && hist.porCurso[curso]) {
      const anosDesc = [...(hist.metadata?.anos || [2026, 2025, 2024, 2023])].sort((a, b) => b - a);
      for (const a of anosDesc) {
        const reg = hist.porCurso[curso][String(a)]?.[modId];
        if (reg && reg.disponivel) {
          const esc = reg.escala_maxima || 130;
          const fator = 130 / esc;
          const rMin = Number((reg.nota_ultimo_classificado * fator).toFixed(1));
          const rMax = Number((reg.nota_primeiro_classificado * fator).toFixed(1));
          exact = { vagas: reg.vagas, rawMin: rMin, rawMedia: Number(((rMin + rMax) / 2).toFixed(2)), rawMax: rMax };
          break;
        }
      }
    }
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
   * Estima a Pontuação Oficial UFSM (0 a 130 pts) delegando à FORMULA_UFSM_OFICIAL.
   */
  function estimarPontuacaoUFSM({
    acertos = 0,
    totalValidas = 40,
    anuladas = 0,
    notaRedacao = null,
    pularRedacao = false,
    integrado120 = false,
    cicloCompleto = false,
    anoProva = null
  }) {
    const st = loadUnifiedState();
    const redEfetiva = pularRedacao
      ? null
      : (notaRedacao !== null && notaRedacao !== undefined && !isNaN(notaRedacao)
          ? Number(notaRedacao)
          : Number(st.metaRedacao ?? 8.0));

    return FORMULA_UFSM_OFICIAL.calcularPontuacao({
      acertos,
      totalValidas,
      anuladas,
      notaRedacao: redEfetiva,
      pularRedacao,
      integrado120,
      cicloCompleto,
      anoProva
    });
  }

  /**
   * Calcula a perspectiva histórica de aprovação cruzando todos os anos disponíveis (2023–2026).
   * Regra de escalas:
   *  - 2024, 2025 e 2026: escala máxima 130 pts
   *  - 2023 (Vestibular Extraordinário): escala máxima 100 pts (comparado na escala de 100 pts e via % da nota máxima)
   */
  function analisarChancesHistoricas({
    curso = null,
    modalidade = null,
    anoReferencia = "todos",
    escoreFinal130 = null,
    escoreFinalEscala = null,
    escalaMaximaOrigem = 130,
    escoreObjetivo120 = 0,
    notaRedacao = null,
    pularRedacao = false,
    eliminadoRedacao = false
  } = {}) {
    const st = loadUnifiedState();
    const hist = getHistoricoCatalog();
    const nomeCurso = curso && (hist.porCurso?.[curso] || getCursosCatalog()[curso]) ? curso : st.curso;
    const modId = modalidade && MODALIDADES_META[modalidade] ? modalidade : st.modalidade;
    const modMeta = MODALIDADES_META[modId];

    const anosTodos = [...(hist.metadata?.anos || [2023, 2024, 2025, 2026])].map(Number).sort((a, b) => a - b);
    const escalasMeta = hist.metadata?.escalas || {};
    const cursoHist = (hist.porCurso && hist.porCurso[nomeCurso]) || {};

    const notaBruta = escoreFinalEscala !== null && escoreFinalEscala !== undefined && !isNaN(escoreFinalEscala)
      ? Number(escoreFinalEscala)
      : (escoreFinal130 !== null && escoreFinal130 !== undefined && !isNaN(escoreFinal130) ? Number(escoreFinal130) : null);
    const escalaBase = Number(escalaMaximaOrigem) > 0 ? Number(escalaMaximaOrigem) : FORMULA_UFSM_OFICIAL.notaMaximaTotal;
    const temNotaFinal = !pularRedacao && notaBruta !== null;
    const notaNaEscalaBase = temNotaFinal ? Number(notaBruta.toFixed(2)) : null;
    const pctAluno = temNotaFinal ? Number(((notaNaEscalaBase / escalaBase) * 100).toFixed(2)) : null;
    const nota130 = temNotaFinal
      ? (escalaBase === 130 ? notaNaEscalaBase : Number(((pctAluno / 100) * 130).toFixed(2)))
      : null;

    const porAnoCompleto = anosTodos.map((ano) => {
      const escInfo = escalasMeta[String(ano)] || { escala_maxima: ano === 2023 ? 100 : 130, escala_diferente: ano === 2023 };
      const escalaMaxima = Number(escInfo.escala_maxima || (ano === 2023 ? 100 : 130));
      const escalaDiferente = Boolean(escInfo.escala_diferente || ano === 2023);
      const reg = cursoHist[String(ano)]?.[modId] || null;
      const disponivel = Boolean(reg && reg.disponivel && typeof reg.nota_ultimo_classificado === "number");

      if (!disponivel) {
        return {
          ano,
          escalaMaxima,
          escalaDiferente,
          disponivel: false,
          vagas: "indisponível",
          notaUltimo: "indisponível",
          notaPrimeiro: "indisponível",
          cortePct: null,
          primeiroPct: null,
          notaAlunoNaEscala: temNotaFinal ? Number(((pctAluno / 100) * escalaMaxima).toFixed(2)) : null,
          pctAluno,
          diffEscala: null,
          diffEquiv130: null,
          diffPct: null,
          passou: null,
          faixa: null
        };
      }

      const corte = Number(reg.nota_ultimo_classificado);
      const primeiro = Number(reg.nota_primeiro_classificado);
      const cortePct = Number(((corte / escalaMaxima) * 100).toFixed(2));
      const primeiroPct = Number(((primeiro / escalaMaxima) * 100).toFixed(2));

      let notaAlunoNaEscala = null;
      let diffEscala = null;
      let diffEquiv130 = null;
      let diffPct = null;
      let passou = null;
      let faixa = null;
      let acertosEquiv120 = null;

      if (temNotaFinal) {
        notaAlunoNaEscala = Number(((pctAluno / 100) * escalaMaxima).toFixed(2));
        diffEscala = Number((notaAlunoNaEscala - corte).toFixed(2));
        diffEquiv130 = Number((((notaAlunoNaEscala - corte) / escalaMaxima) * FORMULA_UFSM_OFICIAL.notaMaximaTotal).toFixed(2));
        diffPct = Number((pctAluno - cortePct).toFixed(2));
        passou = !eliminadoRedacao && notaAlunoNaEscala >= corte - 1e-6;
        const diffParaFaixa = String(anoReferencia) === String(ano) ? diffEscala : diffEquiv130;
        faixa = classificarFaixaChance({ diffPontos: diffParaFaixa, eliminadoRedacao });
        acertosEquiv120 = diffEquiv130 < 0 ? Math.ceil(Math.abs(diffEquiv130) - 1e-6) : 0;
      }

      return {
        ano,
        escalaMaxima,
        escalaDiferente,
        cotaOriginal: reg.cota_original || modId,
        disponivel: true,
        vagas: reg.vagas,
        notaUltimo: corte,
        notaPrimeiro: primeiro,
        cortePct,
        primeiroPct,
        notaAlunoNaEscala,
        pctAluno,
        diffEscala,
        diffEquiv130,
        diffPct,
        acertosEquiv120,
        passou,
        faixa
      };
    });

    const filtroAno = anoReferencia && anoReferencia !== "todos" ? Number(anoReferencia) : null;
    const porAnoExibido = filtroAno
      ? porAnoCompleto.filter((item) => item.ano === filtroAno)
      : porAnoCompleto;

    const disponiveisExibidos = porAnoExibido.filter((x) => x.disponivel);
    const disponiveisHistorico = porAnoCompleto.filter((x) => x.disponivel);

    const anosDisponiveisCount = disponiveisExibidos.length;
    const anosAprovadoCount = temNotaFinal ? disponiveisExibidos.filter((x) => x.passou).length : null;

    const mediaCortePct = anosDisponiveisCount > 0
      ? Number((disponiveisExibidos.reduce((acc, x) => acc + x.cortePct, 0) / anosDisponiveisCount).toFixed(2))
      : null;

    // Se apenas 1 ano selecionado, mostra média na escala daquele ano; se vários, na escala padrão 130 (e em %)
    const escalaRefResumo = filtroAno && disponiveisExibidos[0]
      ? disponiveisExibidos[0].escalaMaxima
      : FORMULA_UFSM_OFICIAL.notaMaximaTotal;

    const mediaCortePtsRef = mediaCortePct !== null
      ? Number(((mediaCortePct / 100) * escalaRefResumo).toFixed(2))
      : null;

    const notaAlunoResumoRef = temNotaFinal
      ? Number(((pctAluno / 100) * escalaRefResumo).toFixed(2))
      : null;

    const margemMediaPct = (temNotaFinal && mediaCortePct !== null)
      ? Number((pctAluno - mediaCortePct).toFixed(2))
      : null;

    const margemMediaPtsRef = (temNotaFinal && mediaCortePtsRef !== null)
      ? Number((notaAlunoResumoRef - mediaCortePtsRef).toFixed(2))
      : null;

    const margemMediaPts130 = (temNotaFinal && mediaCortePct !== null)
      ? Number((nota130 - (mediaCortePct / 100) * FORMULA_UFSM_OFICIAL.notaMaximaTotal).toFixed(2))
      : null;

    // Tendência calculada em percentual da nota máxima ao longo dos anos disponíveis
    let tendencia = {
      status: "indisponivel",
      rotulo: "Dados insuficientes",
      tom: "neutral",
      inclinacaoPctAno: null,
      descricao: "Menos de 2 anos disponíveis para calcular tendência nesta cota."
    };

    if (disponiveisHistorico.length >= 2) {
      const n = disponiveisHistorico.length;
      const xs = disponiveisHistorico.map((d) => d.ano);
      const ys = disponiveisHistorico.map((d) => d.cortePct);
      const xMed = xs.reduce((a, b) => a + b, 0) / n;
      const yMed = ys.reduce((a, b) => a + b, 0) / n;
      let num = 0;
      let den = 0;
      for (let i = 0; i < n; i++) {
        num += (xs[i] - xMed) * (ys[i] - yMed);
        den += (xs[i] - xMed) * (xs[i] - xMed);
      }
      const slope = den > 0 ? num / den : 0;
      const deltaExtremos = ys[n - 1] - ys[0];
      const inclinacao = Number(slope.toFixed(2));
      if (slope > 0.8 || (n === 2 && deltaExtremos > 1.5)) {
        tendencia = {
          status: "subindo",
          rotulo: "Subindo",
          tom: "rose",
          inclinacaoPctAno: inclinacao,
          descricao: `Nota de corte em alta (+${fmtPt(Math.abs(inclinacao), 1)} p.p./ano em % da nota máxima, de ${disponiveisHistorico[0].ano} a ${disponiveisHistorico[n - 1].ano}).`
        };
      } else if (slope < -0.8 || (n === 2 && deltaExtremos < -1.5)) {
        tendencia = {
          status: "caindo",
          rotulo: "Caindo",
          tom: "green",
          inclinacaoPctAno: inclinacao,
          descricao: `Nota de corte em queda (-${fmtPt(Math.abs(inclinacao), 1)} p.p./ano em % da nota máxima, de ${disponiveisHistorico[0].ano} a ${disponiveisHistorico[n - 1].ano}).`
        };
      } else {
        tendencia = {
          status: "estavel",
          rotulo: "Estável",
          tom: "amber",
          inclinacaoPctAno: inclinacao,
          descricao: `Nota de corte relativamente estável entre ${disponiveisHistorico[0].ano} e ${disponiveisHistorico[n - 1].ano} (${inclinacao >= 0 ? "+" : ""}${fmtPt(inclinacao, 1)} p.p./ano).`
        };
      }
    }

    let faixaGeral = null;
    if (temNotaFinal) {
      if (eliminadoRedacao) {
        faixaGeral = classificarFaixaChance({ diffPontos: 0, eliminadoRedacao: true });
      } else if (margemMediaPtsRef !== null) {
        faixaGeral = classificarFaixaChance({ diffPontos: margemMediaPtsRef, eliminadoRedacao: false });
      }
    }

    const inclui2023 = porAnoExibido.some((x) => x.ano === 2023 && x.disponivel);
    const explicacaoUmaFrase = temNotaFinal
      ? (eliminadoRedacao
          ? "Sua nota objetiva foi somada à Redação, mas a pontuação inferior a 3,0 na Redação elimina o candidato segundo o Edital UFSM."
          : `Sua pontuação real do ciclo completo (${fmtPt(notaNaEscalaBase, 1)}/${escalaBase} pts, ou ${fmtPt(pctAluno, 1)}%) foi comparada com a nota do último classificado do ano de referência.`)
      : "Redação pendente ou pulada: informe a nota da redação para calcular a pontuação final do ciclo completo.";

    return {
      curso: nomeCurso,
      modalidade: modId,
      modalidadeLabel: modMeta.label,
      modalidadeCurto: modMeta.curto,
      anoReferencia: filtroAno ? String(filtroAno) : "todos",
      anosTodos,
      pularRedacao: !temNotaFinal,
      notaFinal130: nota130,
      escoreObjetivo120: Number(Number(escoreObjetivo120 || 0).toFixed(1)),
      notaRedacao: notaRedacao !== null && notaRedacao !== undefined ? Number(Number(notaRedacao).toFixed(1)) : null,
      pctAluno,
      eliminadoRedacao: Boolean(eliminadoRedacao),
      porAno: porAnoExibido,
      inclui2023,
      notaEscala2023: inclui2023
        ? "* 2023 (Vestibular Extraordinário) teve escala máxima de 100 pts (escala diferente de 2024–2026, que usam 130 pts); média e tendência foram calculadas em % da nota máxima."
        : null,
      visaoGeral: {
        anosDisponiveisCount,
        anosAprovadoCount,
        escalaRefResumo,
        mediaCortePct,
        mediaCortePtsRef,
        notaAlunoResumoRef,
        margemMediaPct,
        margemMediaPtsRef,
        margemMediaPts130,
        tendencia,
        faixaGeral
      },
      criteriosFaixas: FAIXAS_CHANCE_CRITERIO,
      explicacaoUmaFrase,
      avisoEstimativa: "Aviso: esta análise é apenas uma estimativa baseada em edições anteriores do vestibular da UFSM — não representa garantia de aprovação."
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

    const abaixoDeTodosMod = totalQualificadosMod > 0 && acimaMod >= totalQualificadosMod && empatadosMod === 0;
    const posModalidadeMin = totalQualificadosMod > 0 && !abaixoDeTodosMod ? acimaMod + 1 : null;
    const posModalidadeMax = totalQualificadosMod > 0 && !abaixoDeTodosMod ? acimaMod + empatadosMod + 1 : null;

    // Posição específica dentro da Lista de Espera (caso abaixo da 1ª chamada)
    let acimaSupl = 0;
    let empatadosSupl = 0;
    notasSupl.forEach((n) => {
      if (n > pt + 1e-6) acimaSupl++;
      else if (Math.abs(n - pt) <= 1e-6) empatadosSupl++;
    });
    const abaixoDeTodosSupl = notasSupl.length > 0 && acimaSupl >= notasSupl.length && empatadosSupl === 0;
    const posListaEspera = notasSupl.length > 0 && !abaixoDeTodosSupl ? acimaSupl + 1 : null;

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
        selo: faltaMin <= 4.0 ? "Próximo ao corte da 1ª Chamada" : (faltaMin > 8.0 ? "Muito abaixo do corte da 1ª Chamada 2026" : "Abaixo do corte da 1ª Chamada 2026"),
        resumo: `Faltam ${fmtPt(faltaMin, 1)} pt(s) — o que equivale a +${acertosFaltam} acerto(s) a mais numa prova de 120 questões — para alcançar a nota mínima da 1ª Chamada de 2026 em ${modMeta.curto} (${fmtPt(c1.min, 1)} pts).`,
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
    } else if (!abaixoDeTodosSupl && pt >= supl.min - 1e-6) {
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
      const acertosFaltaEspera = Math.ceil(faltaEspera - 1e-6);
      const nivelTexto = faltaEspera > 8.0 ? "muito abaixo" : "abaixo";
      cenarioListaEspera = {
        status: "abaixo_lista_espera",
        tom: "rose",
        selo: `Abaixo de todos os ${supl.n} suplentes de 2026`,
        resumo: `Sua nota está ${nivelTexto} da menor pontuação registrada na lista de espera de ${modMeta.curto} em 2026 (${fmtPt(supl.min, 1)} pts): faltam ${fmtPt(faltaEspera, 1)} pt(s), o que equivale a +${acertosFaltaEspera} acerto(s) a mais numa prova de 120 questões.`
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
        abaixoDeTodosMod,
        abaixoDeTodosSupl,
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

  /* ------------------------------------------------------------------------
     MÉTRICAS DO RANKING (fonte única, usada pelo banco e pelas trilhas)
     - acertos/respondidas: banco de questões + trilhas (igual ao Perfil)
     - trilhas_concluidas: trilhas concluídas ou com domínio confirmado
     - ofensiva_*: sequência atual de dias estudando (já considera quebra)
     ------------------------------------------------------------------------ */
  const STREAK_KEY = "banco_ufsm_streak_v1";

  function dataLocalISO(offsetDias = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDias);
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const dia = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${m}-${dia}`;
  }

  function diferencaDiasISO(isoAntigo, isoRecente) {
    if (!isoAntigo || !isoRecente) return 999;
    const [a1, m1, d1] = String(isoAntigo).split("-").map(Number);
    const [a2, m2, d2] = String(isoRecente).split("-").map(Number);
    const t1 = new Date(a1, m1 - 1, d1).getTime();
    const t2 = new Date(a2, m2 - 1, d2).getTime();
    if (isNaN(t1) || isNaN(t2)) return 999;
    return Math.round((t2 - t1) / 86400000);
  }

  function inteiroNaoNegativo(v) {
    const n = Math.floor(Number(v) || 0);
    return n > 0 ? n : 0;
  }

  /** Ofensiva "viva": zera se o aluno ficou mais de 1 dia sem estudar (respeitando escudos). */
  function calcularOfensivaEfetiva(streak) {
    const st = streak && typeof streak === "object" ? streak : {};
    const atual = inteiroNaoNegativo(st.atual);
    const recorde = Math.max(atual, inteiroNaoNegativo(st.maior));
    const ultimoDia = /^\d{4}-\d{2}-\d{2}$/.test(String(st.ultimoDia || "")) ? String(st.ultimoDia) : null;
    const escudos = inteiroNaoNegativo(st.escudos);
    let efetiva = 0;
    if (ultimoDia && atual > 0) {
      const diff = diferencaDiasISO(ultimoDia, dataLocalISO());
      if (diff <= 1 || (diff === 2 && escudos > 0)) efetiva = atual;
    }
    return { atual: efetiva, recorde, ultimoDia, escudos };
  }

  function escolherStreakMaisRecente(a, b) {
    const sa = a && typeof a === "object" ? a : null;
    const sb = b && typeof b === "object" ? b : null;
    if (!sa) return sb;
    if (!sb) return sa;
    const da = String(sa.ultimoDia || "");
    const db = String(sb.ultimoDia || "");
    if (da !== db) return da > db ? sa : sb;
    return (Number(sa.atual) || 0) >= (Number(sb.atual) || 0) ? sa : sb;
  }

  function calcularMetricasRanking(dados) {
    const pacote = dados && typeof dados === "object" ? dados : {};
    const objetivo = pacote.objetivoUnificado && typeof pacote.objetivoUnificado === "object"
      ? pacote.objetivoUnificado
      : loadUnifiedState();
    const progresso = pacote.progresso && typeof pacote.progresso === "object" ? pacote.progresso : {};

    // 1. Banco de questões (mesma regra do Perfil: ignora questões anuladas)
    let bancoResp = 0;
    let bancoAcertos = 0;
    const bancoQuestoes = global.UFSM && global.UFSM.estado && Array.isArray(global.UFSM.estado.bancoQuestoes)
      ? global.UFSM.estado.bancoQuestoes
      : null;
    const bancoStats = objetivo && objetivo.bancoStats ? objetivo.bancoStats : null;
    if (bancoQuestoes && bancoQuestoes.length > 0) {
      bancoQuestoes.forEach((q) => {
        if (!q || String(q.gabarito || "").trim().toUpperCase() === "ANULADA") return;
        const r = progresso[q.id];
        if (!r || typeof r !== "object") return;
        bancoResp++;
        if (r.correta || r.acertou) bancoAcertos++;
      });
    } else if (bancoStats && Number(bancoStats.respondidas) > 0) {
      bancoResp = inteiroNaoNegativo(bancoStats.respondidas);
      bancoAcertos = inteiroNaoNegativo(bancoStats.acertos);
    } else {
      Object.values(progresso).forEach((r) => {
        if (!r || typeof r !== "object") return;
        bancoResp++;
        if (r.correta || r.acertou) bancoAcertos++;
      });
    }

    // 2. Trilhas (questões resolvidas nas unidades das trilhas)
    let medResp = 0;
    let medAcertos = 0;
    const mt = pacote.medtrack && typeof pacote.medtrack === "object" ? pacote.medtrack : null;
    const medStats = objetivo && objetivo.medtrackStats ? objetivo.medtrackStats : {};
    if (mt && Array.isArray(mt.historico)) {
      mt.historico.forEach((h) => {
        if (h && typeof h.acertos === "number" && typeof h.total === "number" && h.total > 0) {
          medAcertos += h.acertos;
          medResp += h.total;
        }
      });
    } else {
      medResp = inteiroNaoNegativo(medStats.respondidas);
      medAcertos = inteiroNaoNegativo(medStats.acertos);
    }

    // 3. Trilhas concluídas (calculado pelo painel de Metas & Trilhas)
    let trilhas = Number(medStats.trilhasConcluidas);
    if (!Number.isFinite(trilhas)) {
      const local = loadUnifiedState().medtrackStats || {};
      trilhas = Number(local.trilhasConcluidas);
    }

    // 4. Ofensiva (usa o registro mais recente entre o pacote e este aparelho)
    let streakLocal = null;
    try {
      const bruto = localStorage.getItem(STREAK_KEY);
      streakLocal = bruto ? JSON.parse(bruto) : null;
    } catch (e) {}
    const streakPacote = pacote.gamificacao && pacote.gamificacao.streak ? pacote.gamificacao.streak : null;
    const ofensiva = calcularOfensivaEfetiva(escolherStreakMaisRecente(streakPacote, streakLocal));

    return {
      questoes_respondidas: Math.round(bancoResp + medResp),
      acertos: Math.round(bancoAcertos + medAcertos),
      trilhas_concluidas: inteiroNaoNegativo(trilhas),
      ofensiva_atual: ofensiva.atual,
      ofensiva_recorde: ofensiva.recorde,
      ofensiva_ultimo_dia: ofensiva.ultimoDia,
      ofensiva_escudos: ofensiva.escudos
    };
  }

  global.UFSMCore = {
    UNIFIED_KEY,
    MEDTRACK_KEY,
    BANCO_PERFIL_KEY,
    BANCO_PROGRESSO_KEY,
    EXAM_START_ISO,
    FORMULA_UFSM_OFICIAL,
    obterConfigAnoVestibular,
    ehSimuladoCompleto,
    calcularMetaRestanteCiclo,
    FAIXAS_CHANCE_CRITERIO,
    MODALIDADES_META,
    fmtPt,
    validarNotaRedacao,
    classificarFaixaChance,
    getCountdownParts,
    getCursosCatalog,
    getHistoricoCatalog,
    getConvocacoesCatalog,
    listCourses,
    loadUnifiedState,
    saveUnifiedState,
    getCourseQuotaData,
    calcGoalPlan,
    estimarPontuacaoUFSM,
    analisarChancesHistoricas,
    analyzeAdmissionChances,
    syncBancoStats,
    syncMedtrackStats,
    getCombinedStats,
    dataLocalISO,
    calcularOfensivaEfetiva,
    calcularMetricasRanking
  };
})(window);
