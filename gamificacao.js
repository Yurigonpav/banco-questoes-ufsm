/* ==========================================================================
   Gamificação e Sub-abas do Perfil — Banco de Questões UFSM (JS Vanilla)
   Módulos: contador regressivo unificado (Vestibular UFSM 2027), toasts,
   XP/nível, ofensiva (streak), missões diárias, conquistas, trilha por
   matéria e navegação das sub-abas do perfil. Ícones vetoriais via Lucide.
   ========================================================================== */

// >>> DATA ALVO UNIFICADA: Vestibular UFSM 2027 (Prova 1 — Edital 061/2026) <<<
const DATA_ALVO_VESTIBULAR = (window.UFSMCore && window.UFSMCore.EXAM_START_ISO) || "2027-01-09T13:30:00-03:00";

(() => {
  "use strict";

  const CHAVE_XP = "banco_ufsm_xp_v1";
  const CHAVE_STREAK = "banco_ufsm_streak_v1";
  const CHAVE_CONQUISTAS = "banco_ufsm_conquistas_v1";
  const CHAVE_MISSOES = "banco_ufsm_missoes_v1";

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
      toast("err", "Não foi possível salvar (armazenamento cheio). Exporte um backup.");
    }
  }

  /* ---------- Toasts (3 s, slide-in) ---------- */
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
    }, 3000);
  }

  /* ---------- Contador regressivo unificado (Vestibular UFSM 2027) ---------- */
  const alvoMs = new Date(DATA_ALVO_VESTIBULAR).getTime();

  function atualizarContador() {
    const cd = window.UFSMCore
      ? window.UFSMCore.getCountdownParts()
      : (() => {
          const rest = new Date(DATA_ALVO_VESTIBULAR).getTime() - Date.now();
          if (Number.isNaN(rest) || rest <= 0) return { past: true, days: 0, hours: 0, mins: 0, secs: 0 };
          const s = Math.floor(rest / 1000);
          return { past: false, days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), mins: Math.floor((s % 3600) / 60), secs: s % 60 };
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

  /* ---------- XP e Nível ---------- */
  let xp = ler(CHAVE_XP, { total: 0 });

  function calcularNivel(total) {
    let nivel = 1;
    let resto = total;
    while (resto >= 50 * nivel) {
      resto -= 50 * nivel;
      nivel++;
    }
    return { nivel, atual: resto, proximo: 50 * nivel };
  }

  function ganharXP(qtd, motivo) {
    const antes = calcularNivel(xp.total).nivel;
    xp.total += qtd;
    gravar(CHAVE_XP, xp);
    const depois = calcularNivel(xp.total).nivel;
    toast("ok", `+${qtd} XP${motivo ? " · " + motivo : ""}`);
    if (depois > antes) toast("ok", `Subiu para o nível ${depois}!`);
    renderizarXP();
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

    const barra = $("header-xp-barra");
    if (barra) barra.style.width = `${Math.round((n.atual / n.proximo) * 100)}%`;
  }

  /* ---------- Ofensiva (Streak) ---------- */
  let streak = ler(CHAVE_STREAK, { atual: 0, maior: 0, ultimoDia: "" });

  const hojeISO = () => {
    const d = new Date();
    return `${d.getFullYear()}-${doisDigitos(d.getMonth() + 1)}-${doisDigitos(d.getDate())}`;
  };
  const ontemISO = () => {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return `${d.getFullYear()}-${doisDigitos(d.getMonth() + 1)}-${doisDigitos(d.getDate())}`;
  };

  function validarStreakAoCarregar() {
    if (streak.ultimoDia && streak.ultimoDia !== hojeISO() && streak.ultimoDia !== ontemISO()) {
      streak.atual = 0;
      gravar(CHAVE_STREAK, streak);
    }
  }

  function registrarEstudoHoje() {
    const hoje = hojeISO();
    if (streak.ultimoDia === hoje) return;
    streak.atual = streak.ultimoDia === ontemISO() ? streak.atual + 1 : 1;
    streak.maior = Math.max(streak.maior, streak.atual);
    streak.ultimoDia = hoje;
    gravar(CHAVE_STREAK, streak);
    toast("warn", `Ofensiva de ${streak.atual} ${streak.atual === 1 ? "dia" : "dias"}!`);
  }

  function renderizarStreak() {
    const e = $("header-streak-texto");
    if (e) e.textContent = `${streak.atual}d`;
    const p = $("perfil-pill-streak");
    if (p) {
      const txt = `${streak.atual} ${streak.atual === 1 ? "dia" : "dias"} de ofensiva`;
      p.textContent = txt;
    }
    const h = $("header-streak");
    if (h) {
      h.classList.toggle("amber", streak.atual >= 1 && streak.atual < 7);
      h.classList.toggle("rose", streak.atual >= 7);
    }
  }

  /* ---------- Missões diárias ---------- */
  const MODELOS_MISSAO = [
    { tipo: "respostas", meta: 5, xp: 20, titulo: "Responda 5 questões", icone: "list-checks" },
    { tipo: "respostas", meta: 10, xp: 35, titulo: "Responda 10 questões", icone: "layers" },
    { tipo: "acertos", meta: 3, xp: 25, titulo: "Acerte 3 questões", icone: "target" },
    { tipo: "acertos", meta: 6, xp: 40, titulo: "Acerte 6 questões", icone: "crosshair" },
    { tipo: "sequencia", meta: 3, xp: 30, titulo: "Acerte 3 seguidas", icone: "flame" },
  ];

  function hash(texto) {
    let h = 0;
    for (let i = 0; i < texto.length; i++) h = (h * 31 + texto.charCodeAt(i)) >>> 0;
    return h;
  }

  function gerarMissoesDoDia() {
    const hoje = hojeISO();
    const salvo = ler(CHAVE_MISSOES, null);
    if (salvo && salvo.dia === hoje) return salvo;
    const base = hash(hoje);
    const indices = [];
    for (let k = 0; indices.length < 3; k++) {
      const i = (base + k * 7) % MODELOS_MISSAO.length;
      if (!indices.includes(i)) indices.push(i);
    }
    const novo = {
      dia: hoje,
      sequenciaAtual: 0,
      itens: indices.map((i) => ({ ...MODELOS_MISSAO[i], progresso: 0, concluida: false })),
    };
    gravar(CHAVE_MISSOES, novo);
    return novo;
  }

  let missoes = gerarMissoesDoDia();

  function atualizarMissoes(correta) {
    if (missoes.dia !== hojeISO()) missoes = gerarMissoesDoDia();
    missoes.sequenciaAtual = correta ? missoes.sequenciaAtual + 1 : 0;
    missoes.itens.forEach((m) => {
      if (m.concluida) return;
      if (m.tipo === "respostas") m.progresso++;
      else if (m.tipo === "acertos" && correta) m.progresso++;
      else if (m.tipo === "sequencia") m.progresso = Math.min(m.meta, missoes.sequenciaAtual);
      if (m.progresso >= m.meta) {
        m.concluida = true;
        m.progresso = m.meta;
        toast("ok", `Missão concluída: ${m.titulo}`);
        ganharXP(m.xp, "missão");
      }
    });
    gravar(CHAVE_MISSOES, missoes);
    renderizarMissoes();
  }

  function htmlMissao(m) {
    const pct = Math.round((m.progresso / m.meta) * 100);
    const iconeNome = m.concluida ? "check-circle-2" : (m.icone || "target");
    return `
      <div class="card-missao ${m.concluida ? "concluida" : ""}">
        <div class="missao-cabecalho">
          <span class="missao-titulo">
            <i data-lucide="${iconeNome}" class="icone-lucide icone-sm missao-icone ${m.concluida ? "icone-ok" : ""}"></i>
            <span>${m.titulo}</span>
          </span>
          <span class="pill ${m.concluida ? "green" : "violet"}">+${m.xp} XP</span>
        </div>
        <div class="trilha-progresso">
          <div class="preenchimento-progresso ${m.concluida ? "faixa-green" : ""}" style="width:${pct}%"></div>
        </div>
        <div class="missao-rodape">
          <span>${m.progresso} / ${m.meta}</span>
          <span>${m.concluida ? "Concluída" : pct + "%"}</span>
        </div>
      </div>`;
  }

  function renderizarMissoes() {
    const html = missoes.itens.map(htmlMissao).join("");
    ["grade-missoes-estudo", "grade-missoes-perfil"].forEach((id) => {
      const e = $(id);
      if (e) e.innerHTML = html;
    });
    const feitas = missoes.itens.filter((m) => m.concluida).length;
    const r = $("resumo-missoes-topo");
    if (r) r.textContent = `${feitas} de ${missoes.itens.length} concluídas hoje`;
    const d = $("perfil-data-missoes");
    if (d) d.textContent = "Hoje";
    atualizarIcones();
  }

  /* ---------- Conquistas (8 medalhas com Lucide Icons) ---------- */
  const CONQUISTAS = [
    {
      id: "primeira",
      icone: "sparkles",
      cor: "dourada",
      nome: "Primeira Questão",
      dica: "Responda sua 1ª questão no banco",
      progresso: (s) => `${Math.min(s.respondidas, 1)} / 1 questão`,
      ok: (s) => s.respondidas >= 1,
    },
    {
      id: "s3",
      icone: "flame",
      cor: "dourada",
      nome: "Ofensiva de 3 dias",
      dica: "Estude por 3 dias consecutivos",
      progresso: () => `${Math.min(streak.maior, 3)} / 3 dias`,
      ok: () => streak.maior >= 3,
    },
    {
      id: "a10",
      icone: "target",
      cor: "azul",
      nome: "10 Acertos",
      dica: "Acumule 10 questões corretas",
      progresso: (s) => `${Math.min(s.acertos, 10)} / 10 acertos`,
      ok: (s) => s.acertos >= 10,
    },
    {
      id: "perf100",
      icone: "shield-check",
      cor: "dourada",
      nome: "100% de Aproveitamento",
      dica: "Mantenha 100% de acerto com pelo menos 5 questões",
      progresso: (s) =>
        s.respondidas >= 5 && s.acertos === s.respondidas
          ? "100% alcançado"
          : `${s.acertos}/${Math.max(s.respondidas, 5)} acertos`,
      ok: (s) => s.respondidas >= 5 && s.acertos === s.respondidas,
    },
    {
      id: "r50",
      icone: "rocket",
      cor: "azul",
      nome: "Maratonista: 50 questões",
      dica: "Responda 50 questões no total",
      progresso: (s) => `${Math.min(s.respondidas, 50)} / 50 questões`,
      ok: (s) => s.respondidas >= 50,
    },
    {
      id: "s7",
      icone: "zap",
      cor: "dourada",
      nome: "Imparável: 7 dias",
      dica: "Mantenha uma ofensiva de 7 dias seguidos",
      progresso: () => `${Math.min(streak.maior, 7)} / 7 dias`,
      ok: () => streak.maior >= 7,
    },
    {
      id: "n5",
      icone: "star",
      cor: "azul",
      nome: "Veterano Nível 5",
      dica: "Chegue ao Nível 5 acumulando XP",
      progresso: () => `Nível ${calcularNivel(xp.total).nivel} / 5`,
      ok: () => calcularNivel(xp.total).nivel >= 5,
    },
    {
      id: "m3",
      icone: "award",
      cor: "dourada",
      nome: "Dia Completo",
      dica: "Conclua todas as 3 missões diárias no mesmo dia",
      progresso: () => `${missoes.itens.filter((m) => m.concluida).length} / 3 missões hoje`,
      ok: () => missoes.itens.every((m) => m.concluida),
    },
  ];

  let conquistadas = ler(CHAVE_CONQUISTAS, []);

  function estatisticasGlobais() {
    const prog = (window.UFSM && window.UFSM.estado.progresso) || {};
    const regs = Object.values(prog);
    return { respondidas: regs.length, acertos: regs.filter((r) => r.correta).length };
  }

  function verificarConquistas(silencioso) {
    const s = estatisticasGlobais();
    const idsValidos = new Set(CONQUISTAS.map((c) => c.id));
    conquistadas = conquistadas.filter((id) => idsValidos.has(id));
    CONQUISTAS.forEach((c) => {
      if (!conquistadas.includes(c.id) && c.ok(s)) {
        conquistadas.push(c.id);
        gravar(CHAVE_CONQUISTAS, conquistadas);
        if (!silencioso) toast("ok", `Conquista desbloqueada: ${c.nome}`);
      }
    });
    renderizarConquistas();
  }

  function renderizarConquistas() {
    const s = estatisticasGlobais();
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

    const grade = $("grade-conquistas");
    if (!grade) return;

    grade.innerHTML = CONQUISTAS.map((c) => {
      const ok = conquistadas.includes(c.id);
      const classeBorda = ok ? (c.cor === "dourada" ? "desbloqueada-ouro" : "desbloqueada-azul") : "bloqueada";
      return `
        <div class="card-conquista ${ok ? "desbloqueada " + classeBorda : "bloqueada"}">
          <div class="conquista-icone">
            <i data-lucide="${ok ? c.icone : "lock"}" class="icone-lucide icone-md"></i>
          </div>
          <div class="conquista-corpo">
            <div class="conquista-topo-linha">
              <strong>${c.nome}</strong>
              <span class="pill ${ok ? (c.cor === "dourada" ? "amber" : "accent") : ""}">
                ${ok ? "Conquistada" : "Bloqueada"}
              </span>
            </div>
            <p class="conquista-dica">${c.dica}</p>
            <span class="conquista-progresso">${c.progresso(s)}</span>
          </div>
        </div>`;
    }).join("");
    atualizarIcones();
  }

  /* ---------- Trilha de estudo por matéria (UFSM) ---------- */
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
    "Tecnologias Digitais",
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
    "Tecnologias Digitais": "cpu",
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
      const pct = d.total ? Math.round((d.acertos / d.total) * 100) : 0;
      const faixa = pct >= 70 ? "green" : pct >= 30 ? "amber" : "rose";
      const icone = ICONES_MATERIA[nome] || "book";
      return `
        <div class="card-trilha-materia status-${faixa}">
          <div class="trilha-materia-topo">
            <div class="trilha-materia-titulo">
              <span class="trilha-icone-box faixa-bg-${faixa}">
                <i data-lucide="${icone}" class="icone-lucide icone-sm"></i>
              </span>
              <strong>${nome}</strong>
            </div>
            <span class="pill ${faixa}">${pct}%</span>
          </div>
          <div class="trilha-progresso">
            <div class="preenchimento-progresso faixa-${faixa}" style="width:${pct}%"></div>
          </div>
          <div class="trilha-materia-rodape">
            <div class="trilha-materia-detalhes">
              <span>${d.acertos} acertos</span>
              <span>${d.respondidas}/${d.total} feitas</span>
            </div>
            <button type="button" class="btn-estudar-materia" data-materia="${nome}">
              Estudar matéria
              <i data-lucide="arrow-right" class="icone-lucide icone-xs"></i>
            </button>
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

    atualizarIcones();
  }

  /* ---------- Sub-abas do Perfil (Visão geral | Trilha | Conquistas) ---------- */
  function registrarSubabasPerfil() {
    const botoes = document.querySelectorAll(".subaba-perfil");
    const paineis = {
      visao_geral: $("perfil-aba-visao-geral"),
      trilha: $("perfil-aba-trilha"),
      conquistas: $("perfil-aba-conquistas"),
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
      if (alvo === "trilha") renderizarTrilha();
      if (alvo === "conquistas") verificarConquistas(true);
    };

    botoes.forEach((btn) => {
      btn.addEventListener("click", () => ativar(btn.dataset.abaPerfil));
    });
  }

  /* ---------- Toggle da faixa de missões na tela de estudo ---------- */
  function registrarToggleMissoesEstudo() {
    const btn = $("btn-toggle-missoes-estudo");
    const grade = $("grade-missoes-estudo");
    if (!btn || !grade) return;
    btn.textContent = grade.classList.contains("oculto") ? "Ver missões" : "Ocultar";
    btn.addEventListener("click", () => {
      const oculto = grade.classList.toggle("oculto");
      btn.textContent = oculto ? "Ver missões" : "Ocultar";
    });
  }

  let objetivoExpandido = false;

  /* ---------- Sincronização Unificada com UFSMCore (Cursos, Metas e Desempenho) ---------- */
  function sincronizarStatsComCore() {
    if (!window.UFSMCore || !window.UFSM) return;
    const { bancoQuestoes, progresso } = window.UFSM.estado;
    const porProva = { 1: { acertos: 0, total: 0 }, 2: { acertos: 0, total: 0 }, 3: { acertos: 0, total: 0 } };
    let respondidas = 0, acertos = 0, erros = 0;
    bancoQuestoes.forEach((q) => {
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
        ? `<span class="ufsm-badge-exato">PDF Oficial 2026 · ${g.cota.vagas} ${g.cota.vagas === 1 ? "classificado" : "classificados"}</span>`
        : `<span class="ufsm-badge-estimado">Estimativa (sem registro 2026)</span>`;

    container.innerHTML = `
      <div class="ufsm-goal-compact-bar">
        <div class="ufsm-goal-compact-info">
          <span>Objetivo ativo: <strong>${st.curso} (${g.cota.curto})</strong></span>
          <span>·</span>
          <span>Meta: <strong>${fmt(g.notaFinalAlvo, 1)} pts</strong> (~<strong>${g.acertosPorProva}/40</strong> por prova + ${fmt(g.notaRedacao, 1)} Redação)</span>
          ${seloOrigem}
        </div>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          <button type="button" class="botao-texto" id="btn-toggle-objetivo-strip" aria-expanded="${objetivoExpandido}">
            ${objetivoExpandido ? "Concluir ajuste" : "Ajustar objetivo"}
          </button>
        </div>
      </div>
      <div id="ufsm-goal-drawer" class="ufsm-goal-drawer ${objetivoExpandido ? "" : "oculto"}">
        <div class="ufsm-goal-strip-grid">
          <div class="ufsm-goal-field">
            <label for="ufsm-curso-input">Curso alvo (${cursos.length} cursos UFSM)</label>
            <input id="ufsm-curso-input" list="ufsm-cursos-datalist" value="${st.curso.replace(/"/g, "&quot;")}" placeholder="Digite para buscar curso...">
            <datalist id="ufsm-cursos-datalist">
              ${cursos.map((c) => `<option value="${c.replace(/"/g, "&quot;")}"></option>`).join("")}
            </datalist>
          </div>
          <div class="ufsm-goal-field">
            <label for="ufsm-mod-select">Modalidade / Cota</label>
            <select id="ufsm-mod-select">
              ${mods.map((m) => `<option value="${m.id}" ${st.modalidade === m.id ? "selected" : ""}>${m.label}</option>`).join("")}
            </select>
          </div>
          <div class="ufsm-goal-field">
            <label for="ufsm-perfil-meta-select">Objetivo (máx. 130 pts)</label>
            <select id="ufsm-perfil-meta-select">
              <option value="minimo" ${st.perfilMeta === "minimo" ? "selected" : ""}>Nota de Corte (${fmt(g.notaMinCota, 1)} pts)</option>
              <option value="media" ${st.perfilMeta === "media" ? "selected" : ""}>Média dos Aprovados (${fmt(g.notaMediaCota, 1)} pts)</option>
              <option value="personalizada" ${st.perfilMeta === "personalizada" ? "selected" : ""}>Meta Personalizada</option>
            </select>
          </div>
          <div class="ufsm-goal-field">
            <label for="ufsm-redacao-range">Redação estimada: <strong id="ufsm-redacao-val">${fmt(g.notaRedacao, 1)}</strong> / 10 pts</label>
            <input id="ufsm-redacao-range" type="range" min="3.0" max="10.0" step="0.1" value="${g.notaRedacao.toFixed(1)}">
          </div>
        </div>
        ${st.perfilMeta === "personalizada" ? `
          <div class="ufsm-goal-field" style="max-width:240px;margin-top:10px">
            <label for="ufsm-meta-pers-input">Pontuação alvo (20 a 130 pts)</label>
            <input id="ufsm-meta-pers-input" type="number" step="0.5" min="20" max="130" value="${st.metaPersonalizada}">
          </div>
        ` : ""}
        <div class="ufsm-goal-metrics">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
            <span><strong>Corte 2026:</strong> ${fmt(g.notaMinCota, 1)} pts</span>
            <span><strong>Média:</strong> ${fmt(g.notaMediaCota, 2)} pts</span>
            <span><strong>Maior nota:</strong> ${fmt(g.notaMaxCota, 1)} pts</span>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
            <a href="medtrack.html" class="botao-secundario botao-pequeno" style="text-decoration:none">Ver Painel de Metas →</a>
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

    const cursoInput = $("ufsm-curso-input");
    const modSel = $("ufsm-mod-select");
    const perfilSel = $("ufsm-perfil-meta-select");
    const redRange = $("ufsm-redacao-range");
    const persInput = $("ufsm-meta-pers-input");

    const notificarAtualizacaoMetas = () => {
      renderizarBarraObjetivoUnificado();
      if (window.UFSM && typeof window.UFSM.renderizarPainelMetas === "function") {
        window.UFSM.renderizarPainelMetas();
      }
    };

    if (cursoInput) {
      cursoInput.addEventListener("change", () => {
        const val = cursoInput.value.trim();
        if (window.UFSMCore.getCursosCatalog()[val]) {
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
        window.UFSMCore.saveUnifiedState({ metaPersonalizada: Math.max(20, Math.min(130, Number(persInput.value) || g.notaMediaCota)) });
        notificarAtualizacaoMetas();
      });
    }
  }

  /* ---------- Eventos vindos do app.js ---------- */
  document.addEventListener("ufsm:resposta", (ev) => {
    const correta = !!(ev.detail && ev.detail.correta);
    registrarEstudoHoje();
    ganharXP(correta ? 10 : 5, correta ? "acerto" : "tentativa");
    atualizarMissoes(correta);
    renderizarStreak();
    verificarConquistas(false);
    renderizarTrilha();
    sincronizarStatsComCore();
  });

  document.addEventListener("ufsm:perfil", () => {
    renderizarTrilha();
    verificarConquistas(true);
    renderizarMissoes();
    renderizarBarraObjetivoUnificado();
    atualizarIcones();
  });

  window.addEventListener("storage", (ev) => {
    if (window.UFSMCore && ev.key === window.UFSMCore.UNIFIED_KEY) {
      renderizarBarraObjetivoUnificado();
    }
  });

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
        verificarConquistas(true);
        renderizarTrilha();
        sincronizarStatsComCore();
        atualizarIcones();
      }
    }, 300);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
