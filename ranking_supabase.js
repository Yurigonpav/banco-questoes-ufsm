/* ==========================================================================
   Login, Sincronização e Ranking com Supabase — Banco de Questões UFSM
   Módulo independente: não altera nem reescreve gamificacao.js nem app.js.
   ========================================================================== */

(() => {
  "use strict";

  const CHAVE_XP_LOCAL = "banco_ufsm_xp_v1";
  const CHAVE_PROGRESSO_LOCAL = "banco_ufsm_progresso_v1";
  const CHAVE_SIMULADOS_LOCAL = "banco_ufsm_simulados_v1";
  const CHAVE_PISO_REMOTO = "banco_ufsm_piso_supabase_v1";

  const config = window.CONFIG_SUPABASE || {};
  const URL_PROJETO = config.urlProjeto || "";
  const CHAVE_PUBLICA = config.chavePublica || "";
  const TABELA_PROGRESSO = config.tabelaProgresso || "progresso";
  const LIMITE_RANKING = Number(config.limiteRanking) || 20;
  const TAMANHO_BLOCO = Number(config.tamanhoBlocoQuestoes) || 10;

  const ABAS_RANKING = {
    nivel: {
      id: "nivel",
      rotulo: "Nível",
      coluna: "nivel",
      desempate: "xp_total",
      formatar: (linha) => `Nível ${linha.nivel}`,
      detalhe: (linha) => `${formatarNumero(linha.xp_total)} XP`
    },
    questoes: {
      id: "questoes",
      rotulo: "Questões",
      coluna: "questoes_respondidas",
      desempate: "acertos",
      formatar: (linha) => `${formatarNumero(linha.questoes_respondidas)}`,
      detalhe: (linha) => {
        const resp = Number(linha.questoes_respondidas) || 0;
        const ac = Number(linha.acertos) || 0;
        const taxa = resp > 0 ? Math.round((ac / resp) * 100) : 0;
        return `${formatarNumero(ac)} acertos (${taxa}%)`;
      }
    },
    xp: {
      id: "xp",
      rotulo: "Pontos (XP)",
      coluna: "xp_total",
      desempate: "nivel",
      formatar: (linha) => `${formatarNumero(linha.xp_total)} XP`,
      detalhe: (linha) => `Nível ${linha.nivel}`
    },
    simulados: {
      id: "simulados",
      rotulo: "Simulados",
      coluna: "simulados_finalizados",
      desempate: "xp_total",
      formatar: (linha) => `${formatarNumero(linha.simulados_finalizados)}`,
      detalhe: (linha) => `${formatarNumero(linha.xp_total)} XP`
    }
  };

  let clienteSupabase = null;
  let usuarioAtual = null;
  let perfilRemoto = null;
  let abaRankingAtiva = "nivel";
  let rankingAberto = false;
  let ultimoEmailEnviado = "";
  let nivelAnterior = 1;
  let questoesNoBlocoAtual = 0;
  let sincronizandoAgora = false;

  const $ = (id) => document.getElementById(id);

  /* ---------- Utilitários ---------- */
  function formatarNumero(valor) {
    return (Number(valor) || 0).toLocaleString("pt-BR");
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

  function gravarJSON(chave, valor) {
    try {
      localStorage.setItem(chave, JSON.stringify(valor));
    } catch (e) {
      // Ignora erro de quota silenciosamente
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
    }, 3600);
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

  /* ---------- Leitura e restauração do progresso local ---------- */
  function lerResumoLocalBruto() {
    const dadosXP = lerJSON(CHAVE_XP_LOCAL, { total: 0 });
    const progressoQuestoes = lerJSON(CHAVE_PROGRESSO_LOCAL, {});
    const simulados = lerJSON(CHAVE_SIMULADOS_LOCAL, []);

    const entradas = Object.values(progressoQuestoes || {});
    let questoesRespondidas = 0;
    let acertos = 0;

    entradas.forEach((item) => {
      if (item && typeof item === "object" && (item.marcada || item.respondida || item.tentativas > 0)) {
        questoesRespondidas++;
        if (item.acertou) acertos++;
      }
    });

    const xpTotal = Math.max(0, Math.floor(Number(dadosXP.total) || 0));
    const nivel = calcularNivelPorXP(xpTotal);
    const simuladosFinalizados = Array.isArray(simulados) ? simulados.length : 0;

    return {
      xp_total: xpTotal,
      nivel,
      questoes_respondidas: questoesRespondidas,
      acertos,
      simulados_finalizados: simuladosFinalizados
    };
  }

  function lerResumoConsolidado() {
    const local = lerResumoLocalBruto();
    const piso = lerJSON(CHAVE_PISO_REMOTO, null);

    // Se o aluno restaurou progresso de outro aparelho, mantém o maior valor
    // para não perder números ao sincronizar antes de acumular localmente.
    if (piso && usuarioAtual && piso.id === usuarioAtual.id) {
      const xpTotal = Math.max(local.xp_total, Number(piso.xp_total) || 0);
      return {
        xp_total: xpTotal,
        nivel: Math.max(calcularNivelPorXP(xpTotal), Number(piso.nivel) || 1),
        questoes_respondidas: Math.max(local.questoes_respondidas, Number(piso.questoes_respondidas) || 0),
        acertos: Math.max(local.acertos, Number(piso.acertos) || 0),
        simulados_finalizados: Math.max(local.simulados_finalizados, Number(piso.simulados_finalizados) || 0)
      };
    }

    return local;
  }

  function progressoRemotoEhMaior(remoto, local) {
    if (!remoto) return false;
    return (
      (Number(remoto.xp_total) || 0) > local.xp_total ||
      (Number(remoto.nivel) || 1) > local.nivel ||
      (Number(remoto.questoes_respondidas) || 0) > local.questoes_respondidas ||
      (Number(remoto.acertos) || 0) > local.acertos ||
      (Number(remoto.simulados_finalizados) || 0) > local.simulados_finalizados
    );
  }

  function restaurarProgressoSeMaior(remoto) {
    if (!remoto || !usuarioAtual) return false;

    const local = lerResumoLocalBruto();
    if (!progressoRemotoEhMaior(remoto, local)) return false;

    // Salva o piso remoto para proteger contadores neste aparelho
    gravarJSON(CHAVE_PISO_REMOTO, {
      id: usuarioAtual.id,
      xp_total: Math.max(local.xp_total, Number(remoto.xp_total) || 0),
      nivel: Math.max(local.nivel, Number(remoto.nivel) || 1),
      questoes_respondidas: Math.max(local.questoes_respondidas, Number(remoto.questoes_respondidas) || 0),
      acertos: Math.max(local.acertos, Number(remoto.acertos) || 0),
      simulados_finalizados: Math.max(local.simulados_finalizados, Number(remoto.simulados_finalizados) || 0)
    });

    // Se o XP remoto for maior, atualiza o XP local e a interface do gamificacao.js
    const xpRemoto = Math.max(0, Math.floor(Number(remoto.xp_total) || 0));
    if (xpRemoto > local.xp_total) {
      const xpAtual = lerJSON(CHAVE_XP_LOCAL, { total: 0, idsPontuadosHoje: {}, diaRef: "" });
      xpAtual.total = xpRemoto;
      gravarJSON(CHAVE_XP_LOCAL, xpAtual);

      if (window.UFSMGamificacao && typeof window.UFSMGamificacao.importarEstadoGamificacao === "function") {
        window.UFSMGamificacao.importarEstadoGamificacao({ xp: xpAtual });
      }
      nivelAnterior = calcularNivelPorXP(xpRemoto);
    }

    mostrarAviso("ok", "Progresso restaurado da sua conta!");
    return true;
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

    const { data, error } = await clienteSupabase
      .from(TABELA_PROGRESSO)
      .select("id, apelido, aparece_no_ranking, xp_total, nivel, questoes_respondidas, acertos, simulados_finalizados, atualizado_em")
      .eq("id", usuarioAtual.id)
      .maybeSingle();

    if (error) {
      console.warn("Erro ao carregar progresso no Supabase:", error.message);
      return null;
    }

    perfilRemoto = data || null;
    return perfilRemoto;
  }

  async function enviarResumoProgresso(motivo) {
    if (!clienteSupabase || !usuarioAtual || sincronizandoAgora) return false;
    if (!perfilRemoto || !perfilRemoto.apelido) return false;

    sincronizandoAgora = true;
    try {
      const resumo = lerResumoConsolidado();
      const dadosEnvio = {
        id: usuarioAtual.id,
        apelido: perfilRemoto.apelido,
        aparece_no_ranking: Boolean(perfilRemoto.aparece_no_ranking),
        xp_total: resumo.xp_total,
        nivel: resumo.nivel,
        questoes_respondidas: resumo.questoes_respondidas,
        acertos: resumo.acertos,
        simulados_finalizados: resumo.simulados_finalizados,
        atualizado_em: new Date().toISOString()
      };

      const { data, error } = await clienteSupabase
        .from(TABELA_PROGRESSO)
        .upsert(dadosEnvio, { onConflict: "id" })
        .select()
        .single();

      if (error) {
        console.warn("Não foi possível sincronizar progresso:", error.message);
        return false;
      }

      perfilRemoto = data;
      if (motivo) {
        mostrarAviso("ok", `Progresso salvo na nuvem (${motivo}).`);
      }
      if (rankingAberto) {
        carregarRanking();
      }
      return true;
    } finally {
      sincronizandoAgora = false;
    }
  }

  async function salvarConfiguracaoPerfil(apelido, apareceNoRanking) {
    if (!clienteSupabase || !usuarioAtual) return { erro: "Faça login para salvar seu perfil." };

    const apelidoLimpo = String(apelido || "").trim().slice(0, 32);
    if (apelidoLimpo.length < 2) {
      return { erro: "Digite um apelido com pelo menos 2 letras." };
    }

    const resumo = lerResumoConsolidado();
    const dadosEnvio = {
      id: usuarioAtual.id,
      apelido: apelidoLimpo,
      aparece_no_ranking: Boolean(apareceNoRanking),
      xp_total: resumo.xp_total,
      nivel: resumo.nivel,
      questoes_respondidas: resumo.questoes_respondidas,
      acertos: resumo.acertos,
      simulados_finalizados: resumo.simulados_finalizados,
      atualizado_em: new Date().toISOString()
    };

    const { data, error } = await clienteSupabase
      .from(TABELA_PROGRESSO)
      .upsert(dadosEnvio, { onConflict: "id" })
      .select()
      .single();

    if (error) {
      return { erro: "Não foi possível salvar agora. Tente novamente em instantes." };
    }

    perfilRemoto = data;
    atualizarBotaoConta();
    if (rankingAberto) {
      carregarRanking();
    }
    return { ok: true, dados: data };
  }

  /* ---------- Sessão e Autenticação ---------- */
  async function tratarSessaoAtual(sessao) {
    usuarioAtual = sessao && sessao.user ? sessao.user : null;

    if (!usuarioAtual) {
      perfilRemoto = null;
      atualizarBotaoConta();
      if (rankingAberto) carregarRanking();
      return;
    }

    await carregarPerfilRemoto();
    atualizarBotaoConta();

    if (!perfilRemoto || !perfilRemoto.apelido) {
      // Primeira entrada: pedir apelido e perguntar se quer aparecer no ranking (desligado por padrão)
      abrirModalPrimeiraEntrada(true);
    } else {
      restaurarProgressoSeMaior(perfilRemoto);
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
        btnTopo.title = "Entrar com e-mail para salvar progresso e participar do ranking";
      }
      if (btnMobile) btnMobile.textContent = "Entrar / Criar conta";
    }
  }

  /* ---------- Modais (Login e Primeira Entrada / Conta) ---------- */
  function abrirModalLogin() {
    const modal = $("modal-login-supabase");
    if (!modal) return;
    const msg = $("login-mensagem-status");
    const blocoCodigo = $("login-bloco-codigo");
    const formEmail = $("form-login-email");

    if (msg) {
      msg.textContent = "";
      msg.className = "supa-status oculto";
    }
    if (blocoCodigo) blocoCodigo.classList.add("oculto");
    if (formEmail) formEmail.reset();
    ultimoEmailEnviado = "";

    modal.classList.remove("oculto");
    const campoEmail = $("input-login-email");
    if (campoEmail) setTimeout(() => campoEmail.focus(), 50);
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
    const checkRanking = $("check-aparece-ranking");
    const btnSair = $("btn-sair-conta-supabase");
    const emailTexto = $("perfil-supa-email");
    const msg = $("perfil-supa-status");

    if (titulo) {
      titulo.textContent = ehPrimeiraVez ? "Bem-vindo(a)! Configure seu apelido" : "Sua conta e ranking";
    }
    if (subtitulo) {
      subtitulo.textContent = ehPrimeiraVez
        ? "Escolha como você quer ser chamado(a). Participar do ranking é opcional."
        : "Altere seu apelido ou escolha se deseja aparecer no ranking.";
    }
    if (emailTexto) {
      emailTexto.textContent = usuarioAtual && usuarioAtual.email ? usuarioAtual.email : "";
    }
    if (campoApelido) {
      campoApelido.value = (perfilRemoto && perfilRemoto.apelido) ? perfilRemoto.apelido : "";
    }
    if (checkRanking) {
      // Na primeira entrada, desligado por padrão (false)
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

    // Esconde as demais seções principais sem mexer no app.js
    const idsParaEsconder = [
      "secao-estudo",
      "secao-simulados",
      "secao-caderno",
      "secao-perfil",
      "painel-resultado-simulado",
      "barra-simulado"
    ];
    idsParaEsconder.forEach((id) => {
      const el = $(id);
      if (el) el.classList.add("oculto");
    });

    // Atualiza estado visual das abas na barra superior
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

    const valorAluno = Number(perfilRemoto[abaInfo.coluna]) || 0;
    const { count, error } = await clienteSupabase
      .from(TABELA_PROGRESSO)
      .select("id", { count: "exact", head: true })
      .eq("aparece_no_ranking", true)
      .gt(abaInfo.coluna, valorAluno);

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
              Seu estudo continua salvo neste aparelho, mas entrando com seu e-mail você sincroniza entre dispositivos e pode aparecer no ranking quando quiser.
            </p>
          </div>
          <button type="button" class="botao-primario" id="btn-ranking-entrar">Entrar com e-mail</button>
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
            <p class="texto-suave texto-pequeno">Escolha um apelido e decida se quer exibir sua posição.</p>
          </div>
          <button type="button" class="botao-primario" id="btn-ranking-configurar">Escolher apelido</button>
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

    // Aluno está logado e aparece no ranking
    const indiceTop = listaTop.findIndex((item) => item.id === usuarioAtual.id);
    const posicaoFinal = indiceTop >= 0 ? indiceTop + 1 : posicaoExata;
    const textoPosicao = posicaoFinal ? `#${posicaoFinal}` : "—";

    caixa.innerHTML = `
      <div class="ranking-minha-posicao">
        <div class="ranking-minha-posicao-info">
          <span class="ranking-posicao-badge">${textoPosicao}</span>
          <div>
            <strong>Sua posição em ${escaparHTML(abaInfo.rotulo)}: ${textoPosicao}</strong>
            <p class="texto-suave texto-pequeno">
              ${escaparHTML(perfilRemoto.apelido)} · ${escaparHTML(abaInfo.formatar(perfilRemoto))} (${escaparHTML(abaInfo.detalhe(perfilRemoto))})
            </p>
          </div>
        </div>
        <button type="button" class="botao-secundario botao-pequeno" id="btn-ranking-editar-perfil">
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
    const abaInfo = ABAS_RANKING[abaRankingAtiva] || ABAS_RANKING.nivel;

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

    const { data, error } = await clienteSupabase
      .from(TABELA_PROGRESSO)
      .select("id, apelido, xp_total, nivel, questoes_respondidas, acertos, simulados_finalizados")
      .eq("aparece_no_ranking", true)
      .order(abaInfo.coluna, { ascending: false })
      .order(abaInfo.desempate, { ascending: false })
      .limit(LIMITE_RANKING);

    if (error) {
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
    renderizarBannerUsuario(lista, posicaoExata, abaInfo);

    if (!corpoTabela) return;

    if (lista.length === 0) {
      corpoTabela.innerHTML = "";
      if (estadoCarregando) {
        estadoCarregando.textContent = "Ainda não há alunos participando do ranking. Seja o primeiro!";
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
        const classeLinha = `ranking-linha${ehUsuario ? " ranking-linha-voce" : ""}${pos <= 3 ? " ranking-top3" : ""}`;
        const nome = linha.apelido && linha.apelido.trim() ? linha.apelido.trim() : "Estudante UFSM";

        return `
          <div class="${classeLinha}">
            <div class="ranking-col-pos">${medalha}</div>
            <div class="ranking-col-aluno">
              <span class="ranking-nome">${escaparHTML(nome)}</span>
              ${ehUsuario ? '<span class="pill accent">Você</span>' : ""}
            </div>
            <div class="ranking-col-valor">
              <strong>${escaparHTML(abaInfo.formatar(linha))}</strong>
              <small class="texto-suave">${escaparHTML(abaInfo.detalhe(linha))}</small>
            </div>
          </div>
        `;
      })
      .join("");
  }

  /* ---------- Gatilhos de Sincronização (Bloco, Simulado e Subida de Nível) ---------- */
  function registrarEventosSincronizacao() {
    nivelAnterior = lerResumoLocalBruto().nivel;

    // 1. Ao responder questões: conta bloco de questões e verifica subida de nível
    document.addEventListener("ufsm:resposta", () => {
      // Aguarda um instante para gamificacao.js atualizar o XP no localStorage
      setTimeout(() => {
        const resumoAtual = lerResumoLocalBruto();
        const subiuNivel = resumoAtual.nivel > nivelAnterior;
        if (subiuNivel) {
          nivelAnterior = resumoAtual.nivel;
          enviarResumoProgresso(`Nível ${resumoAtual.nivel}`);
          return;
        }

        questoesNoBlocoAtual++;
        if (questoesNoBlocoAtual >= TAMANHO_BLOCO) {
          questoesNoBlocoAtual = 0;
          enviarResumoProgresso("bloco de questões");
        }
      }, 250);
    });

    // 2. Ao finalizar um bloco / desafio de domínio
    document.addEventListener("ufsm:desafio-dominio-concluido", () => {
      setTimeout(() => {
        nivelAnterior = lerResumoLocalBruto().nivel;
        questoesNoBlocoAtual = 0;
        enviarResumoProgresso("bloco finalizado");
      }, 300);
    });

    // 3. Ao finalizar um simulado
    document.addEventListener("ufsm:simulado-finalizado", () => {
      setTimeout(() => {
        nivelAnterior = lerResumoLocalBruto().nivel;
        enviarResumoProgresso("simulado finalizado");
      }, 300);
    });
  }

  /* ---------- Eventos de Interface ---------- */
  function registrarEventosInterface() {
    // Botão da aba Ranking
    const abaRanking = $("aba-ranking");
    if (abaRanking) {
      abaRanking.addEventListener("click", abrirTelaRanking);
    }

    // Ao clicar em qualquer outra aba principal ou atalho de perfil, fecha a tela de Ranking
    document.querySelectorAll(".navbar-abas .aba-principal:not(#aba-ranking)").forEach((aba) => {
      aba.addEventListener("click", fecharTelaRanking);
    });
    const btnAtalhoPerfil = $("btn-atalho-perfil");
    if (btnAtalhoPerfil) {
      btnAtalhoPerfil.addEventListener("click", fecharTelaRanking);
    }

    // Subabas do Ranking (Nível, Questões, Pontos (XP), Simulados)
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

    // Botão atualizar ranking
    const btnAtualizar = $("btn-atualizar-ranking");
    if (btnAtualizar) {
      btnAtualizar.addEventListener("click", carregarRanking);
    }

    // Botões de Conta (topo e menu mobile)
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

    // Fechar modais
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
            "O login com Google ainda não está ativado no servidor. Você pode entrar por e-mail abaixo."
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
        const blocoCodigo = $("login-bloco-codigo");
        const email = campoEmail ? campoEmail.value.trim() : "";

        if (!email || !email.includes("@")) {
          exibirStatus(status, "erro", "Digite um endereço de e-mail válido.");
          return;
        }

        if (btnEnviar) btnEnviar.disabled = true;
        exibirStatus(status, "info", "Enviando acesso para seu e-mail...");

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

        ultimoEmailEnviado = email;
        exibirStatus(
          status,
          "sucesso",
          "Pronto! Abra seu e-mail e clique no link \"Sign in\" para entrar."
        );
        if (blocoCodigo) blocoCodigo.classList.remove("oculto");
      });
    }

    // Formulário de verificação por código OTP (opcional, além do link mágico)
    const formCodigo = $("form-login-codigo");
    if (formCodigo) {
      formCodigo.addEventListener("submit", async (ev) => {
        ev.preventDefault();
        if (!clienteSupabase || !ultimoEmailEnviado) return;

        const campoCodigo = $("input-login-codigo");
        const btnConfirmar = $("btn-confirmar-codigo");
        const status = $("login-mensagem-status");
        const codigo = campoCodigo ? campoCodigo.value.trim() : "";

        if (!codigo) {
          exibirStatus(status, "erro", "Digite o código recebido no seu e-mail.");
          return;
        }

        if (btnConfirmar) btnConfirmar.disabled = true;
        exibirStatus(status, "info", "Confirmando código...");

        const { error } = await clienteSupabase.auth.verifyOtp({
          email: ultimoEmailEnviado,
          token: codigo,
          type: "email"
        });

        if (btnConfirmar) btnConfirmar.disabled = false;

        if (error) {
          exibirStatus(status, "erro", "Código inválido ou expirado. Tente novamente ou clique no link do e-mail.");
          return;
        }

        fecharModalLogin();
        mostrarAviso("ok", "Login realizado com sucesso!");
      });
    }

    // Formulário de primeira entrada / configuração do apelido e ranking
    const formPerfil = $("form-perfil-supabase");
    if (formPerfil) {
      formPerfil.addEventListener("submit", async (ev) => {
        ev.preventDefault();
        const campoApelido = $("input-apelido-supabase");
        const checkRanking = $("check-aparece-ranking");
        const btnSalvar = $("btn-salvar-perfil-supabase");
        const status = $("perfil-supa-status");

        if (btnSalvar) btnSalvar.disabled = true;
        exibirStatus(status, "info", "Salvando...");

        const resultado = await salvarConfiguracaoPerfil(
          campoApelido ? campoApelido.value : "",
          checkRanking ? checkRanking.checked : false
        );

        if (btnSalvar) btnSalvar.disabled = false;

        if (resultado.erro) {
          exibirStatus(status, "erro", resultado.erro);
          return;
        }

        fecharModalPerfil();
        mostrarAviso("ok", "Perfil salvo com sucesso!");
      });
    }

    // Botão sair da conta
    const btnSair = $("btn-sair-conta-supabase");
    if (btnSair) {
      btnSair.addEventListener("click", async () => {
        if (!clienteSupabase) return;
        await clienteSupabase.auth.signOut();
        fecharModalPerfil();
        mostrarAviso("ok", "Você saiu da sua conta. Seu progresso local continua salvo.");
      });
    }
  }

  /* ---------- Inicialização ---------- */
  async function iniciar() {
    registrarEventosInterface();
    registrarEventosSincronizacao();

    clienteSupabase = iniciarClienteSupabase();
    if (!clienteSupabase) return;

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
