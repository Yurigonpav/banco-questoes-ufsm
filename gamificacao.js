/* ==========================================================================
   Sistema Imersivo de Gamificação Pedagógica — Banco de Questões UFSM
   Filosofia:
     - Recompensas vinculadas à aprendizagem real (domínio, revisão espaçada,
       recuperação de lacunas, constância sustentável e evolução em simulados).
     - Anti-acúmulo artificial: repetir a mesma questão no mesmo dia não gera
       XP nem infla missões artificialmente.
     - Consistência sem punição excessiva: Escudo de Constância protege o ritmo
       quando o estudante precisa pausar por 1 dia, com retomada acolhedora.
     - Integrado à trilha de matérias, ao Caderno de Erros (1, 7 e 30 dias),
       aos Simulados Oficiais e à meta da modalidade selecionada no UFSMCore.
   ========================================================================== */

const DATA_ALVO_VESTIBULAR =
  (window.UFSMCore && window.UFSMCore.EXAM_START_ISO) || "2027-01-09T13:30:00-03:00";

(() => {
  "use strict";

  const CHAVE_XP = "banco_ufsm_xp_v1";
  const CHAVE_STREAK = "banco_ufsm_streak_v1";
  const CHAVE_CONQUISTAS = "banco_ufsm_conquistas_v1";
  const CHAVE_MISSOES = "banco_ufsm_missoes_v2";
  const CHAVE_SEMANAIS = "banco_ufsm_semanais_v1";
  const CHAVE_DOMINIO = "banco_ufsm_dominio_v1";
  const CHAVE_MARCOS_LONGO = "banco_ufsm_marcos_v1";
  const CHAVE_TEMATICOS_ETAPAS = "banco_ufsm_tematicos_v1";

  const $ = (id) => document.getElementById(id);
  const doisDigitos = (n) => String(Math.max(0, n)).padStart(2, "0");

  function atualizarIcones() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  /* ---------- Armazenamento seguro ---------- */
  function ler(chave, padrao) {
    try {
      const bruto = localStorage.getItem(chave);
      return bruto ? JSON.parse(bruto) : padrao;
    } catch (e) {
      return padrao;
    }
  }

  function gravar(chave, valor) {
    try {
      localStorage.setItem(chave, JSON.stringify(valor));
    } catch (e) {
      toast("err", "Não foi possível salvar dados locais. Exporte um backup.");
    }
  }

  /* ---------- Toasts ---------- */
  function toast(tipo, mensagem) {
    const pilha = $("toast-stack");
    if (!pilha) return;
    const t = document.createElement("div");
    t.className = `toast ${tipo}`;
    t.textContent = mensagem;
    pilha.appendChild(t);
    setTimeout(() => {
      t.classList.add("saindo");
      setTimeout(() => t.remove(), 300);
    }, 3400);
  }

  /* ---------- Datas utilitárias ---------- */
  const dataISO = (d = new Date()) =>
    `${d.getFullYear()}-${doisDigitos(d.getMonth() + 1)}-${doisDigitos(d.getDate())}`;

  const hojeISO = () => dataISO(new Date());

  function diferencaDiasISO(isoAntigo, isoRecente) {
    if (!isoAntigo || !isoRecente) return 999;
    const [a1, m1, d1] = isoAntigo.split("-").map(Number);
    const [a2, m2, d2] = isoRecente.split("-").map(Number);
    const t1 = new Date(a1, m1 - 1, d1).getTime();
    const t2 = new Date(a2, m2 - 1, d2).getTime();
    return Math.round((t2 - t1) / 86400000);
  }

  function inicioSemanaISO(d = new Date()) {
    const copia = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const diaSem = copia.getDay(); // 0=Dom .. 6=Sab
    const ajuste = diaSem === 0 ? -6 : 1 - diaSem; // Segunda-feira como início
    copia.setDate(copia.getDate() + ajuste);
    return dataISO(copia);
  }

  /* ---------- Contador regressivo unificado (Vestibular UFSM 2027) ---------- */
  function atualizarContador() {
    const cd = window.UFSMCore
      ? window.UFSMCore.getCountdownParts()
      : (() => {
          const rest = new Date(DATA_ALVO_VESTIBULAR).getTime() - Date.now();
          if (Number.isNaN(rest) || rest <= 0) return { past: true, days: 0, hours: 0, mins: 0, secs: 0 };
          const s = Math.floor(rest / 1000);
          return {
            past: false,
            days: Math.floor(s / 86400),
            hours: Math.floor((s % 86400) / 3600),
            mins: Math.floor((s % 3600) / 60),
            secs: s % 60
          };
        })();
    const bloco = $("countdown-header-grid");
    const boaSorte = $("countdown-boa-sorte");
    const pill = $("perfil-countdown-2027");

    if (cd.past) {
      if (bloco) bloco.classList.add("oculto");
      if (boaSorte) boaSorte.classList.remove("oculto");
      if (pill) pill.textContent = "Boa sorte no Vestibular 2027!";
      return;
    }
    if (bloco) bloco.classList.remove("oculto");
    if (boaSorte) boaSorte.classList.add("oculto");

    const set = (id, v) => {
      const e = $(id);
      if (e) e.textContent = v;
    };
    set("cd26-dias", doisDigitos(cd.days));
    set("cd26-horas", doisDigitos(cd.hours));
    set("cd26-min", doisDigitos(cd.mins));
    set("cd26-seg", doisDigitos(cd.secs));
    if (pill) {
      pill.textContent = `Faltam ${cd.days} ${cd.days === 1 ? "dia" : "dias"} para o Vestibular 2027`;
    }
  }

  /* ---------- XP, Níveis e Patamares Acadêmicos ---------- */
  let xp = ler(CHAVE_XP, { total: 0, idsPontuadosHoje: {}, diaRef: "" });

  function obterPatamarAcademico(nivel) {
    if (nivel >= 15) return { titulo: "Pronto(a) para o Campus UFSM", cor: "green" };
    if (nivel >= 11) return { titulo: "Especialista no Edital UFSM", cor: "green" };
    if (nivel >= 8)  return { titulo: "Candidato(a) Competitivo(a)", cor: "accent" };
    if (nivel >= 5)  return { titulo: "Estrategista de Prova", cor: "accent" };
    if (nivel >= 3)  return { titulo: "Estudante Consistente", cor: "amber" };
    return { titulo: "Ingressante na Trilha", cor: "violet" };
  }

  function calcularNivel(total) {
    let nivel = 1;
    let resto = Math.max(0, Number(total) || 0);
    while (resto >= 60 * nivel) {
      resto -= 60 * nivel;
      nivel++;
    }
    const patamar = obterPatamarAcademico(nivel);
    return { nivel, atual: resto, proximo: 60 * nivel, patamar };
  }

  function ganharXP(qtd, motivo, silencioso = false) {
    if (!qtd || qtd <= 0) return;
    const antes = calcularNivel(xp.total).nivel;
    xp.total = (xp.total || 0) + qtd;
    gravar(CHAVE_XP, xp);
    const depoisInfo = calcularNivel(xp.total);
    if (!silencioso) {
      toast("ok", `+${qtd} XP${motivo ? " · " + motivo : ""}`);
    }
    if (depoisInfo.nivel > antes) {
      toast("ok", `Subiu para o Nível ${depoisInfo.nivel} — ${depoisInfo.patamar.titulo}!`);
    }
    renderizarXP();
  }

  function podePontuarQuestaoHoje(idQuestao) {
    const hoje = hojeISO();
    if (xp.diaRef !== hoje) {
      xp.diaRef = hoje;
      xp.idsPontuadosHoje = {};
    }
    if (!idQuestao) return true;
    if (xp.idsPontuadosHoje[idQuestao]) return false;
    xp.idsPontuadosHoje[idQuestao] = 1;
    gravar(CHAVE_XP, xp);
    return true;
  }

  function renderizarXP() {
    const n = calcularNivel(xp.total);
    const headerNivel = $("header-nivel-xp");
    if (headerNivel) headerNivel.textContent = `Nv. ${n.nivel} · ${xp.total} XP`;

    const prox = $("header-xp-proximo");
    if (prox) prox.textContent = `${n.atual} / ${n.proximo} XP`;

    const pillNivel = $("perfil-pill-nivel");
    if (pillNivel) {
      const span = pillNivel.querySelector("span");
      if (span) span.textContent = `Nível ${n.nivel} · ${xp.total} XP`;
      else pillNivel.textContent = `Nível ${n.nivel} · ${xp.total} XP`;
    }

    const tituloAcad = $("perfil-titulo-academico");
    if (tituloAcad) {
      tituloAcad.textContent = `${n.patamar.titulo}`;
    }

    const barra = $("header-xp-barra");
    if (barra) barra.style.width = `${Math.round((n.atual / n.proximo) * 100)}%`;
  }

  /* ---------- Ofensiva Sustentável + Escudo de Constância (Não-Punitivo) ---------- */
  let streak = ler(CHAVE_STREAK, {
    atual: 0,
    maior: 0,
    ultimoDia: "",
    escudos: 1,
    diasAcumuladosParaEscudo: 0,
    ultimoEscudoUsadoEm: "",
    emRetomada: false
  });
  if (typeof streak.escudos !== "number") streak.escudos = 1;
  if (typeof streak.diasAcumuladosParaEscudo !== "number") streak.diasAcumuladosParaEscudo = 0;

  function validarStreakAoCarregar() {
    const hoje = hojeISO();
    if (!streak.ultimoDia || streak.ultimoDia === hoje) return;

    const diff = diferencaDiasISO(streak.ultimoDia, hoje);
    if (diff === 1) {
      // Estudou ontem — ofensiva pronta para continuar hoje
      return;
    }
    if (diff === 2 && streak.escudos > 0 && streak.atual > 0) {
      // Perdeu exatamente 1 dia, mas possui Escudo de Constância!
      streak.escudos -= 1;
      // Avança referência para ontem, preservando a ofensiva sem punir por 1 dia de pausa
      const ontem = new Date();
      ontem.setDate(ontem.getDate() - 1);
      streak.ultimoDia = dataISO(ontem);
      streak.ultimoEscudoUsadoEm = hoje;
      gravar(CHAVE_STREAK, streak);
      setTimeout(() => {
        toast("warn", `Escudo de Constância ativado: sua sequência de ${streak.atual} dia(s) foi protegida após 1 dia de pausa.`);
      }, 600);
      return;
    }
    if (diff > 1 && streak.atual > 0) {
      streak.atual = 0;
      streak.emRetomada = true;
      gravar(CHAVE_STREAK, streak);
    }
  }

  function registrarEstudoHoje() {
    const hoje = hojeISO();
    if (streak.ultimoDia === hoje) return;

    const diff = streak.ultimoDia ? diferencaDiasISO(streak.ultimoDia, hoje) : 999;
    const estavaEmRetomada = Boolean(streak.emRetomada);

    if (diff === 1) {
      streak.atual += 1;
    } else if (diff === 2 && streak.escudos > 0 && streak.atual > 0) {
      streak.escudos -= 1;
      streak.atual += 1;
      streak.ultimoEscudoUsadoEm = hoje;
      toast("warn", "Escudo de Constância usado para cobrir ontem!");
    } else {
      streak.atual = 1;
    }

    streak.maior = Math.max(streak.maior || 0, streak.atual);
    streak.ultimoDia = hoje;
    streak.emRetomada = false;

    // A cada 5 dias estudados, ganha +1 Escudo de Constância (máximo 2 acumulados)
    streak.diasAcumuladosParaEscudo = (streak.diasAcumuladosParaEscudo || 0) + 1;
    if (streak.diasAcumuladosParaEscudo >= 5) {
      streak.diasAcumuladosParaEscudo = 0;
      if (streak.escudos < 2) {
        streak.escudos += 1;
        toast("ok", "Você ganhou +1 Escudo de Constância por manter 5 dias de estudo!");
      }
    }

    gravar(CHAVE_STREAK, streak);
    if (estavaEmRetomada) {
      ganharXP(20, "bônus de retomada de ritmo", false);
    } else {
      toast("warn", `Ritmo ativo: ${streak.atual} ${streak.atual === 1 ? "dia" : "dias"} de estudo!`);
    }
  }

  function renderizarStreak() {
    const e = $("header-streak-texto");
    if (e) e.textContent = `${streak.atual}d`;
    const p = $("perfil-pill-streak");
    if (p) {
      p.textContent = `${streak.atual} ${streak.atual === 1 ? "dia" : "dias"} de ofensiva (recorde: ${streak.maior || 0}d)`;
    }
    const escEl = $("perfil-pill-escudos");
    if (escEl) {
      const faltamEsc = 5 - (streak.diasAcumuladosParaEscudo || 0);
      escEl.textContent = `${streak.escudos}/2 escudo(s) de constância${streak.escudos < 2 ? ` · +1 em ${faltamEsc}d` : ""}`;
    }
    const badgeEstudo = $("badge-escudo-estudo");
    if (badgeEstudo) {
      badgeEstudo.textContent = `🛡 ${streak.escudos}/2 escudo(s)`;
      badgeEstudo.classList.remove("oculto");
    }
    const h = $("header-streak");
    if (h) {
      h.classList.toggle("amber", streak.atual >= 1 && streak.atual < 7);
      h.classList.toggle("rose", streak.atual >= 7);
    }
  }

  /* ---------- Diagnóstico Auxiliar do Estudante para Personalização ---------- */
  function diagnosticarEstudante() {
    const uf = window.UFSM && window.UFSM.estado;
    if (!uf || !Array.isArray(uf.bancoQuestoes) || uf.bancoQuestoes.length === 0) {
      return {
        pronto: false,
        respondidas: 0,
        acertos: 0,
        revisoesHoje: 0,
        errosAtivos: 0,
        dominadas30d: 0,
        materiaMaisFraca: null,
        materiaEmEvolucao: null,
        porMateria: new Map(),
        porProva: { 1: 0, 2: 0, 3: 0 },
        simuladosTotal: 0,
        melhorNotaSimulado130: 0
      };
    }

    const hoje = hojeISO();
    const porMateria = new Map();
    const porProva = { 1: 0, 2: 0, 3: 0 };
    let respondidas = 0;
    let acertos = 0;

    uf.bancoQuestoes.forEach((q) => {
      if (String(q.gabarito || "").toUpperCase() === "ANULADA") return;
      const mat = q.materia || "Outras";
      if (!porMateria.has(mat)) {
        porMateria.set(mat, { total: 0, respondidas: 0, acertos: 0, erros: 0 });
      }
      const m = porMateria.get(mat);
      m.total++;
      const reg = uf.progresso[q.id];
      if (reg) {
        respondidas++;
        m.respondidas++;
        if (porProva[q.prova] !== undefined) porProva[q.prova]++;
        if (reg.correta) {
          acertos++;
          m.acertos++;
        } else {
          m.erros++;
        }
      }
    });

    let revisoesHoje = 0;
    let errosAtivos = 0;
    let dominadas30d = 0;
    Object.entries(uf.cadernoErros || {}).forEach(([id, item]) => {
      const q = uf.mapaPorId && uf.mapaPorId.get(id);
      if (!q || String(q.gabarito || "").toUpperCase() === "ANULADA") return;
      if (item.dominada) {
        dominadas30d++;
      } else {
        errosAtivos++;
        if (item.proximaRevisao && item.proximaRevisao <= hoje) revisoesHoje++;
      }
    });

    // Identificar matéria com maior necessidade de reforço (pelo menos 2 respondidas e menor % ou mais erros)
    let materiaMaisFraca = null;
    let menorScore = 999;
    let materiaEmEvolucao = null;

    porMateria.forEach((d, nome) => {
      if (d.respondidas >= 2) {
        const pct = Math.round((d.acertos / d.respondidas) * 100);
        if (pct < 70 && pct - d.erros * 3 < menorScore) {
          menorScore = pct - d.erros * 3;
          materiaMaisFraca = { nome, pct, erros: d.erros, respondidas: d.respondidas };
        } else if (pct >= 50 && pct < 80 && !materiaEmEvolucao) {
          materiaEmEvolucao = { nome, pct, respondidas: d.respondidas };
        }
      }
    });

    const sims = Array.isArray(uf.simulados) ? uf.simulados : [];
    const ciclos = Array.isArray(uf.ciclos) ? uf.ciclos : [];
    const ehCompleto = (item) =>
      window.UFSMCore && typeof window.UFSMCore.ehSimuladoCompleto === "function"
        ? window.UFSMCore.ehSimuladoCompleto(item)
        : Boolean(item && (item.ehCiclo ? item.status === "concluido" : item.integrado));

    // Somente Ciclos Completos (ou integrados completos legados) contam para nota /130 e corte!
    const completos = [
      ...ciclos.filter((c) => c && c.status === "concluido"),
      ...sims.filter((s) => ehCompleto(s)),
    ];
    let melhorNotaSimulado130 = 0;
    completos.forEach((s) => {
      const cfgAno = window.UFSMCore && typeof window.UFSMCore.obterConfigAnoVestibular === "function"
        ? window.UFSMCore.obterConfigAnoVestibular(s.ano)
        : null;
      if (cfgAno && cfgAno.semDadosClassificados) return;
      if (s.redacaoStatus === "informada" && !s.eliminadoRedacao) {
        if (typeof s.escoreFinal130 === "number" && !isNaN(s.escoreFinal130)) {
          melhorNotaSimulado130 = Math.max(melhorNotaSimulado130, s.escoreFinal130);
        } else if (typeof s.escoreFinalEscala === "number" && !isNaN(s.escoreFinalEscala)) {
          const esc = Number(s.escalaMaxima) || (Number(s.ano) === 2023 ? 100 : 130);
          const equiv130 = esc === 130 ? s.escoreFinalEscala : Number(((s.escoreFinalEscala / esc) * 130).toFixed(2));
          melhorNotaSimulado130 = Math.max(melhorNotaSimulado130, equiv130);
        }
      }
    });

    return {
      pronto: true,
      respondidas,
      acertos,
      revisoesHoje,
      errosAtivos,
      dominadas30d,
      materiaMaisFraca,
      materiaEmEvolucao,
      porMateria,
      porProva,
      simuladosTotal: sims.length,
      ciclosCompletosTotal: completos.length,
      melhorNotaSimulado130
    };
  }

  /* ---------- Estado de Domínio Verificado (Provas de Domínio 5q) ---------- */
  let estadoDominio = ler(CHAVE_DOMINIO, {
    materiasDominadas: {}, // { [materia]: { melhorPct, acertos, total, data, tentativas } }
    totalProvasDominioAprovadas: 0,
    totalPerfeitos5de5: 0,
    revisoesEspacadasConcluidas: 0,
    maiorSequenciaAcertos: 0
  });

  /* ---------- Missões Diárias Adaptativas (4 missões personalizadas) ---------- */
  function criarMissoesAdaptativasDoDia() {
    const hoje = hojeISO();
    const diag = diagnosticarEstudante();
    const itens = [];

    // 1. Missão de Consistência Diária (ajustada caso esteja em retomada)
    if (streak.emRetomada) {
      itens.push({
        id: "d_retomada",
        categoria: "Consistência",
        tipo: "respostas_unicas",
        meta: 5,
        progresso: 0,
        xp: 40,
        icone: "compass",
        titulo: "Retomada gentil: resolva 5 questões",
        detalhe: "Volte ao ritmo sem pressão — o importante hoje é reativar o hábito.",
        acao: "estudo_prova",
        acaoRotulo: "Praticar agora",
        concluida: false
      });
    } else {
      const metaConsist = diag.respondidas >= 60 ? 10 : 6;
      itens.push({
        id: "d_consistencia",
        categoria: "Consistência",
        tipo: "respostas_unicas",
        meta: metaConsist,
        progresso: 0,
        xp: metaConsist >= 10 ? 45 : 35,
        icone: "layers",
        titulo: `Ritmo diário: resolva ${metaConsist} questões distintas`,
        detalhe: "Questões inéditas no dia fortalecem leitura de prova e resistência.",
        acao: "estudo_prova",
        acaoRotulo: "Abrir questões",
        concluida: false
      });
    }

    // 2. Missão Personalizada de Ponto Fraco ou Expansão de Repertório
    if (diag.materiaMaisFraca) {
      const mf = diag.materiaMaisFraca;
      itens.push({
        id: "d_foco_materia",
        categoria: "Foco Adaptativo",
        tipo: "acertos_materia",
        materiaAlvo: mf.nome,
        meta: 3,
        progresso: 0,
        xp: 55,
        icone: "crosshair",
        titulo: `Reforço em ${mf.nome}: acerte 3 questões`,
        detalhe: `Seu aproveitamento atual em ${mf.nome} está em ${mf.pct}%. Atacar lacunas gera o maior ganho real de nota.`,
        acao: "materia",
        acaoParam: mf.nome,
        acaoRotulo: `Treinar ${mf.nome}`,
        concluida: false
      });
    } else {
      const matSugestao = ["Matemática", "Biologia", "Língua Portuguesa", "Química", "História", "Física", "Geografia"][
        new Date().getDay() % 7
      ];
      itens.push({
        id: "d_explorar_materia",
        categoria: "Repertório",
        tipo: "acertos_materia",
        materiaAlvo: matSugestao,
        meta: 3,
        progresso: 0,
        xp: 45,
        icone: "book-open",
        titulo: `Foco do dia: acerte 3 questões de ${matSugestao}`,
        detalhe: "Construa base equilibrada entre as áreas cobradas nas Provas 1, 2 e 3.",
        acao: "materia",
        acaoParam: matSugestao,
        acaoRotulo: `Estudar ${matSugestao}`,
        concluida: false
      });
    }

    // 3. Missão de Revisão Espaçada (prioriza itens vencidos no Caderno de Erros)
    if (diag.revisoesHoje > 0) {
      const metaRev = Math.min(diag.revisoesHoje, 4);
      itens.push({
        id: "d_revisao_hoje",
        categoria: "Revisão Espaçada",
        tipo: "revisao_caderno",
        meta: metaRev,
        progresso: 0,
        xp: 60,
        icone: "refresh-cw",
        titulo: `Memória ativa: revise e acerte ${metaRev} ${metaRev === 1 ? "questão vencida" : "questões vencidas"}`,
        detalhe: "Você tem revisões agendadas para hoje (ciclo 1, 7 e 30 dias).",
        acao: "revisao_hoje",
        acaoRotulo: "Iniciar revisão",
        concluida: false
      });
    } else if (diag.errosAtivos > 0) {
      const metaErros = Math.min(diag.errosAtivos, 2);
      itens.push({
        id: "d_recuperar_erro",
        categoria: "Superação",
        tipo: "revisao_caderno",
        meta: metaErros,
        progresso: 0,
        xp: 50,
        icone: "rotate-ccw",
        titulo: `Transforme erro em ponto: recupere ${metaErros} ${metaErros === 1 ? "erro ativo" : "erros ativos"}`,
        detalhe: "Reabra questões pendentes e valide a compreensão.",
        acao: "abrir_caderno",
        acaoRotulo: "Ver caderno",
        concluida: false
      });
    } else {
      itens.push({
        id: "d_sequencia",
        categoria: "Concentração",
        tipo: "sequencia",
        meta: 4,
        progresso: 0,
        xp: 50,
        icone: "flame",
        titulo: "Foco total: acerte 4 questões seguidas",
        detalhe: "Leia enunciados e alternativas com calma para evitar erros por distração.",
        acao: "estudo_prova",
        acaoRotulo: "Concentrar",
        concluida: false
      });
    }

    // 4. Missão de Qualidade / Domínio
    itens.push({
      id: "d_dominio_ou_precisao",
      categoria: "Domínio",
      tipo: "dominio_ou_acertos_qualificados",
      meta: 5,
      progresso: 0,
      xp: 65,
      icone: "shield-check",
      titulo: "Demonstre domínio: aprove em 1 Prova de Domínio (ou 5 acertos no dia)",
      detalhe: "Aprovar em uma Prova de Domínio (≥80% em 5q sem consulta) conclui esta missão imediatamente.",
      acao: "central_dominio",
      acaoRotulo: "Prova de Domínio",
      concluida: false
    });

    const obj = {
      dia: hoje,
      personalizadaComBanco: diag.pronto,
      sequenciaAtual: 0,
      bonusDiaConcluido: false,
      itens
    };
    gravar(CHAVE_MISSOES, obj);
    return obj;
  }

  function carregarOuGerarMissoesDiarias() {
    const hoje = hojeISO();
    const salvo = ler(CHAVE_MISSOES, null);
    if (salvo && salvo.dia === hoje && Array.isArray(salvo.itens) && salvo.itens.length >= 3) {
      return salvo;
    }
    return criarMissoesAdaptativasDoDia();
  }

  let missoes = carregarOuGerarMissoesDiarias();

  /* ---------- Missões Semanais Estruturadas (Segunda a Domingo) ---------- */
  function carregarOuGerarMissoesSemanais() {
    const sem = inicioSemanaISO();
    const salvo = ler(CHAVE_SEMANAIS, null);
    if (salvo && salvo.semanaRef === sem && Array.isArray(salvo.itens)) {
      return salvo;
    }
    const diag = diagnosticarEstudante();
    const metaVol = diag.respondidas >= 100 ? 40 : 25;
    const novo = {
      semanaRef: sem,
      diasEstudadosSemana: [],
      bonusSemanaConcluido: false,
      itens: [
        {
          id: "s_dias_ativos",
          categoria: "Hábito Sustentável",
          tipo: "dias_ativos",
          meta: 4,
          progresso: 0,
          xp: 120,
          icone: "calendar-check",
          titulo: "Estude em 4 dias diferentes nesta semana",
          detalhe: "Permite 3 dias livres na semana sem culpa — constância vence maratonas isoladas.",
          concluida: false
        },
        {
          id: "s_volume_qualificado",
          categoria: "Prática Oficial",
          tipo: "questoes_semana",
          meta: metaVol,
          progresso: 0,
          xp: 130,
          icone: "layers",
          titulo: `Resolva ${metaVol} questões distintas na semana`,
          detalhe: "Avance de forma consistente pelas provas e conteúdos do edital UFSM.",
          concluida: false
        },
        {
          id: "s_revisao_e_dominio",
          categoria: "Retenção & Domínio",
          tipo: "revisoes_ou_dominio",
          meta: 4,
          progresso: 0,
          xp: 140,
          icone: "award",
          titulo: "Conclua 4 revisões espaçadas ou Provas de Domínio",
          detalhe: "Cada revisão acertada no Caderno (+1) ou Prova de Domínio aprovada (+2) soma progresso.",
          concluida: false
        },
        {
          id: "s_simulado_semana",
          categoria: "Ritmo de Prova",
          tipo: "simulado_ou_bateria",
          meta: 1,
          progresso: 0,
          xp: 160,
          icone: "timer",
          titulo: "Finalize 1 Simulado Oficial Cronometrado na semana",
          detalhe: "Treina gestão de tempo real e atualiza sua projeção nas listas de convocação da UFSM.",
          concluida: false
        }
      ]
    };
    gravar(CHAVE_SEMANAIS, novo);
    return novo;
  }

  let semanais = carregarOuGerarMissoesSemanais();

  /* ---------- Desafios Temáticos do Edital UFSM (7 Eixos Curados) ---------- */
  const DESAFIOS_TEMATICOS = [
    {
      id: "tema_ecologia_clima",
      icone: "leaf",
      cor: "green",
      titulo: "Ecologia, Biomas & Sustentabilidade",
      area: "Natureza & Geografia",
      descricao: "Fluxos de energia, ciclos biogeoquímicos, biomas brasileiros (Amazônia e Pampa) e impactos climáticos.",
      etapas: [5, 12, 20],
      xpEtapas: [45, 75, 120],
      filtro: (q) =>
        (q.materia === "Biologia" && /ecologia|ambiente|bioma|ciclo/i.test(`${q.assunto} ${q.subassunto}`)) ||
        (q.materia === "Geografia" && /bioma|ambiente|clima|agr[aá]ria/i.test(`${q.assunto} ${q.subassunto}`))
    },
    {
      id: "tema_bio_humana_celula",
      icone: "dna",
      cor: "green",
      titulo: "Vida Celular, Genética & Saúde Humana",
      area: "Biologia Essencial",
      descricao: "Citologia, metabolismo celular, hereditariedade, biotecnologia, imunologia e fisiologia humana.",
      etapas: [5, 12, 20],
      xpEtapas: [45, 75, 120],
      filtro: (q) =>
        q.materia === "Biologia" && !/ecologia/i.test(String(q.assunto || ""))
    },
    {
      id: "tema_fisica_energia",
      icone: "atom",
      cor: "accent",
      titulo: "Mecânica, Energia, Ondas & Eletricidade",
      area: "Física Aplicada",
      descricao: "Leis de Newton, conservação de energia, calorimetria, óptica, fenômenos ondulatórios e circuitos.",
      etapas: [5, 12, 22],
      xpEtapas: [50, 80, 130],
      filtro: (q) => q.materia === "Física"
    },
    {
      id: "tema_quimica_transformacoes",
      icone: "flask-conical",
      cor: "accent",
      titulo: "Matéria, Equilíbrio & Química Orgânica",
      area: "Química UFSM",
      descricao: "Ligações químicas, estequiometria, termoquímica, equilíbrio, pH e funções/reações orgânicas.",
      etapas: [5, 12, 22],
      xpEtapas: [50, 80, 130],
      filtro: (q) => q.materia === "Química"
    },
    {
      id: "tema_matematica_modelagem",
      icone: "calculator",
      cor: "violet",
      titulo: "Funções, Geometria & Leitura de Dados",
      area: "Matemática UFSM",
      descricao: "Funções afim/quadrática/exponencial, geometria plana e espacial, porcentagem e estatística.",
      etapas: [6, 15, 28],
      xpEtapas: [50, 85, 140],
      filtro: (q) => q.materia === "Matemática"
    },
    {
      id: "tema_sociedade_cidadania",
      icone: "landmark",
      cor: "amber",
      titulo: "Brasil, Geopolítica, Ética & Cidadania",
      area: "Ciências Humanas",
      descricao: "Formação histórica do Brasil, mundo contemporâneo, território, direitos humanos e teoria política.",
      etapas: [8, 18, 32],
      xpEtapas: [45, 80, 130],
      filtro: (q) => ["História", "Geografia", "Filosofia", "Sociologia"].includes(q.materia)
    },
    {
      id: "tema_linguagens_literatura",
      icone: "feather",
      cor: "rose",
      titulo: "Texto, Argumentação, Artes & Literatura",
      area: "Linguagens UFSM",
      descricao: "Compreensão textual, coesão, recursos expressivos, movimentos literários e artes visuais/corporais.",
      etapas: [8, 18, 32],
      xpEtapas: [45, 80, 130],
      filtro: (q) => ["Língua Portuguesa", "Literatura", "Artes", "Educação Física"].includes(q.materia)
    }
  ];

  let etapasTematicosPremiadas = ler(CHAVE_TEMATICOS_ETAPAS, {}); // { [id]: nivelPremiado (0..3) }

  function calcularProgressoTematico(desafio) {
    const uf = window.UFSM && window.UFSM.estado;
    if (!uf || !uf.bancoQuestoes.length) {
      return { questoes: [], total: 0, respondidas: 0, acertos: 0, pct: 0, etapaAtual: 0 };
    }
    const qs = uf.bancoQuestoes.filter(
      (q) => String(q.gabarito || "").toUpperCase() !== "ANULADA" && desafio.filtro(q)
    );
    let respondidas = 0;
    let acertos = 0;
    qs.forEach((q) => {
      const r = uf.progresso[q.id];
      if (r) {
        respondidas++;
        if (r.correta) acertos++;
      }
    });
    const pct = respondidas > 0 ? Math.round((acertos / respondidas) * 100) : 0;
    let etapaAtual = 0;
    if (acertos >= desafio.etapas[0]) etapaAtual = 1;
    if (acertos >= desafio.etapas[1]) etapaAtual = 2;
    if (acertos >= desafio.etapas[2] && pct >= 65) etapaAtual = 3;

    // Premiar etapas recém-conquistadas
    const jaPremiado = etapasTematicosPremiadas[desafio.id] || 0;
    if (etapaAtual > jaPremiado) {
      for (let k = jaPremiado; k < etapaAtual; k++) {
        ganharXP(desafio.xpEtapas[k], `Etapa ${k + 1} · ${desafio.titulo}`);
      }
      etapasTematicosPremiadas[desafio.id] = etapaAtual;
      gravar(CHAVE_TEMATICOS_ETAPAS, etapasTematicosPremiadas);
    }

    return { questoes: qs, total: qs.length, respondidas, acertos, pct, etapaAtual };
  }

  /* ---------- Objetivos de Longo Prazo (Marcos até o Vestibular UFSM 2027) ---------- */
  let marcosPremiados = ler(CHAVE_MARCOS_LONGO, []);

  function obterMarcosLongoPrazo() {
    const diag = diagnosticarEstudante();
    const stUnif = window.UFSMCore ? window.UFSMCore.loadUnifiedState() : null;
    const plan = window.UFSMCore ? window.UFSMCore.calcGoalPlan(stUnif) : { notaMinCota: 69.1, cota: { curto: "LB_PPI" } };
    const qtdMatDominadas = Object.keys(estadoDominio.materiasDominadas || {}).length;
    const provasCobertas =
      (diag.porProva[1] >= 15 ? 1 : 0) +
      (diag.porProva[2] >= 15 ? 1 : 0) +
      (diag.porProva[3] >= 15 ? 1 : 0);

    const atingiuCorte = diag.melhorNotaSimulado130 > 0 && diag.melhorNotaSimulado130 >= plan.notaMinCota;

    const lista = [
      {
        id: "m_diagnostico",
        etapa: "Etapa 1",
        titulo: "Diagnóstico & Direção Estratégica",
        descricao: "Defina seu curso/modalidade na UFSM e resolva 20 questões para calibrar suas missões adaptativas.",
        atual: Math.min(20, diag.respondidas),
        meta: 20,
        rotuloProgresso: `${Math.min(20, diag.respondidas)} / 20 questões`,
        xp: 80,
        concluido: diag.respondidas >= 20
      },
      {
        id: "m_tres_provas",
        etapa: "Etapa 2",
        titulo: "Reconhecimento das 3 Provas (P1, P2 e P3)",
        descricao: "Resolva ao menos 15 questões de cada prova oficial (P1, P2 e P3) para dominar o formato seriado/integrado.",
        atual: provasCobertas,
        meta: 3,
        rotuloProgresso: `P1: ${Math.min(15, diag.porProva[1])}/15 · P2: ${Math.min(15, diag.porProva[2])}/15 · P3: ${Math.min(15, diag.porProva[3])}/15`,
        xp: 120,
        concluido: provasCobertas >= 3
      },
      {
        id: "m_revisao_ativa",
        etapa: "Etapa 3",
        titulo: "Consolidação pela Revisão Espaçada",
        descricao: "Conclua 10 revisões bem-sucedidas, convertendo falhas passadas em retenção duradoura.",
        atual: Math.min(10, estadoDominio.revisoesEspacadasConcluidas || 0),
        meta: 10,
        rotuloProgresso: `${Math.min(10, estadoDominio.revisoesEspacadasConcluidas || 0)} / 10 revisões acertadas`,
        xp: 140,
        concluido: (estadoDominio.revisoesEspacadasConcluidas || 0) >= 10
      },
      {
        id: "m_dominio_5_materias",
        etapa: "Etapa 4",
        titulo: "Domínio Verificado Multidisciplinar",
        descricao: "Conquiste o Selo de Domínio (≥80% sem consulta em Prova de Domínio de 5q) em 5 disciplinas diferentes.",
        atual: Math.min(5, qtdMatDominadas),
        meta: 5,
        rotuloProgresso: `${Math.min(5, qtdMatDominadas)} / 5 matérias com selo`,
        xp: 200,
        concluido: qtdMatDominadas >= 5
      },
      {
        id: "m_resistencia_simulados",
        etapa: "Etapa 5",
        titulo: "Resistência de Prova Cronometrada",
        descricao: "Conclua 3 Simulados Oficiais Cronometrados para consolidar ritmo de leitura e preenchimento de cartão.",
        atual: Math.min(3, diag.simuladosTotal),
        meta: 3,
        rotuloProgresso: `${Math.min(3, diag.simuladosTotal)} / 3 simulados finalizados`,
        xp: 180,
        concluido: diag.simuladosTotal >= 3
      },
      {
        id: "m_zona_aprovacao",
        etapa: "Etapa 6",
        titulo: `Faixa Competitiva em ${plan.cota.curto}`,
        descricao: `Alcance em simulado pontuação estimada igual ou superior ao corte de referência da sua modalidade (${window.UFSMCore ? window.UFSMCore.fmtPt(plan.notaMinCota, 1) : plan.notaMinCota} pts) e supere 150 questões estudadas.`,
        atual: (atingiuCorte ? 1 : 0) + (diag.respondidas >= 150 ? 1 : 0),
        meta: 2,
        rotuloProgresso: `${atingiuCorte ? "✓ Nota atingida" : "Meta de nota pendente"} · ${Math.min(150, diag.respondidas)}/150q`,
        xp: 300,
        concluido: atingiuCorte && diag.respondidas >= 150
      }
    ];

    let mudou = false;
    lista.forEach((m) => {
      if (m.concluido && !marcosPremiados.includes(m.id)) {
        marcosPremiados.push(m.id);
        mudou = true;
        ganharXP(m.xp, `Marco concluído: ${m.titulo}`);
      }
    });
    if (mudou) gravar(CHAVE_MARCOS_LONGO, marcosPremiados);

    return lista;
  }

  /* ---------- Atualização de Missões por Eventos de Aprendizagem ---------- */
  function atualizarProgressoAprendizagem(detalhe) {
    const hoje = hojeISO();
    if (missoes.dia !== hoje) missoes = criarMissoesAdaptativasDoDia();
    if (semanais.semanaRef !== inicioSemanaISO()) semanais = carregarOuGerarMissoesSemanais();

    const { correta, id, materia, avancouRevisao, questaoIneditaHoje } = detalhe;

    // Sequência de acertos (conta sempre, zerando ao errar)
    missoes.sequenciaAtual = correta ? (missoes.sequenciaAtual || 0) + 1 : 0;
    if (missoes.sequenciaAtual > (estadoDominio.maiorSequenciaAcertos || 0)) {
      estadoDominio.maiorSequenciaAcertos = missoes.sequenciaAtual;
      gravar(CHAVE_DOMINIO, estadoDominio);
    }

    if (avancouRevisao) {
      estadoDominio.revisoesEspacadasConcluidas = (estadoDominio.revisoesEspacadasConcluidas || 0) + 1;
      gravar(CHAVE_DOMINIO, estadoDominio);
    }

    // Atualizar missões diárias (apenas respostas inéditas no dia contam para volume/acertos)
    missoes.itens.forEach((m) => {
      if (m.concluida) return;
      if (m.tipo === "respostas_unicas" && questaoIneditaHoje) {
        m.progresso += 1;
      } else if (m.tipo === "acertos_materia" && correta && questaoIneditaHoje && materia === m.materiaAlvo) {
        m.progresso += 1;
      } else if (m.tipo === "revisao_caderno" && correta && avancouRevisao) {
        m.progresso += 1;
      } else if (m.tipo === "sequencia") {
        m.progresso = Math.min(m.meta, missoes.sequenciaAtual);
      } else if (m.tipo === "dominio_ou_acertos_qualificados" && correta && questaoIneditaHoje) {
        m.progresso += 1;
      }

      if (m.progresso >= m.meta) {
        m.progresso = m.meta;
        m.concluida = true;
        toast("ok", `Missão concluída: ${m.titulo}`);
        ganharXP(m.xp, "missão diária");
      }
    });

    if (!missoes.bonusDiaConcluido && missoes.itens.every((m) => m.concluida)) {
      missoes.bonusDiaConcluido = true;
      ganharXP(50, "bônus de jornada diária completa");
    }
    gravar(CHAVE_MISSOES, missoes);

    // Atualizar missões semanais
    if (!semanais.diasEstudadosSemana.includes(hoje)) {
      semanais.diasEstudadosSemana.push(hoje);
    }
    semanais.itens.forEach((sm) => {
      if (sm.concluida) return;
      if (sm.tipo === "dias_ativos") {
        sm.progresso = Math.min(sm.meta, semanais.diasEstudadosSemana.length);
      } else if (sm.tipo === "questoes_semana" && questaoIneditaHoje) {
        sm.progresso += 1;
      } else if (sm.tipo === "revisoes_ou_dominio" && correta && avancouRevisao) {
        sm.progresso += 1;
      }
      if (sm.progresso >= sm.meta) {
        sm.progresso = sm.meta;
        sm.concluida = true;
        toast("ok", `Meta semanal atingida: ${sm.titulo}`);
        ganharXP(sm.xp, "meta semanal");
      }
    });
    if (!semanais.bonusSemanaConcluido && semanais.itens.every((sm) => sm.concluida)) {
      semanais.bonusSemanaConcluido = true;
      ganharXP(100, "semana de estudos completa");
    }
    gravar(CHAVE_SEMANAIS, semanais);

    renderizarMissoes();
    renderizarCentralGamificacao();
  }

  /* ---------- Conquistas e Marcos de Progresso (Medalhas Categorizadas) ----------
     Regras gerais:
       - Desbloqueio automático: verificarConquistas() roda após cada resposta,
         simulado, prova de domínio, alteração de perfil, carregamento e quando
         o painel de Trilhas (medtrack.html) grava progresso em outra aba.
       - Persistência: ids desbloqueados ficam em CHAVE_CONQUISTAS (localStorage,
         backup JSON e sincronização Supabase por união). Uma conquista nunca é
         revogada, mesmo que o progresso que a gerou seja refeito ou apagado.
       - Cumulativas: faixas (ex.: 50% → 90% em simulado) são avaliadas no mesmo
         ciclo, então atingir a faixa mais alta libera todas as anteriores.
     ------------------------------------------------------------------------- */
  let filtroCategoriaConquista = "todas";

  const CATEGORIAS_CONQUISTAS = [
    { id: "todas", rotulo: "Todas" },
    { id: "consistencia", rotulo: "Consistência" },
    { id: "dominio", rotulo: "Domínio" },
    { id: "revisao", rotulo: "Revisão & Superação" },
    { id: "simulados", rotulo: "Simulados" },
    { id: "trilhas", rotulo: "Trilhas" },
    { id: "materias", rotulo: "Matérias" },
    { id: "marcos", rotulo: "Marcos UFSM" }
  ];

  const pctMeta = (valor, meta) =>
    meta > 0 ? Math.min(100, Math.round(((Number(valor) || 0) / meta) * 100)) : 0;

  // Matérias reais do banco (classificacao.json), sem anuladas. O total de cada
  // matéria é calculado em tempo de execução a partir do banco carregado.
  const MATERIAS_CONQUISTA = [
    { materia: "Língua Portuguesa", slug: "port", icone: "book-open", titulo: "Mestre da Língua Portuguesa" },
    { materia: "Literatura", slug: "lit", icone: "feather", titulo: "Leitor(a) da Literatura UFSM" },
    { materia: "Matemática", slug: "mat", icone: "calculator", titulo: "Domínio em Matemática" },
    { materia: "Física", slug: "fis", icone: "atom", titulo: "Domínio em Física" },
    { materia: "Química", slug: "qui", icone: "flask-conical", titulo: "Domínio em Química" },
    { materia: "Biologia", slug: "bio", icone: "dna", titulo: "Domínio em Biologia" },
    { materia: "História", slug: "hist", icone: "landmark", titulo: "Domínio em História" },
    { materia: "Geografia", slug: "geo", icone: "globe", titulo: "Domínio em Geografia" },
    { materia: "Filosofia", slug: "fil", icone: "scale", titulo: "Domínio em Filosofia" },
    { materia: "Sociologia", slug: "soc", icone: "users", titulo: "Domínio em Sociologia" },
    { materia: "Língua Inglesa", slug: "ing", icone: "languages", titulo: "Domínio em Língua Inglesa" },
    { materia: "Língua Espanhola", slug: "esp", icone: "languages", titulo: "Domínio em Língua Espanhola" },
    { materia: "Artes", slug: "artes", icone: "palette", titulo: "Domínio em Artes" },
    { materia: "Educação Física", slug: "ef", icone: "dumbbell", titulo: "Domínio em Educação Física" },
    { materia: "Tecnologias Digitais", slug: "tec", icone: "monitor", titulo: "Domínio em Tecnologias Digitais" }
  ];

  const statMateria = (s, materia) =>
    (s.porMateria && s.porMateria.get(materia)) || { total: 0, respondidas: 0 };

  const FAIXAS_SIMULADO = [
    { pct: 50, nome: "Metade do Caminho (50%)", icone: "gauge", cor: "azul" },
    { pct: 60, nome: "Acima da Média (60%)", icone: "percent", cor: "azul" },
    { pct: 70, nome: "Desempenho Competitivo (70%)", icone: "trending-up", cor: "dourada" },
    { pct: 80, nome: "Alto Rendimento (80%)", icone: "medal", cor: "dourada" },
    { pct: 90, nome: "Elite do Vestibular (90%)", icone: "trophy", cor: "safira" }
  ];

  const CONQUISTAS = [
    // Consistência (6)
    {
      id: "primeira",
      cat: "consistencia",
      icone: "sparkles",
      cor: "azul",
      nome: "Primeira Questão",
      dica: "Resolva sua 1ª questão oficial da UFSM",
      pct: (s) => Math.min(100, s.respondidas * 100),
      progresso: (s) => `${Math.min(s.respondidas, 1)} / 1 questão`,
      ok: (s) => s.respondidas >= 1
    },
    {
      id: "s3",
      cat: "consistencia",
      icone: "flame",
      cor: "dourada",
      nome: "Ritmo de 3 Dias",
      dica: "Mantenha 3 dias seguidos de estudo ativo",
      pct: () => Math.min(100, Math.round((streak.maior / 3) * 100)),
      progresso: () => `${Math.min(streak.maior, 3)} / 3 dias`,
      ok: () => streak.maior >= 3
    },
    {
      id: "s7",
      cat: "consistencia",
      icone: "zap",
      cor: "dourada",
      nome: "Semana Sólida: 7 Dias",
      dica: "Alcance 7 dias consecutivos de estudo",
      pct: () => Math.min(100, Math.round((streak.maior / 7) * 100)),
      progresso: () => `${Math.min(streak.maior, 7)} / 7 dias`,
      ok: () => streak.maior >= 7
    },
    {
      id: "s14",
      cat: "consistencia",
      icone: "sun",
      cor: "safira",
      nome: "Quinzena Inabalável",
      dica: "Sustente 14 dias de constância nos estudos",
      pct: () => Math.min(100, Math.round((streak.maior / 14) * 100)),
      progresso: () => `${Math.min(streak.maior, 14)} / 14 dias`,
      ok: () => streak.maior >= 14
    },
    {
      id: "m3",
      cat: "consistencia",
      icone: "check-circle-2",
      cor: "dourada",
      nome: "Jornada Diária Completa",
      dica: "Conclua todas as missões diárias adaptativas em um mesmo dia",
      pct: () => Math.round((missoes.itens.filter((m) => m.concluida).length / Math.max(1, missoes.itens.length)) * 100),
      progresso: () => `${missoes.itens.filter((m) => m.concluida).length} / ${missoes.itens.length} missões hoje`,
      ok: () => missoes.bonusDiaConcluido || missoes.itens.every((m) => m.concluida)
    },
    {
      id: "sem_completa",
      cat: "consistencia",
      icone: "calendar-check",
      cor: "safira",
      nome: "Semana Estratégica",
      dica: "Conclua todas as 4 metas semanais na mesma semana",
      pct: () => Math.round((semanais.itens.filter((m) => m.concluida).length / 4) * 100),
      progresso: () => `${semanais.itens.filter((m) => m.concluida).length} / 4 metas semanais`,
      ok: () => semanais.bonusSemanaConcluido || semanais.itens.every((m) => m.concluida)
    },

    // Domínio de Conteúdo (6)
    {
      id: "a10",
      cat: "dominio",
      icone: "target",
      cor: "azul",
      nome: "10 Acertos Confirmados",
      dica: "Acumule 10 respostas corretas no banco oficial",
      pct: (s) => Math.min(100, Math.round((s.acertos / 10) * 100)),
      progresso: (s) => `${Math.min(s.acertos, 10)} / 10 acertos`,
      ok: (s) => s.acertos >= 10
    },
    {
      id: "perf100",
      cat: "dominio",
      icone: "crosshair",
      cor: "dourada",
      nome: "Série Concentrada (8 seguidas)",
      dica: "Acerte 8 questões consecutivas sem errar",
      pct: (s) => Math.min(100, Math.round((s.maiorSeq / 8) * 100)),
      progresso: (s) => `${Math.min(s.maiorSeq, 8)} / 8 seguidas`,
      ok: (s) => s.maiorSeq >= 8
    },
    {
      id: "dom_primeiro",
      cat: "dominio",
      icone: "shield-check",
      cor: "dourada",
      nome: "Primeiro Selo de Domínio",
      dica: "Seja aprovado(a) com ≥80% em uma Prova de Domínio ou Verificação de Trilha",
      pct: (s) => Math.min(100, s.materiasDom * 100),
      progresso: (s) => `${Math.min(s.materiasDom, 1)} / 1 matéria verificada`,
      ok: (s) => s.materiasDom >= 1
    },
    {
      id: "dom_perfeito",
      cat: "dominio",
      icone: "gem",
      cor: "safira",
      nome: "Precisão Cirúrgica (5/5)",
      dica: "Gabarite (100%) uma Prova de Domínio ou Verificação de Trilha",
      pct: (s) => Math.min(100, s.perfeitos5 * 100),
      progresso: (s) => `${Math.min(s.perfeitos5, 1)} / 1 gabarito perfeito`,
      ok: (s) => s.perfeitos5 >= 1
    },
    {
      id: "dom_3_mat",
      cat: "dominio",
      icone: "compass",
      cor: "dourada",
      nome: "Base Tripla Verificada",
      dica: "Conquiste o Domínio Verificado em 3 disciplinas distintas",
      pct: (s) => Math.min(100, Math.round((s.materiasDom / 3) * 100)),
      progresso: (s) => `${Math.min(s.materiasDom, 3)} / 3 disciplinas`,
      ok: (s) => s.materiasDom >= 3
    },
    {
      id: "dom_6_mat",
      cat: "dominio",
      icone: "crown",
      cor: "safira",
      nome: "Polímata do Edital UFSM",
      dica: "Conquiste o Domínio Verificado em 6 disciplinas distintas",
      pct: (s) => Math.min(100, Math.round((s.materiasDom / 6) * 100)),
      progresso: (s) => `${Math.min(s.materiasDom, 6)} / 6 disciplinas`,
      ok: (s) => s.materiasDom >= 6
    },

    // Superação & Revisão (4)
    {
      id: "rev_1",
      cat: "revisao",
      icone: "rotate-ccw",
      cor: "azul",
      nome: "Erro Transformado em Aprendizado",
      dica: "Acerte sua 1ª revisão",
      pct: (s) => Math.min(100, s.revisoesFeitas * 100),
      progresso: (s) => `${Math.min(s.revisoesFeitas, 1)} / 1 revisão`,
      ok: (s) => s.revisoesFeitas >= 1
    },
    {
      id: "rev_10",
      cat: "revisao",
      icone: "refresh-cw",
      cor: "dourada",
      nome: "Guardião da Memória",
      dica: "Conclua com acerto 10 revisões espaçadas",
      pct: (s) => Math.min(100, Math.round((s.revisoesFeitas / 10) * 100)),
      progresso: (s) => `${Math.min(s.revisoesFeitas, 10)} / 10 revisões`,
      ok: (s) => s.revisoesFeitas >= 10
    },
    {
      id: "rev_30d",
      cat: "revisao",
      icone: "brain",
      cor: "safira",
      nome: "Retenção de 30 Dias",
      dica: "Complete os 3 ciclos (1d, 7d e 30d) e domine uma questão antes errada",
      pct: (s) => Math.min(100, s.dominadas30d * 100),
      progresso: (s) => `${Math.min(s.dominadas30d, 1)} / 1 questão dominada (30d)`,
      ok: (s) => s.dominadas30d >= 1
    },
    {
      id: "tema_completo",
      cat: "revisao",
      icone: "map",
      cor: "dourada",
      nome: "Eixo Temático Conquistado",
      dica: "Alcance a Etapa 3 (Domínio) em qualquer Desafio Temático do edital",
      pct: (s) => Math.min(100, s.tematicosEtapa3 * 100),
      progresso: (s) => `${Math.min(s.tematicosEtapa3, 1)} / 1 eixo completo`,
      ok: (s) => s.tematicosEtapa3 >= 1
    },

    // Simulados & Evolução (4)
    {
      id: "sim_1",
      cat: "simulados",
      icone: "timer",
      cor: "azul",
      nome: "Estreia Cronometrada",
      dica: "Finalize seu 1º Simulado Oficial da UFSM",
      pct: (s) => Math.min(100, s.simulados * 100),
      progresso: (s) => `${Math.min(s.simulados, 1)} / 1 simulado`,
      ok: (s) => s.simulados >= 1
    },
    {
      id: "sim_3",
      cat: "simulados",
      icone: "clipboard-check",
      cor: "dourada",
      nome: "Ritmo Real de Prova",
      dica: "Conclua 3 Simulados Oficiais Cronometrados",
      pct: (s) => Math.min(100, Math.round((s.simulados / 3) * 100)),
      progresso: (s) => `${Math.min(s.simulados, 3)} / 3 simulados`,
      ok: (s) => s.simulados >= 3
    },
    {
      id: "sim_integrado",
      cat: "simulados",
      icone: "layers",
      cor: "safira",
      nome: "Vestibular Completo Simulado",
      dica: "Finalize um Simulado Integrado completo da UFSM (P1+P2+P3 ou P1+P2 2023)",
      pct: (s) => (s.fezIntegrado ? 100 : 0),
      progresso: (s) => (s.fezIntegrado ? "Concluído" : "0 / 1 integrado"),
      ok: (s) => s.fezIntegrado
    },
    {
      id: "sim_evolucao",
      cat: "simulados",
      icone: "trending-up",
      cor: "dourada",
      nome: "Curva Ascendente",
      dica: "Supere o aproveitamento do seu simulado anterior em um novo simulado",
      pct: (s) => (s.evoluiuSimulado ? 100 : 0),
      progresso: (s) => (s.evoluiuSimulado ? "Evolução registrada" : "Realize 2+ simulados com evolução"),
      ok: (s) => s.evoluiuSimulado
    },

    // Marcos UFSM (4)
    {
      id: "r50",
      cat: "marcos",
      icone: "rocket",
      cor: "azul",
      nome: "50 Questões Resolvidas",
      dica: "Responda 50 questões oficiais do banco UFSM",
      pct: (s) => Math.min(100, Math.round((s.respondidas / 50) * 100)),
      progresso: (s) => `${Math.min(s.respondidas, 50)} / 50 questões`,
      ok: (s) => s.respondidas >= 50
    },
    {
      id: "r150",
      cat: "marcos",
      icone: "book-check",
      cor: "dourada",
      nome: "150 Questões Resolvidas",
      dica: "Supere a marca de 150 questões resolvidas das provas anteriores",
      pct: (s) => Math.min(100, Math.round((s.respondidas / 150) * 100)),
      progresso: (s) => `${Math.min(s.respondidas, 150)} / 150 questões`,
      ok: (s) => s.respondidas >= 150
    },
    {
      id: "n5",
      cat: "marcos",
      icone: "star",
      cor: "dourada",
      nome: "Estrategista Nível 5",
      dica: "Alcance o Nível 5 por meio de estudo consistente e missões",
      pct: () => Math.min(100, Math.round((calcularNivel(xp.total).nivel / 5) * 100)),
      progresso: () => `Nível ${calcularNivel(xp.total).nivel} / 5`,
      ok: () => calcularNivel(xp.total).nivel >= 5
    },
    {
      id: "zona_cota",
      cat: "marcos",
      icone: "graduation-cap",
      cor: "safira",
      nome: "Na Faixa de Classificação",
      dica: "Alcance em simulado a nota de corte histórica da sua cota alvo na UFSM",
      pct: (s) => (s.atingiuCorteCota ? 100 : Math.min(95, Math.round((s.melhorNota130 / Math.max(1, s.corteCota)) * 100))),
      progresso: (s) =>
        s.melhorNota130 > 0
          ? `Melhor: ${s.melhorNota130.toFixed(1).replace(".", ",")} / ${s.corteCota.toFixed(1).replace(".", ",")} pts`
          : "Realize um simulado para aferir",
      ok: (s) => s.atingiuCorteCota
    },

    /* ===================== Novas conquistas ===================== */

    // Consistência
    {
      id: "s20",
      cat: "consistencia",
      icone: "calendar-days",
      cor: "safira",
      nome: "20 Dias de Constância",
      dica: "Alcance 20 dias consecutivos de estudo (o Escudo de Constância conta)",
      pct: () => pctMeta(streak.maior, 20),
      progresso: () => `${Math.min(streak.maior || 0, 20)} / 20 dias`,
      ok: () => (streak.maior || 0) >= 20
    },

    // Domínio (acertos acumulados no banco oficial)
    {
      id: "a100",
      cat: "dominio",
      icone: "target",
      cor: "dourada",
      nome: "100 Acertos Confirmados",
      dica: "Tenha 100 questões oficiais diferentes com resposta correta",
      pct: (s) => pctMeta(s.acertos, 100),
      progresso: (s) => `${Math.min(s.acertos, 100)} / 100 acertos`,
      ok: (s) => s.acertos >= 100
    },
    {
      id: "a300",
      cat: "dominio",
      icone: "badge-check",
      cor: "safira",
      nome: "300 Acertos Confirmados",
      dica: "Tenha 300 questões oficiais diferentes com resposta correta",
      pct: (s) => pctMeta(s.acertos, 300),
      progresso: (s) => `${Math.min(s.acertos, 300)} / 300 acertos`,
      ok: (s) => s.acertos >= 300
    },

    // Revisão
    {
      id: "rev_50",
      cat: "revisao",
      icone: "repeat",
      cor: "safira",
      nome: "Mestre da Revisão Espaçada",
      dica: "Acerte 50 revisões espaçadas do Caderno de Erros (1, 7 e 30 dias)",
      pct: (s) => pctMeta(s.revisoesFeitas, 50),
      progresso: (s) => `${Math.min(s.revisoesFeitas, 50)} / 50 revisões`,
      ok: (s) => s.revisoesFeitas >= 50
    },

    // Simulados: faixas cumulativas de aproveitamento (50% → 90%)
    ...FAIXAS_SIMULADO.map((f) => ({
      id: `sim_pct_${f.pct}`,
      cat: "simulados",
      icone: f.icone,
      cor: f.cor,
      nome: f.nome,
      dica: `Alcance ${f.pct}% ou mais de acertos em um Simulado Oficial da UFSM${f.pct > 50 ? " (libera também as faixas anteriores)" : ""}`,
      pct: (s) => pctMeta(s.melhorAproveitamentoSim, f.pct),
      progresso: (s) =>
        s.simulados > 0 || s.melhorAproveitamentoSim > 0
          ? `Melhor: ${s.melhorAproveitamentoSim}% / ${f.pct}%`
          : "Realize um simulado para aferir",
      ok: (s) => s.melhorAproveitamentoSim >= f.pct
    })),
    {
      id: "sim_10",
      cat: "simulados",
      icone: "alarm-clock",
      cor: "safira",
      nome: "Resistência de Prova",
      dica: "Conclua 10 Simulados Oficiais Cronometrados",
      pct: (s) => pctMeta(s.simulados, 10),
      progresso: (s) => `${Math.min(s.simulados, 10)} / 10 simulados`,
      ok: (s) => s.simulados >= 10
    },
    {
      id: "sim_redacao",
      cat: "simulados",
      icone: "pen-line",
      cor: "dourada",
      nome: "Nota Completa com Redação",
      dica: "Informe a nota da redação em um simulado para calcular a nota final (0–130)",
      pct: (s) => (s.simComRedacao ? 100 : 0),
      progresso: (s) => (s.simComRedacao ? "Nota final calculada" : "0 / 1 simulado com redação"),
      ok: (s) => s.simComRedacao
    },

    // Trilhas de aprendizagem (Metas & Trilhas)
    {
      id: "trilha_5",
      cat: "trilhas",
      icone: "route",
      cor: "azul",
      nome: "Desbravador(a) de Trilhas",
      dica: "Conclua 5 trilhas de aprendizagem em Metas & Trilhas",
      pct: (s) => pctMeta(s.trilhasConcluidas, 5),
      progresso: (s) => `${Math.min(s.trilhasConcluidas, 5)} / 5 trilhas`,
      ok: (s) => s.trilhasConcluidas >= 5
    },
    {
      id: "trilha_15",
      cat: "trilhas",
      icone: "map",
      cor: "dourada",
      nome: "Meio Percurso do Edital",
      dica: "Conclua 15 trilhas de aprendizagem em Metas & Trilhas",
      pct: (s) => pctMeta(s.trilhasConcluidas, 15),
      progresso: (s) => `${Math.min(s.trilhasConcluidas, 15)} / 15 trilhas`,
      ok: (s) => s.trilhasConcluidas >= 15
    },
    {
      id: "trilhas_todas",
      cat: "trilhas",
      icone: "mountain",
      cor: "safira",
      nome: "Todas as Trilhas Concluídas",
      dica: "Conclua todas as 33 trilhas de aprendizagem disponíveis em Metas & Trilhas",
      pct: (s) => pctMeta(s.trilhasConcluidas, s.trilhasTotal),
      progresso: (s) => `${Math.min(s.trilhasConcluidas, s.trilhasTotal)} / ${s.trilhasTotal} trilhas`,
      ok: (s) => s.trilhasTotal > 0 && s.trilhasConcluidas >= s.trilhasTotal
    },

    // Matérias: exploração + domínio completo de cada matéria
    {
      id: "mat_explorador",
      cat: "materias",
      icone: "compass",
      cor: "azul",
      nome: "Explorador(a) do Edital",
      dica: "Resolva ao menos 1 questão de cada matéria do banco oficial",
      pct: (s) => pctMeta(s.materiasExploradas, s.materiasTotal),
      progresso: (s) => `${s.materiasExploradas} / ${s.materiasTotal || MATERIAS_CONQUISTA.length} matérias`,
      ok: (s) => s.materiasTotal > 0 && s.materiasExploradas >= s.materiasTotal
    },
    ...MATERIAS_CONQUISTA.map((m) => ({
      id: `mat_${m.slug}`,
      cat: "materias",
      icone: m.icone,
      cor: "dourada",
      nome: m.titulo,
      dica: `Resolva todas as questões válidas de ${m.materia} do banco oficial`,
      pct: (s) => {
        const st = statMateria(s, m.materia);
        return pctMeta(st.respondidas, st.total);
      },
      progresso: (s) => {
        const st = statMateria(s, m.materia);
        return `${st.respondidas} / ${st.total || "—"} questões`;
      },
      ok: (s) => {
        const st = statMateria(s, m.materia);
        return st.total > 0 && st.respondidas >= st.total;
      }
    })),

    // Marcos UFSM: banco completo, volume total e nível
    {
      id: "r300",
      cat: "marcos",
      icone: "library",
      cor: "dourada",
      nome: "300 Questões Resolvidas",
      dica: "Resolva 300 questões oficiais diferentes do banco UFSM",
      pct: (s) => pctMeta(s.respondidas, 300),
      progresso: (s) => `${Math.min(s.respondidas, 300)} / 300 questões`,
      ok: (s) => s.respondidas >= 300
    },
    {
      id: "banco_completo",
      cat: "marcos",
      icone: "trophy",
      cor: "safira",
      nome: "Banco UFSM Completo",
      dica: "Resolva todas as questões válidas do banco do vestibular (anuladas não contam; inclui Inglês e Espanhol)",
      pct: (s) => pctMeta(s.respondidas, s.totalBanco),
      progresso: (s) => `${Math.min(s.respondidas, s.totalBanco || s.respondidas)} / ${s.totalBanco || 789} questões`,
      ok: (s) => s.totalBanco > 0 && s.respondidas >= s.totalBanco
    },
    {
      id: "vol_400",
      cat: "marcos",
      icone: "layers",
      cor: "dourada",
      nome: "Volume de Estudo: 400",
      dica: "Resolva 400 questões no total, somando banco, revisões, simulados, provas de domínio e trilhas",
      pct: (s) => pctMeta(s.volumeTotal, 400),
      progresso: (s) => `${Math.min(s.volumeTotal, 400)} / 400 resoluções`,
      ok: (s) => s.volumeTotal >= 400
    },
    {
      id: "vol_800",
      cat: "marcos",
      icone: "flame",
      cor: "safira",
      nome: "Maratonista: 800 Questões",
      dica: "Resolva 800 questões no total, somando banco, revisões, simulados, provas de domínio e trilhas",
      pct: (s) => pctMeta(s.volumeTotal, 800),
      progresso: (s) =>
        `${Math.min(s.volumeTotal, 800)} / 800 (banco ${s.volumeBanco} · trilhas ${s.volumeTrilhas})`,
      ok: (s) => s.volumeTotal >= 800
    },
    {
      id: "n10",
      cat: "marcos",
      icone: "star",
      cor: "safira",
      nome: "Candidato(a) de Nível 10",
      dica: "Alcance o Nível 10 de XP com estudo, missões e conquistas",
      pct: () => pctMeta(calcularNivel(xp.total).nivel, 10),
      progresso: () => `Nível ${calcularNivel(xp.total).nivel} / 10`,
      ok: () => calcularNivel(xp.total).nivel >= 10
    }
  ];

  let conquistadas = ler(CHAVE_CONQUISTAS, []);

  /* Trilhas (medtrack.html): usa a contagem publicada pelo próprio painel de
     Trilhas (a mesma do ranking e do badge "x/33"); se ainda não houver, estima
     pelas verificações aprovadas. Questões das trilhas = soma das sessões. */
  const DISCIPLINAS_TRILHAS = ["fil_soc", "geo", "hist", "bio", "fis", "qui", "mat", "arte_ef", "ing", "esp", "port", "lit"];
  const UNIDADES_POR_DISCIPLINA = 3;

  function estatisticasTrilhas(mt) {
    let unif = null;
    try {
      unif = window.UFSMCore ? window.UFSMCore.loadUnifiedState() : null;
    } catch (_) {}
    const ms = (unif && unif.medtrackStats) || {};
    const lingua = (mt && mt.profile && mt.profile.linguaEstrangeira) || (unif && unif.linguaEstrangeira) || "ing";
    const ignorar = lingua === "esp" ? "ing" : "esp";
    const discsAtivas = DISCIPLINAS_TRILHAS.filter((d) => d !== ignorar);
    const totalEstimado = discsAtivas.length * UNIDADES_POR_DISCIPLINA; // 33

    let concluidas = 0;
    let total = totalEstimado;
    if (typeof ms.trilhasConcluidas === "number" && Number.isFinite(ms.trilhasConcluidas)) {
      concluidas = Math.max(0, Math.floor(ms.trilhasConcluidas));
      if (typeof ms.trilhasTotal === "number" && ms.trilhasTotal > 0) total = Math.floor(ms.trilhasTotal);
    } else if (mt && mt.progressoUnidades) {
      const limiar = (mt.config && mt.config.limiarDominio) || 80;
      Object.entries(mt.progressoUnidades).forEach(([uid, p]) => {
        const disc = String(uid).replace(/^u_/, "").replace(/_\d+$/, "");
        if (!discsAtivas.includes(disc) || !p) return;
        if (typeof p.melhorVerificacaoPct === "number" && p.melhorVerificacaoPct >= limiar) concluidas++;
      });
    }

    let respondidas = 0;
    if (mt && Array.isArray(mt.historico)) {
      mt.historico.forEach((h) => {
        if (h && typeof h.total === "number" && h.total > 0) respondidas += h.total;
      });
    } else {
      respondidas = Math.max(0, Number(ms.respondidas) || 0);
    }
    return { concluidas: Math.min(concluidas, total), total, respondidas };
  }

  // Toda resolução registrada no banco (questões avulsas, refeitas, revisões do
  // Caderno de Erros, simulados e provas de domínio) entra no histórico diário.
  function volumeResolucoesBanco(uf) {
    let total = 0;
    Object.values((uf && uf.historicoDiario) || {}).forEach((d) => {
      if (!d || typeof d !== "object") return;
      const soma = (Number(d.acertos) || 0) + (Number(d.erros) || 0);
      total += Math.max(soma, Number(d.respondidas) || 0);
    });
    return total;
  }

  function estatisticasGlobaisConquistas() {
    const diag = diagnosticarEstudante();
    const uf = window.UFSM && window.UFSM.estado;
    const sims = (uf && Array.isArray(uf.simulados)) ? uf.simulados : [];
    const ciclos = (uf && Array.isArray(uf.ciclos)) ? uf.ciclos : [];
    const ehCompleto = (item) =>
      window.UFSMCore && typeof window.UFSMCore.ehSimuladoCompleto === "function"
        ? window.UFSMCore.ehSimuladoCompleto(item)
        : Boolean(item && (item.ehCiclo ? item.status === "concluido" : item.integrado));
    const completos = [
      ...ciclos.filter((c) => c && c.status === "concluido"),
      ...sims.filter((s) => ehCompleto(s)),
    ];
    const fezIntegrado = completos.length > 0;
    let evoluiuSimulado = false;
    if (sims.length >= 2) {
      for (let i = 0; i < sims.length - 1; i++) {
        if ((sims[i].aproveitamento || 0) > (sims[i + 1].aproveitamento || 0)) {
          evoluiuSimulado = true;
          break;
        }
      }
    }
    const plan = window.UFSMCore ? window.UFSMCore.calcGoalPlan() : { notaMinCota: 69.1 };
    const tematicosEtapa3 = Object.values(etapasTematicosPremiadas || {}).filter((v) => v >= 3).length;

    // Integrar domínios e gabaritos (100%) verificados nas Trilhas do MedTrack
    const discDominadasSet = new Set(
      Object.keys(estadoDominio.materiasDominadas || {}).map((m) => String(m).trim().toLowerCase())
    );
    let perfeitosMedtrack = 0;
    let mt = null;
    try {
      const mtKey = (window.UFSMCore && window.UFSMCore.MEDTRACK_KEY) || "medtrack_ufsm_2027_v1";
      const mtRaw = localStorage.getItem(mtKey);
      if (mtRaw) {
        mt = JSON.parse(mtRaw);
        const progUnidades = (mt && mt.progressoUnidades) || {};
        const mapaDiscMedtrack = {
          fil_soc: "filosofia e sociologia",
          geo: "geografia",
          hist: "história",
          bio: "biologia",
          fis: "física",
          qui: "química",
          mat: "matemática",
          arte_ef: "artes e educação física",
          ing: "língua estrangeira (inglês)",
          esp: "língua estrangeira (espanhol)",
          port: "língua portuguesa",
          lit: "literatura"
        };
        Object.entries(progUnidades).forEach(([uid, p]) => {
          if (!p || typeof p !== "object") return;
          const melhor = typeof p.melhorVerificacaoPct === "number" ? p.melhorVerificacaoPct : null;
          const ultima = typeof p.ultimaVerificacaoPct === "number" ? p.ultimaVerificacaoPct : null;
          const aprovado = (melhor !== null && melhor >= 80) || (p.verificacaoFeita && ultima !== null && ultima >= 80);
          if (aprovado) {
            const slug = String(uid).replace(/^u_/, "").replace(/_\d+$/, "");
            discDominadasSet.add(mapaDiscMedtrack[slug] || slug);
          }
          if ((melhor !== null && melhor >= 100) || (p.verificacaoFeita && ultima !== null && ultima >= 100)) {
            perfeitosMedtrack++;
          }
        });
      }
    } catch (_) {}

    const trilhas = estatisticasTrilhas(mt);
    const volumeBanco = volumeResolucoesBanco(uf);
    let totalBanco = 0;
    let materiasExploradas = 0;
    diag.porMateria.forEach((m) => {
      totalBanco += m.total;
      if (m.respondidas > 0) materiasExploradas++;
    });
    const melhorAproveitamentoSim = Math.max(
      Number(estadoDominio.melhorAproveitamentoSimulado) || 0,
      ...sims.map((s) => Number(s.aproveitamento) || 0)
    );
    const simComRedacao = completos.some(
      (s) => s.redacaoStatus === "informada" && (typeof s.escoreFinal130 === "number" || typeof s.escoreFinalEscala === "number")
    );

    return {
      porMateria: diag.porMateria,
      totalBanco,
      materiasExploradas,
      materiasTotal: diag.porMateria.size,
      melhorAproveitamentoSim,
      simComRedacao,
      trilhasConcluidas: trilhas.concluidas,
      trilhasTotal: trilhas.total,
      volumeBanco,
      volumeTrilhas: trilhas.respondidas,
      volumeTotal: volumeBanco + trilhas.respondidas,
      respondidas: diag.respondidas,
      acertos: diag.acertos,
      dominadas30d: diag.dominadas30d,
      simulados: sims.length,
      fezIntegrado,
      evoluiuSimulado,
      materiasDom: discDominadasSet.size,
      perfeitos5: (estadoDominio.totalPerfeitos5de5 || 0) + perfeitosMedtrack,
      revisoesFeitas: estadoDominio.revisoesEspacadasConcluidas || 0,
      maiorSeq: Math.max(missoes.sequenciaAtual || 0, estadoDominio.maiorSequenciaAcertos || 0),
      tematicosEtapa3,
      melhorNota130: diag.melhorNotaSimulado130 || 0,
      corteCota: plan.notaMinCota || 69.1,
      atingiuCorteCota: diag.melhorNotaSimulado130 > 0 && diag.melhorNotaSimulado130 >= (plan.notaMinCota || 69.1)
    };
  }

  function verificarConquistas(silencioso) {
    // Relê o armazenamento para não perder desbloqueios feitos em outra aba
    const salvas = ler(CHAVE_CONQUISTAS, []);
    if (Array.isArray(salvas)) {
      salvas.forEach((id) => {
        if (!conquistadas.includes(id)) conquistadas.push(id);
      });
    }
    const s = estatisticasGlobaisConquistas();
    const idsValidos = new Set(CONQUISTAS.map((c) => c.id));
    conquistadas = conquistadas.filter((id) => idsValidos.has(id));
    const novas = [];
    CONQUISTAS.forEach((c) => {
      let ok = false;
      try {
        ok = !conquistadas.includes(c.id) && Boolean(c.ok(s));
      } catch (_) {
        ok = false;
      }
      if (ok) {
        conquistadas.push(c.id);
        novas.push(c);
      }
    });
    if (novas.length) {
      gravar(CHAVE_CONQUISTAS, conquistadas);
      const xpGanhoTotal = novas.length * 30;
      if (novas.length === 1) {
        toast("ok", `Conquista desbloqueada: ${novas[0].nome} (+30 XP)`);
        ganharXP(30, `conquista: ${novas[0].nome}`, true);
      } else if (!silencioso && novas.length <= 5) {
        novas.forEach((c) => {
          toast("ok", `Conquista desbloqueada: ${c.nome} (+30 XP)`);
          ganharXP(30, `conquista: ${c.nome}`, true);
        });
      } else {
        toast("ok", `${novas.length} conquistas desbloqueadas! (+${xpGanhoTotal} XP)`);
        ganharXP(xpGanhoTotal, `${novas.length} conquistas`, true);
      }
    }
    renderizarConquistas();
  }

  /* ---------- Ações diretas de navegação a partir de Missões e Desafios ---------- */
  function executarAcaoMissao(acao, param) {
    if (!window.UFSM) return;
    if (acao === "materia" && param) {
      window.UFSM.estudarMateria(param);
    } else if (acao === "revisao_hoje" && typeof window.UFSM.iniciarRevisaoHoje === "function") {
      window.UFSM.iniciarRevisaoHoje();
    } else if (acao === "abrir_caderno") {
      window.UFSM.alternarModo("caderno");
    } else if (acao === "central_dominio") {
      abrirCentralDesafiosNoPerfil();
    } else {
      window.UFSM.alternarModo("prova");
    }
  }

  function iniciarProvaDominioMateria(materia) {
    if (!window.UFSM || typeof window.UFSM.iniciarDesafioQuestoes !== "function") return;
    const { bancoQuestoes, progresso } = window.UFSM.estado;
    const candidatas = bancoQuestoes.filter(
      (q) => String(q.gabarito || "").toUpperCase() !== "ANULADA" && q.materia === materia
    );
    if (candidatas.length < 3) {
      toast("warn", `Poucas questões disponíveis para Prova de Domínio em ${materia}.`);
      return;
    }
    // Prioriza questões não respondidas ou erradas anteriormente para exigir conhecimento genuíno
    const naoFeitasOuErradas = candidatas.filter((q) => !progresso[q.id] || !progresso[q.id].correta);
    const feitasCertas = candidatas.filter((q) => progresso[q.id] && progresso[q.id].correta);
    const embaralhar = (arr) => [...arr].sort(() => Math.random() - 0.5);
    const tamanho = Math.min(5, candidatas.length);
    const selecionadas = [...embaralhar(naoFeitasOuErradas), ...embaralhar(feitasCertas)].slice(0, tamanho);
    const metaMin = Math.ceil(tamanho * 0.8);

    window.UFSM.iniciarDesafioQuestoes({
      titulo: `Prova de Domínio — ${materia}`,
      subtitulo: `Responda às ${tamanho} questões sem gabarito imediato · Aprovação exige ≥ ${metaMin}/${tamanho} acertos (80%)`,
      idsQuestoes: selecionadas.map((q) => q.id),
      modoDominio: true,
      metaAcertos: metaMin,
      chaveDesafio: `dom_${materia}`,
      materiaAlvo: materia
    });
  }

  function iniciarCadernoTematico(idDesafio) {
    const desafio = DESAFIOS_TEMATICOS.find((d) => d.id === idDesafio);
    if (!desafio || !window.UFSM || typeof window.UFSM.iniciarDesafioQuestoes !== "function") return;
    const info = calcularProgressoTematico(desafio);
    if (info.questoes.length === 0) return;

    // Coloca primeiro as não respondidas e as erradas para otimizar o avanço
    const prog = window.UFSM.estado.progresso || {};
    const ordenadas = [...info.questoes].sort((a, b) => {
      const sa = !prog[a.id] ? 0 : !prog[a.id].correta ? 1 : 2;
      const sb = !prog[b.id] ? 0 : !prog[b.id].correta ? 1 : 2;
      return sa - sb;
    });

    window.UFSM.iniciarDesafioQuestoes({
      titulo: `Caderno Temático — ${desafio.titulo}`,
      subtitulo: `${desafio.area} · Etapas: ${desafio.etapas.join(" → ")} acertos (${info.acertos}/${info.total} concluídos)`,
      idsQuestoes: ordenadas.map((q) => q.id),
      modoDominio: false,
      chaveDesafio: desafio.id,
      materiaAlvo: null
    });
  }

  function abrirCentralDesafiosNoPerfil() {
    if (window.UFSM) window.UFSM.alternarModo("perfil");
    const btn = document.querySelector('.subaba-perfil[data-aba-perfil="missoes_desafios"]');
    if (btn) btn.click();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---------- Renderização de Missões Diárias e Semanais ---------- */
  function htmlCardMissao(m, mostrarBotaoAcao = true) {
    const pct = Math.min(100, Math.round((m.progresso / Math.max(1, m.meta)) * 100));
    const iconeNome = (m.concluida ? "check-circle-2" : (m.icone || "target")).toLowerCase();
    return `
      <div class="card-missao ${m.concluida ? "concluida" : ""}">
        <div class="missao-cabecalho">
          <span class="missao-categoria-tag">${m.categoria || "Missão"}</span>
          <span class="pill ${m.concluida ? "green" : "violet"}">+${m.xp} XP</span>
        </div>
        <div class="missao-titulo mt-4">
          <i data-lucide="${iconeNome}" class="icone-lucide icone-sm missao-icone ${m.concluida ? "icone-ok" : ""}"></i>
          <span>${m.titulo}</span>
        </div>
        ${m.detalhe ? `<p class="missao-detalhe-texto">${m.detalhe}</p>` : ""}
        <div class="trilha-progresso">
          <div class="preenchimento-progresso ${m.concluida ? "faixa-green" : ""}" style="width:${pct}%"></div>
        </div>
        <div class="missao-rodape">
          <span>${m.progresso} / ${m.meta} · ${m.concluida ? "Concluída ✓" : pct + "%"}</span>
          ${!m.concluida && mostrarBotaoAcao && m.acao ? `
            <button type="button" class="btn-acao-missao" data-acao="${m.acao}" data-param="${m.acaoParam || ""}">
              ${m.acaoRotulo || "Ir"} →
            </button>
          ` : ""}
        </div>
      </div>`;
  }

  function conectarBotoesAcaoMissao(container) {
    if (!container) return;
    container.querySelectorAll(".btn-acao-missao").forEach((btn) => {
      btn.addEventListener("click", () => {
        executarAcaoMissao(btn.dataset.acao, btn.dataset.param);
      });
    });
  }

  function renderizarMissoes() {
    const htmlDiarias = missoes.itens.map((m) => htmlCardMissao(m, true)).join("");
    ["grade-missoes-estudo", "grade-missoes-perfil"].forEach((id) => {
      const e = $(id);
      if (e) {
        e.innerHTML = htmlDiarias;
        conectarBotoesAcaoMissao(e);
      }
    });

    const elSemEstudo = $("grade-semanais-estudo");
    if (elSemEstudo) {
      elSemEstudo.innerHTML = semanais.itens.map((sm) => htmlCardMissao(sm, false)).join("");
    }

    const elTemEstudo = $("grade-tematicos-estudo");
    if (elTemEstudo) {
      elTemEstudo.innerHTML = renderizarResumoTematicosCompacto();
      conectarBotoesDesafios(elTemEstudo);
    }

    const feitasDia = missoes.itens.filter((m) => m.concluida).length;
    const feitasSem = semanais.itens.filter((m) => m.concluida).length;
    const r = $("resumo-missoes-topo");
    if (r) {
      r.textContent = `Hoje: ${feitasDia}/${missoes.itens.length} concluídas · Semana: ${feitasSem}/${semanais.itens.length}`;
    }
    const d = $("perfil-data-missoes");
    if (d) d.textContent = `Hoje · ${feitasDia}/${missoes.itens.length}`;
    atualizarIcones();
  }

  function renderizarResumoTematicosCompacto() {
    const diag = diagnosticarEstudante();
    const materiaSugerida = diag.materiaMaisFraca
      ? diag.materiaMaisFraca.nome
      : (diag.materiaEmEvolucao ? diag.materiaEmEvolucao.nome : "Biologia");

    return `
      <div class="gaveta-dominio-destaque">
        <div>
          <strong>Prova de Domínio Recomendada: ${materiaSugerida}</strong>
          <p class="texto-suave texto-pequeno">Responda 5 questões sem consulta imediata e acerte ao menos 4 (80%) para conquistar o Selo de Domínio Verificado (+90 XP).</p>
        </div>
        <button type="button" class="botao-primario botao-pequeno btn-iniciar-dominio-mat" data-materia="${materiaSugerida}">
          Iniciar Prova de Domínio (5q)
        </button>
      </div>
      <div class="grade-tematicos-compacta mt-12">
        ${DESAFIOS_TEMATICOS.slice(0, 4).map((t) => {
          const p = calcularProgressoTematico(t);
          const alvo = t.etapas[Math.min(p.etapaAtual, 2)];
          return `
            <div class="card-tematico-mini">
              <div>
                <span class="missao-categoria-tag">${t.area} · Etapa ${p.etapaAtual}/3</span>
                <strong>${t.titulo}</strong>
                <span class="texto-suave texto-pequeno">${p.acertos} acertos (próx. marco: ${alvo})</span>
              </div>
              <button type="button" class="botao-secundario botao-pequeno btn-iniciar-tematico" data-tema="${t.id}">
                Praticar
              </button>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  function conectarBotoesDesafios(container) {
    if (!container) return;
    container.querySelectorAll(".btn-iniciar-dominio-mat").forEach((btn) => {
      btn.addEventListener("click", () => iniciarProvaDominioMateria(btn.dataset.materia));
    });
    container.querySelectorAll(".btn-iniciar-tematico").forEach((btn) => {
      btn.addEventListener("click", () => iniciarCadernoTematico(btn.dataset.tema));
    });
  }

  /* ---------- Central Completa de Gamificação no Perfil ---------- */
  function renderizarCentralGamificacao() {
    const root = $("central-gamificacao-perfil");
    if (!root) return;

    const diag = diagnosticarEstudante();
    const marcos = obterMarcosLongoPrazo();
    const nInfo = calcularNivel(xp.total);
    const qtdDominadas = Object.keys(estadoDominio.materiasDominadas || {}).length;

    const materiasParaDominio = ORDEM_MATERIAS.filter((m) => {
      const info = diag.porMateria.get(m);
      return !info || info.total >= 3;
    });

    root.innerHTML = `
      <!-- Cabeçalho de Status Pedagógico & Ritmo Sustentável -->
      <div class="cartao gamif-hero-card">
        <div class="gamif-hero-grid">
          <div>
            <span class="pill accent">${nInfo.patamar.titulo} · Nível ${nInfo.nivel}</span>
            <h2 class="titulo-cartao mt-8">Central de Missões, Desafios e Jornada 2027</h2>
            <p class="texto-suave texto-pequeno">
              Objetivos personalizados conforme suas lacunas reais, revisão espaçada e evolução rumo à aprovação na UFSM — sem pontuação artificial.
            </p>
          </div>
          <div class="gamif-escudo-card">
            <div class="gamif-escudo-topo">
              <i data-lucide="shield" class="icone-lucide icone-sm"></i>
              <strong>Escudo de Constância: ${streak.escudos} / 2</strong>
            </div>
            <p class="texto-suave texto-pequeno">
              Precisou descansar ou teve um imprevisto por 1 dia? O escudo protege automaticamente sua ofensiva. A cada 5 dias estudados você ganha +1 escudo.
            </p>
          </div>
        </div>
      </div>

      <!-- 1. Missões Diárias Adaptativas -->
      <div class="cartao mt-12">
        <div class="cabecalho-secao-cartao">
          <div>
            <h3 class="titulo-cartao">Missões Diárias Personalizadas</h3>
            <p class="texto-suave texto-pequeno">
              Adaptadas às suas matérias prioritárias e revisões vencidas hoje. Concluir todas concede +50 XP de bônus.
            </p>
          </div>
          <div class="flex-linha">
            <button type="button" class="botao-secundario botao-pequeno" id="btn-recalibrar-missoes" title="Atualizar missões com base nos seus erros e progresso atuais">
              Recalibrar com meu desempenho
            </button>
          </div>
        </div>
        <div id="central-grade-diarias" class="grade-missoes grade-missoes-2col mt-12">
          ${missoes.itens.map((m) => htmlCardMissao(m, true)).join("")}
        </div>
      </div>

      <!-- 2. Missões Semanais -->
      <div class="cartao mt-12">
        <div class="cabecalho-secao-cartao">
          <div>
            <h3 class="titulo-cartao">Metas da Semana (Segunda a Domingo)</h3>
            <p class="texto-suave texto-pequeno">
              Planejadas para equilibrar hábito, volume qualificado, revisão espaçada e simulação real (+100 XP ao fechar a semana).
            </p>
          </div>
          <span class="pill green">${semanais.diasEstudadosSemana.length} dia(s) ativo(s) nesta semana</span>
        </div>
        <div class="grade-missoes grade-missoes-2col mt-12">
          ${semanais.itens.map((sm) => htmlCardMissao(sm, false)).join("")}
        </div>
      </div>

      <!-- 3. Desafios de Domínio (Provas de Maestria sem consulta imediata) -->
      <div class="cartao mt-12">
        <div class="cabecalho-secao-cartao">
          <div>
            <h3 class="titulo-cartao">Desafios de Domínio — Comprove seu Conhecimento</h3>
            <p class="texto-suave texto-pequeno">
              Bateria fechada de <strong>5 questões reais sem gabarito imediato</strong> (priorizando questões inéditas ou que você já errou). Acerte ao menos <strong>4 de 5 (≥80%)</strong> para conquistar o <strong>Selo de Domínio Verificado</strong> (+90 a +120 XP).
            </p>
          </div>
          <span class="pill amber">${qtdDominadas} / ${materiasParaDominio.length} disciplinas verificadas</span>
        </div>
        <div class="grade-provas-dominio mt-12">
          ${materiasParaDominio.map((mat) => {
            const dom = estadoDominio.materiasDominadas && estadoDominio.materiasDominadas[mat];
            const stMat = diag.porMateria.get(mat) || { respondidas: 0, acertos: 0, total: 0 };
            const pctGeral = stMat.respondidas > 0 ? Math.round((stMat.acertos / stMat.respondidas) * 100) : null;
            return `
              <div class="card-prova-dominio ${dom ? "dominada" : ""}">
                <div class="prova-dominio-topo">
                  <strong>${mat}</strong>
                  <span class="pill ${dom ? "green" : "etiqueta-calma"}">
                    ${dom ? `✓ Verificado (${dom.melhorPct}%)` : (pctGeral !== null ? `Histórico: ${pctGeral}%` : "A verificar")}
                  </span>
                </div>
                <div class="prova-dominio-rodape">
                  <span class="texto-suave texto-pequeno">
                    ${dom ? `Conquistado em ${dom.data.split("-").reverse().join("/")}` : `${stMat.total}q no banco`}
                  </span>
                  <button type="button" class="${dom ? "botao-secundario" : "botao-primario"} botao-pequeno btn-iniciar-dominio-mat" data-materia="${mat}">
                    ${dom ? "Revalidar (5q)" : "Desafiar (5q)"}
                  </button>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <!-- 4. Desafios Temáticos do Edital UFSM -->
      <div class="cartao mt-12">
        <div class="cabecalho-secao-cartao">
          <div>
            <h3 class="titulo-cartao">Desafios Temáticos do Edital UFSM</h3>
            <p class="texto-suave texto-pequeno">
              Cadernos transversais que reúnem questões recorrentes das provas da UFSM em 3 etapas progressivas: <strong>1. Base</strong> → <strong>2. Consolidação</strong> → <strong>3. Domínio (≥65%)</strong>.
            </p>
          </div>
        </div>
        <div class="grade-desafios-tematicos mt-12">
          ${DESAFIOS_TEMATICOS.map((d) => {
            const p = calcularProgressoTematico(d);
            const metaProx = d.etapas[Math.min(p.etapaAtual, 2)];
            const pctBarra = Math.min(100, Math.round((p.acertos / Math.max(1, d.etapas[2])) * 100));
            const rotulosEtapa = ["Iniciando", "Etapa 1 · Base", "Etapa 2 · Consolidação", "Etapa 3 · Domínio Completo"];
            return `
              <div class="card-desafio-tematico ${p.etapaAtual >= 3 ? "tematico-completo" : ""}">
                <div class="tematico-cabecalho">
                  <div>
                    <span class="missao-categoria-tag">${d.area}</span>
                    <h4>${d.titulo}</h4>
                  </div>
                  <span class="pill ${p.etapaAtual >= 3 ? "green" : p.etapaAtual >= 1 ? "amber" : ""}">
                    ${rotulosEtapa[p.etapaAtual]}
                  </span>
                </div>
                <p class="texto-suave texto-pequeno">${d.descricao}</p>
                <div class="tematico-marcos-linha">
                  <span class="${p.etapaAtual >= 1 ? "marco-ok" : ""}">① ${d.etapas[0]} acertos (+${d.xpEtapas[0]} XP)</span>
                  <span class="${p.etapaAtual >= 2 ? "marco-ok" : ""}">② ${d.etapas[1]} acertos (+${d.xpEtapas[1]} XP)</span>
                  <span class="${p.etapaAtual >= 3 ? "marco-ok" : ""}">③ ${d.etapas[2]} acertos e ≥65% (+${d.xpEtapas[2]} XP)</span>
                </div>
                <div class="trilha-progresso">
                  <div class="preenchimento-progresso ${p.etapaAtual >= 3 ? "faixa-green" : ""}" style="width:${pctBarra}%"></div>
                </div>
                <div class="missao-rodape">
                  <span>${p.acertos} acertos de ${p.total}q no eixo (${p.respondidas > 0 ? p.pct + "% de precisão" : "ainda não iniciado"}) · Próx.: ${metaProx}</span>
                  <button type="button" class="botao-primario botao-pequeno btn-iniciar-tematico" data-tema="${d.id}">
                    Praticar eixo →
                  </button>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <!-- 5. Objetivos de Longo Prazo até o Vestibular 2027 -->
      <div class="cartao mt-12">
        <div class="cabecalho-secao-cartao">
          <div>
            <h3 class="titulo-cartao">Objetivos de Longo Prazo — Rumo ao Vestibular UFSM 2027</h3>
            <p class="texto-suave texto-pequeno">
              Seis marcos estruturantes que guiam sua preparação completa até o dia da prova oficial.
            </p>
          </div>
          <span class="pill green">${marcos.filter((m) => m.concluido).length} de ${marcos.length} marcos concluídos</span>
        </div>
        <div class="lista-marcos-longo-prazo mt-12">
          ${marcos.map((mc) => {
            const pct = Math.min(100, Math.round((mc.atual / Math.max(1, mc.meta)) * 100));
            return `
              <div class="item-marco-longo ${mc.concluido ? "concluido" : ""}">
                <div class="marco-longo-esq">
                  <span class="marco-etapa-badge ${mc.concluido ? "ok" : ""}">${mc.concluido ? "✓" : mc.etapa}</span>
                </div>
                <div class="marco-longo-corpo">
                  <div class="marco-longo-topo">
                    <strong>${mc.titulo}</strong>
                    <span class="pill ${mc.concluido ? "green" : "violet"}">${mc.concluido ? "Concluído" : `+${mc.xp} XP`}</span>
                  </div>
                  <p class="texto-suave texto-pequeno">${mc.descricao}</p>
                  <div class="trilha-progresso mt-6">
                    <div class="preenchimento-progresso ${mc.concluido ? "faixa-green" : ""}" style="width:${pct}%"></div>
                  </div>
                  <span class="texto-suave texto-pequeno">${mc.rotuloProgresso}</span>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;

    conectarBotoesAcaoMissao(root.querySelector("#central-grade-diarias"));
    conectarBotoesDesafios(root);

    const btnRecalib = root.querySelector("#btn-recalibrar-missoes");
    if (btnRecalib) {
      btnRecalib.addEventListener("click", () => {
        const antigasConcluidas = missoes.itens.filter((m) => m.concluida);
        const novas = criarMissoesAdaptativasDoDia();
        // Preserva missões já concluídas hoje para nunca perder progresso
        antigasConcluidas.forEach((ac) => {
          const idx = novas.itens.findIndex((x) => x.id === ac.id || x.categoria === ac.categoria);
          if (idx >= 0) novas.itens[idx] = ac;
        });
        missoes = novas;
        gravar(CHAVE_MISSOES, missoes);
        renderizarMissoes();
        renderizarCentralGamificacao();
        toast("ok", "Missões diárias recalibradas com base no seu desempenho atual!");
      });
    }

    atualizarIcones();
  }

  /* ---------- Renderização de Conquistas Categorizadas ---------- */
  function renderizarConquistas() {
    const s = estatisticasGlobaisConquistas();
    const total = CONQUISTAS.length;
    const n = conquistadas.length;

    const pillPerfil = $("perfil-pill-conquistas");
    if (pillPerfil) pillPerfil.textContent = `${n}/${total} conquistas`;

    const topo = $("conquistas-contador-topo");
    if (topo) topo.textContent = `${n} de ${total} desbloqueadas`;

    const badge = $("badge-conquistas");
    if (badge) {
      badge.textContent = n;
      badge.classList.toggle("oculto", n === 0);
    }

    const barraCat = $("filtros-conquistas-categorias");
    if (barraCat) {
      barraCat.innerHTML = CATEGORIAS_CONQUISTAS.map((cat) => {
        const qtdCat = cat.id === "todas" ? total : CONQUISTAS.filter((c) => c.cat === cat.id).length;
        const okCat = cat.id === "todas"
          ? n
          : CONQUISTAS.filter((c) => c.cat === cat.id && conquistadas.includes(c.id)).length;
        return `
          <button type="button" class="chip-categoria-conquista ${filtroCategoriaConquista === cat.id ? "ativa" : ""}" data-cat="${cat.id}">
            ${cat.rotulo} <span>(${okCat}/${qtdCat})</span>
          </button>
        `;
      }).join("");
      barraCat.querySelectorAll(".chip-categoria-conquista").forEach((btn) => {
        btn.addEventListener("click", () => {
          filtroCategoriaConquista = btn.dataset.cat;
          renderizarConquistas();
        });
      });
    }

    const grade = $("grade-conquistas");
    if (!grade) return;

    const visiveis = CONQUISTAS.filter(
      (c) => filtroCategoriaConquista === "todas" || c.cat === filtroCategoriaConquista
    );

    grade.innerHTML = visiveis.map((c) => {
      const ok = conquistadas.includes(c.id);
      const pct = ok ? 100 : Math.max(0, Math.min(99, c.pct ? c.pct(s) : 0));
      const classeBorda = ok
        ? c.cor === "safira"
          ? "desbloqueada-safira"
          : c.cor === "dourada"
            ? "desbloqueada-ouro"
            : "desbloqueada-azul"
        : "bloqueada";
      const pillCor = ok ? (c.cor === "safira" ? "green" : c.cor === "dourada" ? "amber" : "accent") : "";
      const iconeLucide = (ok ? c.icone : "lock").toLowerCase();
      return `
        <div class="card-conquista ${ok ? "desbloqueada " + classeBorda : "bloqueada"}">
          <div class="conquista-icone">
            <i data-lucide="${iconeLucide}" class="icone-lucide icone-md"></i>
          </div>
          <div class="conquista-corpo">
            <div class="conquista-topo-linha">
              <strong>${c.nome}</strong>
              <span class="pill ${pillCor}">
                ${ok ? "Conquistada" : pct + "%"}
              </span>
            </div>
            <p class="conquista-dica">${c.dica}</p>
            <div class="trilha-progresso trilha-conquista-mini">
              <div class="preenchimento-progresso ${ok ? "faixa-green" : ""}" style="width:${pct}%"></div>
            </div>
            <span class="conquista-progresso">${c.progresso(s)}</span>
          </div>
        </div>`;
    }).join("");
    atualizarIcones();
  }

  /* ---------- Trilha de Domínio por Matéria (UFSM) ---------- */
  const ORDEM_MATERIAS = [
    "Língua Portuguesa",
    "Literatura",
    "Matemática",
    "Física",
    "Química",
    "Biologia",
    "História",
    "Geografia",
    "Filosofia",
    "Sociologia",
    "Língua Inglesa",
    "Língua Espanhola",
    "Artes",
    "Educação Física",
    "Tecnologias Digitais"
  ];

  const ICONES_MATERIA = {
    "Língua Portuguesa": "book-open",
    "Literatura": "feather",
    "Matemática": "calculator",
    "Física": "atom",
    "Química": "flask-conical",
    "Biologia": "dna",
    "História": "landmark",
    "Geografia": "globe-2",
    "Filosofia": "brain",
    "Sociologia": "users",
    "Língua Inglesa": "languages",
    "Língua Espanhola": "languages",
    "Artes": "palette",
    "Educação Física": "activity",
    "Tecnologias Digitais": "cpu"
  };

  function renderizarTrilha() {
    const grade = $("grade-trilha-materias");
    if (!grade || !window.UFSM) return;
    const { bancoQuestoes, progresso } = window.UFSM.estado;
    const mapa = new Map();

    bancoQuestoes.forEach((q) => {
      if (String(q.gabarito || "").toUpperCase() === "ANULADA") return;
      const m = q.materia || "Outras";
      if (!mapa.has(m)) mapa.set(m, { total: 0, acertos: 0, respondidas: 0 });
      const item = mapa.get(m);
      item.total++;
      const r = progresso[q.id];
      if (r) {
        item.respondidas++;
        if (r.correta) item.acertos++;
      }
    });

    const ordenadas = [...mapa.entries()].sort((a, b) => {
      const ia = ORDEM_MATERIAS.indexOf(a[0]);
      const ib = ORDEM_MATERIAS.indexOf(b[0]);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a[0].localeCompare(b[0]);
    });

    grade.innerHTML = ordenadas.map(([nome, d]) => {
      const pctAprov = d.respondidas > 0 ? Math.round((d.acertos / d.respondidas) * 100) : 0;
      const pctCobertura = d.total ? Math.round((d.respondidas / d.total) * 100) : 0;
      const faixa = d.respondidas === 0 ? "neutral" : pctAprov >= 70 ? "green" : pctAprov >= 40 ? "amber" : "rose";
      const icone = ICONES_MATERIA[nome] || "book";
      const dom = estadoDominio.materiasDominadas && estadoDominio.materiasDominadas[nome];
      return `
        <div class="card-trilha-materia status-${faixa}">
          <div class="trilha-materia-topo">
            <div class="trilha-materia-titulo">
              <span class="trilha-icone-box faixa-bg-${faixa === "neutral" ? "amber" : faixa}">
                <i data-lucide="${icone}" class="icone-lucide icone-sm"></i>
              </span>
              <div>
                <strong>${nome}</strong>
                ${dom ? `<span class="selo-dominio-inline">✓ Domínio Verificado (${dom.melhorPct}%)</span>` : ""}
              </div>
            </div>
            <span class="pill ${faixa === "neutral" ? "" : faixa}">${d.respondidas > 0 ? pctAprov + "% acerto" : "Não iniciada"}</span>
          </div>
          <div class="trilha-progresso">
            <div class="preenchimento-progresso ${faixa === "neutral" ? "" : "faixa-" + faixa}" style="width:${pctCobertura}%"></div>
          </div>
          <div class="trilha-materia-rodape">
            <div class="trilha-materia-detalhes">
              <span>${d.acertos} acertos</span>
              <span>${d.respondidas}/${d.total} feitas (${pctCobertura}%)</span>
            </div>
            <div class="flex-linha" style="gap:6px">
              ${d.total >= 3 ? `
                <button type="button" class="btn-dominio-materia" data-materia="${nome}" title="Prova fechada de 5 questões sem gabarito imediato (meta ≥80%)">
                  ${dom ? "Revalidar 5q" : "Prova 5q"}
                </button>
              ` : ""}
              <button type="button" class="btn-estudar-materia" data-materia="${nome}">
                Estudar
                <i data-lucide="arrow-right" class="icone-lucide icone-xs"></i>
              </button>
            </div>
          </div>
        </div>`;
    }).join("");

    grade.querySelectorAll(".btn-estudar-materia").forEach((btn) => {
      btn.addEventListener("click", () => {
        const materia = btn.dataset.materia;
        if (window.UFSM && typeof window.UFSM.estudarMateria === "function") {
          window.UFSM.estudarMateria(materia);
        }
      });
    });

    grade.querySelectorAll(".btn-dominio-materia").forEach((btn) => {
      btn.addEventListener("click", () => iniciarProvaDominioMateria(btn.dataset.materia));
    });

    atualizarIcones();
  }

  /* ---------- Sub-abas do Perfil (5 Sub-abas) ---------- */
  function registrarSubabasPerfil() {
    const botoes = document.querySelectorAll(".subaba-perfil");
    const paineis = {
      visao_geral: $("perfil-aba-visao-geral"),
      missoes_desafios: $("perfil-aba-missoes-desafios"),
      analise_aprovacao: $("perfil-aba-analise-aprovacao"),
      trilha: $("perfil-aba-trilha"),
      conquistas: $("perfil-aba-conquistas")
    };

    const ativar = (alvo) => {
      botoes.forEach((b) => {
        const ativa = b.dataset.abaPerfil === alvo;
        b.classList.toggle("ativa", ativa);
        b.setAttribute("aria-selected", String(ativa));
      });
      Object.entries(paineis).forEach(([chave, elPainel]) => {
        if (elPainel) elPainel.classList.toggle("oculto", chave !== alvo);
      });
      if (alvo === "missoes_desafios") renderizarCentralGamificacao();
      if (alvo === "analise_aprovacao" && window.UFSM && typeof window.UFSM.renderizarPainelPerfilAprovacao === "function") {
        window.UFSM.renderizarPainelPerfilAprovacao();
      }
      if (alvo === "trilha") renderizarTrilha();
      if (alvo === "conquistas") verificarConquistas(true);
    };

    botoes.forEach((btn) => {
      btn.addEventListener("click", () => ativar(btn.dataset.abaPerfil));
    });
  }

  /* ---------- Gaveta de Missões e Desafios na Tela de Estudo ---------- */
  function registrarToggleMissoesEstudo() {
    const btn = $("btn-toggle-missoes-estudo");
    const gaveta = $("gaveta-missoes-estudo");
    const btnCentral = $("btn-abrir-central-missoes");
    if (btnCentral) {
      btnCentral.addEventListener("click", abrirCentralDesafiosNoPerfil);
    }
    if (!btn || !gaveta) return;
    btn.textContent = gaveta.classList.contains("oculto") ? "Ver missões" : "Ocultar";
    btn.addEventListener("click", () => {
      const oculto = gaveta.classList.toggle("oculto");
      btn.textContent = oculto ? "Ver missões" : "Ocultar";
      if (!oculto) renderizarMissoes();
    });

    const abasGaveta = document.querySelectorAll(".aba-rapida-missao");
    abasGaveta.forEach((ab) => {
      ab.addEventListener("click", () => {
        const alvo = ab.dataset.gavetaMissao;
        abasGaveta.forEach((x) => x.classList.toggle("ativa", x === ab));
        const gDia = $("grade-missoes-estudo");
        const gSem = $("grade-semanais-estudo");
        const gTem = $("grade-tematicos-estudo");
        if (gDia) gDia.classList.toggle("oculto", alvo !== "diarias");
        if (gSem) gSem.classList.toggle("oculto", alvo !== "semanais");
        if (gTem) gTem.classList.toggle("oculto", alvo !== "tematicos");
      });
    });
  }

  let objetivoExpandido = false;

  /* ---------- Sincronização Unificada com UFSMCore ---------- */
  function sincronizarStatsComCore() {
    if (!window.UFSMCore || !window.UFSM) return;
    const { bancoQuestoes, progresso } = window.UFSM.estado;
    const porProva = { 1: { acertos: 0, total: 0 }, 2: { acertos: 0, total: 0 }, 3: { acertos: 0, total: 0 } };
    let respondidas = 0, acertos = 0, erros = 0;
    bancoQuestoes.forEach((q) => {
      // Mesma regra do Perfil: questões anuladas não entram nas estatísticas
      if (String(q.gabarito || "").trim().toUpperCase() === "ANULADA") return;
      const r = progresso[q.id];
      if (!r) return;
      respondidas++;
      if (r.correta) acertos++;
      else erros++;
      const pn = Number(q.prova);
      if (porProva[pn]) {
        porProva[pn].total++;
        if (r.correta) porProva[pn].acertos++;
      }
    });
    const aproveitamento = respondidas ? Math.round((acertos / respondidas) * 100) : 0;
    window.UFSMCore.syncBancoStats({ respondidas, acertos, erros, aproveitamento, porProva });
  }

  function renderizarBarraObjetivoUnificado() {
    const container = $("barra-objetivo-unificado");
    if (!container || !window.UFSMCore) return;
    const st = window.UFSMCore.loadUnifiedState();
    const g = window.UFSMCore.calcGoalPlan(st);
    const fmt = window.UFSMCore.fmtPt;
    const cursos = window.UFSMCore.listCourses();
    const mods = Object.values(window.UFSMCore.MODALIDADES_META);

    const seloOrigem = g.tipoAlvo === "manual"
      ? `<span class="ufsm-badge-manual">Meta Manual</span>`
      : g.cota.hasExactData
        ? `<span class="ufsm-badge-exato">1ª Chamada 2026 · ${g.cota.vagas} classificado(s)${g.cota.oralN > 0 ? ` + ${g.cota.oralN} Oral` : ""}</span>`
        : `<span class="ufsm-badge-estimado">${g.cota.vagasEdital ? `${g.cota.vagasEdital} vaga(s) Edital · ` : ""}Ref. Estimada</span>`;

    container.innerHTML = `
      <div class="ufsm-goal-compact-bar">
        <div class="ufsm-goal-compact-info">
          <span>Objetivo ativo: <strong>${st.curso}</strong> · <span class="pill accent" style="padding:1px 8px;font-size:0.74rem">${g.cota.curto}</span></span>
          <span>·</span>
          <span>Meta: <strong>${fmt(g.notaFinalAlvo, 1)} pts</strong> (~<strong>${g.acertosPorProva}/40</strong> por prova + ${fmt(g.notaRedacao, 1)} Redação)</span>
          ${seloOrigem}
        </div>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          <button type="button" class="botao-texto" id="btn-atalho-analise-strip" title="Ver reconstrução das 3 listas de 2026 para seu curso e cota">
            Chances na cota →
          </button>
          <button type="button" class="botao-texto" id="btn-toggle-objetivo-strip" aria-expanded="${objetivoExpandido}">
            ${objetivoExpandido ? "Concluir ajuste" : "Ajustar objetivo"}
          </button>
        </div>
      </div>
      <div id="ufsm-goal-drawer" class="ufsm-goal-drawer ${objetivoExpandido ? "" : "oculto"}">
        <div class="ufsm-goal-strip-grid">
          <div class="ufsm-goal-field">
            <label for="ufsm-curso-input">Curso e Campus (${cursos.length} cursos UFSM)</label>
            <input id="ufsm-curso-input" list="ufsm-cursos-datalist" value="${st.curso.replace(/"/g, "&quot;")}" placeholder="Digite para buscar curso...">
            <datalist id="ufsm-cursos-datalist">
              ${cursos.map((c) => `<option value="${c.replace(/"/g, "&quot;")}"></option>`).join("")}
            </datalist>
          </div>
          <div class="ufsm-goal-field">
            <label for="ufsm-mod-select">Modalidade de Concorrência (isolada)</label>
            <select id="ufsm-mod-select">
              ${mods.map((m) => `<option value="${m.id}" ${st.modalidade === m.id ? "selected" : ""}>${m.label}</option>`).join("")}
            </select>
          </div>
          <div class="ufsm-goal-field">
            <label for="ufsm-perfil-meta-select">Referência de Meta (0–130 pts)</label>
            <select id="ufsm-perfil-meta-select">
              <option value="minimo" ${st.perfilMeta === "minimo" ? "selected" : ""}>Corte 1ª Chamada (${fmt(g.notaMinCota, 1)} pts)</option>
              <option value="media" ${st.perfilMeta === "media" ? "selected" : ""}>Média dos Classificados (${fmt(g.notaMediaCota, 1)} pts)</option>
              <option value="personalizada" ${st.perfilMeta === "personalizada" ? "selected" : ""}>Meta Personalizada</option>
            </select>
          </div>
          <div class="ufsm-goal-field">
            <label for="ufsm-redacao-range">Redação estimada: <strong id="ufsm-redacao-val">${fmt(g.notaRedacao, 1)}</strong> / 10 pts</label>
            <input id="ufsm-redacao-range" type="range" min="0.0" max="10.0" step="0.2" value="${g.notaRedacao.toFixed(1)}">
          </div>
        </div>
        ${st.perfilMeta === "personalizada" ? `
          <div class="ufsm-goal-field" style="max-width:240px;margin-top:10px">
            <label for="ufsm-meta-pers-input">Pontuação alvo (20 a 130 pts)</label>
            <input id="ufsm-meta-pers-input" type="number" step="0.5" min="20" max="130" value="${st.metaPersonalizada}">
          </div>
        ` : ""}
        <div class="ufsm-goal-metrics">
          <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
            <span><strong>Campus:</strong> ${g.campus}</span>
            <span><strong>Corte 1ª Chamada:</strong> ${fmt(g.notaMinCota, 1)} pts</span>
            <span><strong>Média:</strong> ${fmt(g.notaMediaCota, 2)} pts</span>
            ${g.cota.oralMin !== null ? `<span><strong>Chamada Oral 2026:</strong> até ${fmt(g.cota.oralMin, 1)} pts</span>` : ""}
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
            <a href="medtrack.html" class="botao-secundario botao-pequeno" style="text-decoration:none">Metas &amp; Trilhas →</a>
          </div>
        </div>
      </div>
    `;

    const btnToggleObj = $("btn-toggle-objetivo-strip");
    if (btnToggleObj) {
      btnToggleObj.addEventListener("click", () => {
        objetivoExpandido = !objetivoExpandido;
        renderizarBarraObjetivoUnificado();
      });
    }

    const btnAtalhoAnalise = $("btn-atalho-analise-strip");
    if (btnAtalhoAnalise) {
      btnAtalhoAnalise.addEventListener("click", () => {
        if (window.UFSM) window.UFSM.alternarModo("perfil");
        const btnAba = document.querySelector('.subaba-perfil[data-aba-perfil="analise_aprovacao"]');
        if (btnAba) btnAba.click();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    const cursoInput = $("ufsm-curso-input");
    const modSel = $("ufsm-mod-select");
    const perfilSel = $("ufsm-perfil-meta-select");
    const redRange = $("ufsm-redacao-range");
    const persInput = $("ufsm-meta-pers-input");

    const notificarAtualizacaoMetas = () => {
      renderizarBarraObjetivoUnificado();
      verificarConquistas(true);
      renderizarCentralGamificacao();
      if (window.UFSM) {
        if (typeof window.UFSM.renderizarPainelMetas === "function") window.UFSM.renderizarPainelMetas();
        if (typeof window.UFSM.atualizarAnalisesVisiveis === "function") window.UFSM.atualizarAnalisesVisiveis();
      }
    };

    if (cursoInput) {
      cursoInput.addEventListener("change", () => {
        const val = cursoInput.value.trim();
        if (window.UFSMCore.listCourses().includes(val)) {
          window.UFSMCore.saveUnifiedState({ curso: val });
          notificarAtualizacaoMetas();
          toast("ok", `Curso atualizado: ${val}`);
        }
      });
    }
    if (modSel) {
      modSel.addEventListener("change", () => {
        window.UFSMCore.saveUnifiedState({ modalidade: modSel.value });
        notificarAtualizacaoMetas();
        toast("ok", `Modalidade ativa: ${modSel.value}`);
      });
    }
    if (perfilSel) {
      perfilSel.addEventListener("change", () => {
        window.UFSMCore.saveUnifiedState({ perfilMeta: perfilSel.value });
        notificarAtualizacaoMetas();
      });
    }
    if (redRange) {
      redRange.addEventListener("input", () => {
        window.UFSMCore.saveUnifiedState({ metaRedacao: Number(redRange.value) });
        notificarAtualizacaoMetas();
      });
    }
    if (persInput) {
      persInput.addEventListener("change", () => {
        window.UFSMCore.saveUnifiedState({
          metaPersonalizada: Math.max(20, Math.min(130, Number(persInput.value) || g.notaMediaCota))
        });
        notificarAtualizacaoMetas();
      });
    }
  }

  /* ---------- Eventos vindos do app.js ---------- */
  document.addEventListener("ufsm:resposta", (ev) => {
    const det = ev.detail || {};
    const correta = Boolean(det.correta);
    const id = det.id || "";
    const qObj = window.UFSM && window.UFSM.estado.mapaPorId ? window.UFSM.estado.mapaPorId.get(id) : null;
    const materia = det.materia || (qObj ? qObj.materia : "");
    const avancouRevisao = Boolean(det.avancouRevisao);
    const dominou30d = Boolean(det.dominouRevisao);

    registrarEstudoHoje();

    const ineditaHoje = podePontuarQuestaoHoje(id);
    if (ineditaHoje) {
      let xpGanho = correta ? 10 : 4;
      let rotulo = correta ? "acerto" : "estudo ativo";
      if (correta && avancouRevisao) {
        xpGanho = dominou30d ? 35 : 22;
        rotulo = dominou30d ? "questão dominada (ciclo 30d)!" : "revisão espaçada concluída";
      }
      ganharXP(xpGanho, rotulo);
    }

    atualizarProgressoAprendizagem({
      correta,
      id,
      materia,
      avancouRevisao,
      questaoIneditaHoje: ineditaHoje
    });

    renderizarStreak();
    verificarConquistas(false);
    renderizarTrilha();
    sincronizarStatsComCore();
  });

  document.addEventListener("ufsm:desafio-dominio-concluido", (ev) => {
    const { materia, acertos, total, aprovado } = ev.detail || {};
    if (!materia || !total) return;
    registrarEstudoHoje();
    const pct = Math.round((acertos / total) * 100);

    if (aprovado) {
      const ant = estadoDominio.materiasDominadas[materia];
      const jaTinha = Boolean(ant);
      estadoDominio.materiasDominadas[materia] = {
        melhorPct: Math.max(pct, ant ? ant.melhorPct : 0),
        acertos,
        total,
        data: hojeISO(),
        tentativas: (ant ? ant.tentativas || 0 : 0) + 1
      };
      estadoDominio.totalProvasDominioAprovadas = (estadoDominio.totalProvasDominioAprovadas || 0) + 1;
      if (acertos === total && total >= 5) {
        estadoDominio.totalPerfeitos5de5 = (estadoDominio.totalPerfeitos5de5 || 0) + 1;
      }
      gravar(CHAVE_DOMINIO, estadoDominio);

      // Recompensa significativa na 1ª conquista da matéria, moderada em revalidações
      const bonusXP = jaTinha ? 35 : (acertos === total ? 120 : 90);
      ganharXP(bonusXP, `Domínio Verificado em ${materia} (${pct}%)`);

      // Conclui missão diária de domínio e avança meta semanal
      const mDom = missoes.itens.find((m) => m.tipo === "dominio_ou_acertos_qualificados" && !m.concluida);
      if (mDom) {
        mDom.progresso = mDom.meta;
        mDom.concluida = true;
        ganharXP(mDom.xp, "missão de domínio");
        gravar(CHAVE_MISSOES, missoes);
      }
      const smDom = semanais.itens.find((sm) => sm.tipo === "revisoes_ou_dominio" && !sm.concluida);
      if (smDom) {
        smDom.progresso = Math.min(smDom.meta, smDom.progresso + 2);
        if (smDom.progresso >= smDom.meta) {
          smDom.concluida = true;
          ganharXP(smDom.xp, "meta semanal");
        }
        gravar(CHAVE_SEMANAIS, semanais);
      }
    } else {
      ganharXP(15, `tentativa de domínio em ${materia}`);
    }

    renderizarMissoes();
    renderizarTrilha();
    renderizarCentralGamificacao();
    verificarConquistas(false);
  });

  document.addEventListener("ufsm:simulado-finalizado", (ev) => {
    const sim = ev.detail || {};
    registrarEstudoHoje();
    // Recorde persistente de aproveitamento (o histórico guarda só os 30 últimos simulados)
    const aprovSim = Number(sim.aproveitamento) || 0;
    if (aprovSim > (Number(estadoDominio.melhorAproveitamentoSimulado) || 0)) {
      estadoDominio.melhorAproveitamentoSimulado = aprovSim;
      gravar(CHAVE_DOMINIO, estadoDominio);
    }
    const bonusSim = sim.totalValidas >= 80 ? 150 : 85;
    ganharXP(bonusSim, `Simulado finalizado (${sim.aproveitamento || 0}%)`);

    if (semanais.semanaRef !== inicioSemanaISO()) semanais = carregarOuGerarMissoesSemanais();
    if (!semanais.diasEstudadosSemana.includes(hojeISO())) {
      semanais.diasEstudadosSemana.push(hojeISO());
    }
    semanais.itens.forEach((sm) => {
      if (sm.concluida) return;
      if (sm.tipo === "dias_ativos") {
        sm.progresso = Math.min(sm.meta, semanais.diasEstudadosSemana.length);
      } else if (sm.tipo === "questoes_semana") {
        sm.progresso = Math.min(sm.meta, sm.progresso + Math.min(40, (sim.acertos || 0) + (sim.erros || 0)));
      } else if (sm.tipo === "simulado_ou_bateria") {
        sm.progresso = sm.meta;
      }
      if (sm.progresso >= sm.meta) {
        sm.progresso = sm.meta;
        sm.concluida = true;
        ganharXP(sm.xp, "meta semanal");
      }
    });
    gravar(CHAVE_SEMANAIS, semanais);

    sincronizarStatsComCore();
    obterMarcosLongoPrazo();
    verificarConquistas(false);
    renderizarStreak();
    renderizarMissoes();
    renderizarTrilha();
    renderizarCentralGamificacao();
  });

  document.addEventListener("ufsm:perfil", () => {
    renderizarTrilha();
    verificarConquistas(true);
    renderizarMissoes();
    renderizarCentralGamificacao();
    renderizarBarraObjetivoUnificado();
    atualizarIcones();
  });

  // Nota de redação informada/alterada em um simulado salvo
  document.addEventListener("ufsm:simulado-atualizado", () => {
    verificarConquistas(false);
    renderizarCentralGamificacao();
  });

  window.addEventListener("storage", (ev) => {
    if (window.UFSMCore && ev.key === window.UFSMCore.UNIFIED_KEY) {
      renderizarBarraObjetivoUnificado();
    }
    // Progresso salvo pelo painel de Trilhas (medtrack.html) em outra aba
    const mtKey = (window.UFSMCore && window.UFSMCore.MEDTRACK_KEY) || "medtrack_ufsm_2027_v1";
    if (ev.key === mtKey || (window.UFSMCore && ev.key === window.UFSMCore.UNIFIED_KEY) || ev.key === CHAVE_CONQUISTAS) {
      verificarConquistas(true);
    }
  });

  /* ---------- API Pública para Backup / Integração com app.js ---------- */
  window.UFSMGamificacao = {
    iniciarProvaDominioMateria,
    iniciarCadernoTematico,
    abrirCentralDesafiosNoPerfil,
    exportarEstadoGamificacao() {
      return {
        xp,
        streak,
        conquistadas,
        missoes,
        semanais,
        estadoDominio,
        marcosPremiados,
        etapasTematicosPremiadas
      };
    },
    importarEstadoGamificacao(pacote) {
      if (!pacote || typeof pacote !== "object") return;
      if (pacote.xp) { xp = pacote.xp; gravar(CHAVE_XP, xp); }
      if (pacote.streak) { streak = pacote.streak; gravar(CHAVE_STREAK, streak); }
      if (Array.isArray(pacote.conquistadas)) { conquistadas = pacote.conquistadas; gravar(CHAVE_CONQUISTAS, conquistadas); }
      if (pacote.missoes) { missoes = pacote.missoes; gravar(CHAVE_MISSOES, missoes); }
      if (pacote.semanais) { semanais = pacote.semanais; gravar(CHAVE_SEMANAIS, semanais); }
      if (pacote.estadoDominio) { estadoDominio = pacote.estadoDominio; gravar(CHAVE_DOMINIO, estadoDominio); }
      if (Array.isArray(pacote.marcosPremiados)) { marcosPremiados = pacote.marcosPremiados; gravar(CHAVE_MARCOS_LONGO, marcosPremiados); }
      if (pacote.etapasTematicosPremiadas) { etapasTematicosPremiadas = pacote.etapasTematicosPremiadas; gravar(CHAVE_TEMATICOS_ETAPAS, etapasTematicosPremiadas); }
      renderizarXP();
      renderizarStreak();
      renderizarMissoes();
      renderizarConquistas();
      renderizarTrilha();
      renderizarCentralGamificacao();
    }
  };

  /* ---------- Inicialização ---------- */
  function iniciar() {
    validarStreakAoCarregar();
    atualizarContador();
    setInterval(atualizarContador, 1000);
    renderizarXP();
    renderizarStreak();
    renderizarMissoes();
    renderizarConquistas();
    renderizarBarraObjetivoUnificado();
    registrarSubabasPerfil();
    registrarToggleMissoesEstudo();
    atualizarIcones();

    const espera = setInterval(() => {
      if (window.UFSM && window.UFSM.estado.bancoQuestoes.length) {
        clearInterval(espera);
        // Se as missões do dia foram criadas antes de o banco carregar, regenera adaptativamente caso ainda estejam em zero
        if (!missoes.personalizadaComBanco && missoes.itens.every((m) => m.progresso === 0 && !m.concluida)) {
          missoes = criarMissoesAdaptativasDoDia();
          renderizarMissoes();
        }
        verificarConquistas(true);
        renderizarTrilha();
        renderizarCentralGamificacao();
        sincronizarStatsComCore();
        atualizarIcones();
      }
    }, 250);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
