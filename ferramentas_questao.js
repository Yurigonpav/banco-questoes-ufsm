/*
 * ferramentas_questao.js
 * ----------------------------------------------------------------------------
 * Ferramentas de estudo para o banco de questões:
 *
 *   1. ELIMINAR ALTERNATIVAS: botão com ícone de X em cada alternativa que a deixa riscada
 *      (e ícone de seta para restaurar). Não seleciona a alternativa por engano.
 *
 *   2. MARCAR A IMAGEM DA QUESTÃO: marca-texto, caneta, borracha, linha reta,
 *      desfazer e limpar — com rejeição de palma/dedo após detectar caneta stylus,
 *      proteção contra segundo toque e descarte de traços cancelados (pointercancel).
 *      A barra de ferramentas fica fixa ao rolar e lembra a ferramenta entre questões.
 *
 *   3. ZOOM NA QUESTÃO: amplia o recorte (100%–200%) mantendo as marcações alinhadas.
 *
 *   4. FOLHA DE RASCUNHO PARA CÁLCULOS: tela em branco ou quadriculada por questão,
 *      com a mesma proteção de caneta stylus e salvamento automático local.
 *
 *   5. POP-UP DE ATALHOS DE TECLADO (?): acessível pelo botão ao lado das ferramentas
 *      ou pela tecla "?".
 *
 * Tudo fica salvo no navegador (localStorage), por questão.
 * Não depende de nenhuma biblioteca nem de servidor.
 * ----------------------------------------------------------------------------
 */
(function () {
  'use strict';

  // ==========================================================================
  // Configurações
  // ==========================================================================

  const PREFIXO_ARMAZENAMENTO = 'bq:';
  const LIMITE_HISTORICO = 50;
  const RAIO_BORRACHA_PX = 14;
  const DISTANCIA_MINIMA_PONTOS = 0.0015;
  const NIVEIS_ZOOM = [1, 1.25, 1.5, 1.75, 2];

  const FERRAMENTAS = {
    marcaTexto: {
      rotulo: 'Marca-texto',
      icone: 'marcaTexto',
      espessura: 0.024,
      espessuraMinimaPx: 12,
      dica: 'Arraste sobre a questão para destacar. Atalho: H.',
      cores: [
        { nome: 'Amarelo', valor: '#fff176' },
        { nome: 'Verde', valor: '#aed581' },
        { nome: 'Rosa', valor: '#f48fb1' }
      ]
    },
    caneta: {
      rotulo: 'Caneta',
      icone: 'caneta',
      espessura: 0.004,
      espessuraMinimaPx: 2,
      dica: 'Arraste para escrever ou circular algo na questão. Atalho: P.',
      cores: [
        { nome: 'Vermelho', valor: '#e53935' },
        { nome: 'Azul', valor: '#1e88e5' },
        { nome: 'Preto', valor: '#212121' }
      ]
    },
    borracha: {
      rotulo: 'Borracha',
      icone: 'borracha',
      dica: 'Toque ou arraste sobre um traço para apagá-lo. Atalho: G.'
    }
  };

  const CORES_RASCUNHO = [
    { nome: 'Preto', valor: '#1e293b' },
    { nome: 'Azul', valor: '#1e88e5' },
    { nome: 'Vermelho', valor: '#e53935' }
  ];

  const DICA_SEM_FERRAMENTA = 'Escolha uma ferramenta para marcar a questão (ou use H, P, G no teclado).';

  // Preferências lembradas enquanto o aluno navega entre questões
  const preferencias = {
    ferramentaAtiva: null,
    corMarcaTexto: FERRAMENTAS.marcaTexto.cores[0].valor,
    corCaneta: FERRAMENTAS.caneta.cores[0].valor,
    linhaReta: false,
    modoApenasCaneta: false,   // ativado automaticamente ao detectar pointerType === 'pen'
    zoom: 1,
    corRascunho: CORES_RASCUNHO[0].valor,
    papelRascunho: 'branco'    // 'branco' | 'quadriculado'
  };

  // Guarda o que está montado agora, para podermos desmontar depois
  let limpezasPendentes = [];

  // Controlador da instância atualmente montada (para atalhos de teclado e API)
  let controladorAtual = null;

  // ==========================================================================
  // Utilitários de armazenamento (nunca quebram a página se falharem)
  // ==========================================================================

  function montarChave(tipo, idQuestao) {
    return PREFIXO_ARMAZENAMENTO + tipo + ':' + idQuestao;
  }

  function lerArmazenamento(chave, valorPadrao) {
    try {
      const texto = localStorage.getItem(chave);
      return texto ? JSON.parse(texto) : valorPadrao;
    } catch (erro) {
      return valorPadrao;
    }
  }

  function gravarArmazenamento(chave, lista) {
    try {
      if (!lista || lista.length === 0) {
        localStorage.removeItem(chave);
      } else {
        localStorage.setItem(chave, JSON.stringify(lista));
      }
    } catch (erro) {
      // Armazenamento cheio ou bloqueado: o recurso segue funcionando, só não salva
    }
  }

  // ==========================================================================
  // Ícones (SVG embutido, traço no estilo Lucide, herdam a cor do texto)
  // ==========================================================================

  const CAMINHOS_ICONES = {
    marcaTexto: '<path d="m9 11-6 6v3h9l3-3"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/>',
    caneta: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
    borracha: '<path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/><path d="m5 11 9 9"/>',
    linhaReta: '<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/>',
    desfazer: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/>',
    limpar: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><path d="M10 11v6"/><path d="M14 11v6"/>',
    eliminar: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    restaurar: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/>',
    zoomMenos: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M8 11h6"/>',
    zoomMais: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6"/><path d="M8 11h6"/>',
    rascunho: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/>',
    ajuda: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    stylus: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    grade: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M9 3v18"/><path d="M15 3v18"/>'
  };

  function criarIcone(nome) {
    const espacoSvg = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(espacoSvg, 'svg');
    svg.setAttribute('class', 'fq-icone');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = CAMINHOS_ICONES[nome] || '';
    return svg;
  }

  function definirConteudoDoBotao(botao, nomeIcone, texto) {
    botao.textContent = '';
    if (nomeIcone) botao.appendChild(criarIcone(nomeIcone));
    if (texto) botao.appendChild(document.createTextNode(texto));
  }

  // ==========================================================================
  // Estilos (injetados uma única vez)
  // ==========================================================================

  function injetarEstilos() {
    if (document.getElementById('fq-estilos')) return;

    const estilos = document.createElement('style');
    estilos.id = 'fq-estilos';
    estilos.textContent = `
      /* ---------- Eliminar alternativas ---------- */
      .fq-alternativa { position: relative; }

      .fq-eliminada { text-decoration: line-through; }
      .fq-eliminada > *:not(.fq-botao-eliminar) { opacity: .45; }

      .fq-botao-eliminar {
        position: absolute;
        right: 12px;
        top: 50%;
        transform: translateY(-50%);
        width: 34px;
        height: 34px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        border: 1px solid rgba(127, 127, 127, .45);
        background: rgba(127, 127, 127, .10);
        color: inherit;
        font: 600 15px/1 system-ui, sans-serif;
        cursor: pointer;
        user-select: none;
        text-decoration: none;
      }
      .fq-botao-eliminar:hover { background: rgba(127, 127, 127, .25); }
      .fq-botao-eliminar:focus-visible { outline: 2px solid #3b82f6; outline-offset: 2px; }

      /* ---------- Barra de ferramentas (fixa ao rolar) ---------- */
      .fq-barra {
        position: sticky;
        top: 72px;
        z-index: 25;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        margin: 0 0 10px;
        padding: 8px 10px;
        border-radius: 10px;
        border: 1px solid var(--border, var(--cor-borda, rgba(127, 127, 127, .28)));
        background: var(--bg-1, var(--cor-superficie, #ffffff));
        box-shadow: 0 4px 14px rgba(0, 0, 0, .07);
        font: 500 13px/1.2 system-ui, sans-serif;
        color: inherit;
      }
      .fq-grupo { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
      .fq-separador {
        width: 1px;
        height: 22px;
        background: var(--border, rgba(127, 127, 127, .3));
        margin: 0 2px;
      }

      .fq-botao {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-height: 36px;
        padding: 6px 11px;
        border-radius: 8px;
        border: 1px solid rgba(127, 127, 127, .42);
        background: rgba(127, 127, 127, .09);
        color: inherit;
        font: inherit;
        cursor: pointer;
      }
      .fq-botao:hover:not(:disabled) { background: rgba(127, 127, 127, .20); }
      .fq-botao:focus-visible { outline: 2px solid #3b82f6; outline-offset: 2px; }
      .fq-botao:disabled { opacity: .4; cursor: not-allowed; }
      .fq-botao[aria-pressed="true"] {
        background: var(--fq-destaque, var(--accent, #14305f));
        border-color: var(--fq-destaque, var(--accent, #14305f));
        color: #fff;
      }
      .fq-botao--perigo { background: #b3261e; border-color: #b3261e; color: #fff; }
      .fq-botao--perigo:hover:not(:disabled) { background: #8f1d17; }
      .fq-botao--icone { padding: 6px 8px; min-width: 36px; }
      .fq-botao--zoom-pct { min-width: 52px; font-variant-numeric: tabular-nums; padding: 6px 8px; }

      .fq-cor {
        position: relative;
        width: 26px;
        height: 26px;
        padding: 0;
        border-radius: 50%;
        border: 2px solid rgba(127, 127, 127, .55);
        cursor: pointer;
      }
      .fq-cor[aria-pressed="true"] { outline: 2px solid var(--fq-destaque, #14305f); outline-offset: 2px; }
      .fq-cor:focus-visible { outline: 2px solid #3b82f6; outline-offset: 2px; }

      .fq-icone { width: 1.2em; height: 1.2em; flex: none; }
      .fq-botao-eliminar .fq-icone { width: 18px; height: 18px; }

      .fq-dica { flex-basis: 100%; margin: 0; font-size: 12px; opacity: .78; }

      /* ---------- Zoom na questão ---------- */
      .fq-zoom-palco {
        position: relative;
        width: 100%;
        overflow: auto;
        -webkit-overflow-scrolling: touch;
      }
      .fq-zoom-conteudo {
        position: relative;
        display: block;
        margin: 0 auto;
        width: 100%;
      }
      .fq-zoom-conteudo--ampliado {
        margin: 0;
      }
      .fq-zoom-conteudo--ampliado > img {
        width: 100% !important;
        max-width: none !important;
      }

      /* ---------- Camada de desenho sobre a imagem ---------- */
      .fq-tela {
        position: absolute;
        pointer-events: none;            /* sem ferramenta: o clique passa para a imagem */
        mix-blend-mode: multiply;        /* o marca-texto não esconde o texto */
      }
      .fq-tela--ativa {
        pointer-events: auto;
        cursor: crosshair;
        touch-action: none;              /* modo dedo: impede a página de rolar enquanto desenha */
      }
      .fq-tela--ativa.fq-modo-caneta {
        touch-action: pan-x pan-y;       /* modo caneta: dedo/palma rola a página; só a caneta desenha */
      }

      /* ---------- Modais (Atalhos de Teclado e Folha de Rascunho) ---------- */
      .fq-overlay {
        position: fixed;
        inset: 0;
        z-index: 1200;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
        background: rgba(15, 23, 42, .62);
        backdrop-filter: blur(2px);
      }
      .fq-overlay[hidden] { display: none !important; }

      .fq-dialogo {
        width: min(560px, 100%);
        max-height: 88vh;
        display: flex;
        flex-direction: column;
        border-radius: 14px;
        border: 1px solid var(--border, rgba(127, 127, 127, .35));
        background: var(--bg-1, var(--cor-superficie, #ffffff));
        color: var(--text-0, var(--cor-texto, #141e30));
        box-shadow: 0 20px 50px rgba(0, 0, 0, .35);
        overflow: hidden;
      }
      .fq-dialogo--rascunho {
        width: min(980px, 96vw);
        height: min(760px, 88vh);
      }
      .fq-dialogo-topo {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
        padding: 12px 16px;
        border-bottom: 1px solid var(--border, rgba(127, 127, 127, .25));
      }
      .fq-dialogo-topo h3 {
        margin: 0;
        font-size: 1rem;
        font-weight: 700;
      }
      .fq-dialogo-corpo {
        padding: 14px 16px;
        overflow-y: auto;
      }

      /* Tabela de atalhos */
      .fq-atalhos-lista {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
        gap: 8px 14px;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .fq-atalhos-lista li {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 8px 10px;
        border-radius: 8px;
        background: rgba(127, 127, 127, .08);
        font-size: .88rem;
      }
      .fq-kbd {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        flex-shrink: 0;
      }
      .fq-kbd kbd {
        display: inline-block;
        padding: 3px 7px;
        border-radius: 6px;
        border: 1px solid rgba(127, 127, 127, .45);
        background: var(--bg-1, var(--cor-superficie, #ffffff));
        font: 600 12px/1.2 ui-monospace, SFMono-Regular, Menlo, monospace;
        box-shadow: 0 1px 0 rgba(0, 0, 0, .14);
      }
      .fq-atalhos-nota {
        margin: 12px 0 0;
        font-size: .82rem;
        opacity: .8;
      }

      /* Folha de rascunho */
      .fq-rascunho-barra {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        padding: 10px 14px;
        border-bottom: 1px solid var(--border, rgba(127, 127, 127, .22));
      }
      .fq-rascunho-palco {
        position: relative;
        flex: 1 1 auto;
        min-height: 300px;
        background-color: #ffffff;
        overflow: hidden;
      }
      .fq-rascunho-palco--quadriculado {
        background-image:
          linear-gradient(to right, rgba(148, 163, 184, .28) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(148, 163, 184, .28) 1px, transparent 1px);
        background-size: 24px 24px;
      }
      .fq-rascunho-canvas {
        display: block;
        width: 100%;
        height: 100%;
        cursor: crosshair;
        touch-action: none;
      }
      .fq-rascunho-canvas.fq-modo-caneta {
        touch-action: pan-x pan-y;
      }

      @media (max-width: 520px) {
        .fq-barra { top: 58px; padding: 6px 8px; }
        .fq-botao { padding: 6px 9px; }
        .fq-separador { display: none; }
      }
    `;
    document.head.appendChild(estilos);
  }

  // ==========================================================================
  // Pop-up de Atalhos de Teclado (singleton compartilhado)
  // ==========================================================================

  let overlayAtalhos = null;

  function garantirModalAtalhos() {
    if (overlayAtalhos) return overlayAtalhos;

    overlayAtalhos = document.createElement('div');
    overlayAtalhos.className = 'fq-overlay';
    overlayAtalhos.id = 'fq-modal-atalhos';
    overlayAtalhos.setAttribute('role', 'dialog');
    overlayAtalhos.setAttribute('aria-modal', 'true');
    overlayAtalhos.setAttribute('aria-label', 'Atalhos de teclado e dicas de caneta');
    overlayAtalhos.hidden = true;

    overlayAtalhos.innerHTML = `
      <div class="fq-dialogo">
        <div class="fq-dialogo-topo">
          <h3>Atalhos de teclado e caneta</h3>
          <button type="button" class="fq-botao" data-fq-fechar-atalhos>Fechar (Esc)</button>
        </div>
        <div class="fq-dialogo-corpo">
          <ul class="fq-atalhos-lista">
            <li><span>Marcar alternativa</span><span class="fq-kbd"><kbd>A</kbd>–<kbd>E</kbd></span></li>
            <li><span>Eliminar / restaurar alternativa</span><span class="fq-kbd"><kbd>Shift</kbd>+<kbd>A</kbd>–<kbd>E</kbd></span></li>
            <li><span>Confirmar resposta ou avançar</span><span class="fq-kbd"><kbd>Enter</kbd></span></li>
            <li><span>Questão anterior / próxima</span><span class="fq-kbd"><kbd>←</kbd> <kbd>→</kbd></span></li>
            <li><span>Ativar / desativar Marca-texto</span><span class="fq-kbd"><kbd>H</kbd></span></li>
            <li><span>Ativar / desativar Caneta</span><span class="fq-kbd"><kbd>P</kbd></span></li>
            <li><span>Ativar / desativar Borracha</span><span class="fq-kbd"><kbd>G</kbd></span></li>
            <li><span>Desfazer último traço</span><span class="fq-kbd"><kbd>Ctrl</kbd>+<kbd>Z</kbd></span></li>
            <li><span>Abrir / fechar este guia</span><span class="fq-kbd"><kbd>?</kbd></span></li>
            <li><span>Fechar janelas ou sair da ferramenta</span><span class="fq-kbd"><kbd>Esc</kbd></span></li>
          </ul>
          <p class="fq-atalhos-nota">
            <strong>Tablet e caneta stylus:</strong> assim que a caneta é detectada, o modo <em>Só caneta</em> liga automaticamente para evitar marcas com a palma da mão — o dedo continua rolando a página normalmente.
          </p>
        </div>
      </div>
    `;

    overlayAtalhos.addEventListener('click', function (ev) {
      if (ev.target === overlayAtalhos || ev.target.closest('[data-fq-fechar-atalhos]')) {
        fecharModalAtalhos();
      }
    });

    document.body.appendChild(overlayAtalhos);
    return overlayAtalhos;
  }

  function abrirModalAtalhos() {
    const modal = garantirModalAtalhos();
    modal.hidden = false;
    const btnFechar = modal.querySelector('[data-fq-fechar-atalhos]');
    if (btnFechar) btnFechar.focus();
  }

  function fecharModalAtalhos() {
    if (!overlayAtalhos || overlayAtalhos.hidden) return false;
    overlayAtalhos.hidden = true;
    return true;
  }

  function alternarModalAtalhos() {
    const modal = garantirModalAtalhos();
    if (modal.hidden) abrirModalAtalhos();
    else fecharModalAtalhos();
  }

  // ==========================================================================
  // Utilitários de geometria da borracha (compartilhados entre questão e rascunho)
  // ==========================================================================

  function distanciaPontoSegmento(px, py, ax, ay, bx, by) {
    const dx = bx - ax;
    const dy = by - ay;
    const comprimentoAoQuadrado = dx * dx + dy * dy;
    let posicao = comprimentoAoQuadrado
      ? ((px - ax) * dx + (py - ay) * dy) / comprimentoAoQuadrado
      : 0;
    posicao = Math.max(0, Math.min(1, posicao));
    return Math.hypot(px - (ax + posicao * dx), py - (ay + posicao * dy));
  }

  function tracoEstaPerto(traco, xPx, yPx, largura, altura, espessuraMinimaPx) {
    const metadeDaEspessura = Math.max(traco.espessura * largura, espessuraMinimaPx) / 2;
    const alcance = RAIO_BORRACHA_PX + metadeDaEspessura;

    for (let i = 0; i < traco.pontos.length; i++) {
      const a = traco.pontos[i];
      const b = traco.pontos[i + 1] || a;
      const distancia = distanciaPontoSegmento(
        xPx, yPx, a[0] * largura, a[1] * altura, b[0] * largura, b[1] * altura
      );
      if (distancia <= alcance) return true;
    }
    return false;
  }

  // ==========================================================================
  // Folha de Rascunho para Cálculos (salva por questão)
  // ==========================================================================

  function criarModalRascunho(idQuestao, aoDetectarCaneta) {
    const chave = montarChave('rascunho', idQuestao);
    let tracos = lerArmazenamento(chave, []);
    const historico = [];
    let ferramentaRascunho = 'caneta'; // 'caneta' | 'borracha'
    let ponteiroAtivoId = null;
    let tracoEmAndamento = null;
    let apagouNesteGesto = false;
    let instantaneoAntesDeApagar = null;

    const overlay = document.createElement('div');
    overlay.className = 'fq-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Folha de rascunho para cálculos');
    overlay.hidden = true;

    const dialogo = document.createElement('div');
    dialogo.className = 'fq-dialogo fq-dialogo--rascunho';

    const topo = document.createElement('div');
    topo.className = 'fq-dialogo-topo';
    const titulo = document.createElement('h3');
    titulo.textContent = 'Folha de rascunho (cálculos)';
    const btnFechar = document.createElement('button');
    btnFechar.type = 'button';
    btnFechar.className = 'fq-botao';
    btnFechar.textContent = 'Fechar (Esc)';
    btnFechar.addEventListener('click', fechar);
    topo.appendChild(titulo);
    topo.appendChild(btnFechar);

    const barra = document.createElement('div');
    barra.className = 'fq-rascunho-barra';

    const btnCaneta = document.createElement('button');
    btnCaneta.type = 'button';
    btnCaneta.className = 'fq-botao';
    definirConteudoDoBotao(btnCaneta, 'caneta', 'Caneta');
    btnCaneta.addEventListener('click', function () {
      ferramentaRascunho = 'caneta';
      atualizarBarra();
    });

    const btnBorracha = document.createElement('button');
    btnBorracha.type = 'button';
    btnBorracha.className = 'fq-botao';
    definirConteudoDoBotao(btnBorracha, 'borracha', 'Borracha');
    btnBorracha.addEventListener('click', function () {
      ferramentaRascunho = 'borracha';
      atualizarBarra();
    });

    const grupoCores = document.createElement('div');
    grupoCores.className = 'fq-grupo';

    const btnPapel = document.createElement('button');
    btnPapel.type = 'button';
    btnPapel.className = 'fq-botao';
    definirConteudoDoBotao(btnPapel, 'grade', 'Quadriculado');
    btnPapel.addEventListener('click', function () {
      preferencias.papelRascunho = preferencias.papelRascunho === 'quadriculado' ? 'branco' : 'quadriculado';
      atualizarBarra();
    });

    const btnDesfazer = document.createElement('button');
    btnDesfazer.type = 'button';
    btnDesfazer.className = 'fq-botao';
    definirConteudoDoBotao(btnDesfazer, 'desfazer', 'Desfazer');
    btnDesfazer.addEventListener('click', desfazer);

    const btnLimpar = document.createElement('button');
    btnLimpar.type = 'button';
    btnLimpar.className = 'fq-botao';
    definirConteudoDoBotao(btnLimpar, 'limpar', 'Limpar folha');
    btnLimpar.addEventListener('click', function () {
      if (!tracos.length) return;
      guardarParaDesfazer();
      tracos = [];
      gravarArmazenamento(chave, tracos);
      redesenhar();
      atualizarBarra();
    });

    barra.appendChild(btnCaneta);
    barra.appendChild(btnBorracha);
    barra.appendChild(grupoCores);
    barra.appendChild(btnPapel);
    barra.appendChild(btnDesfazer);
    barra.appendChild(btnLimpar);

    const palco = document.createElement('div');
    palco.className = 'fq-rascunho-palco';

    const canvas = document.createElement('canvas');
    canvas.className = 'fq-rascunho-canvas';
    palco.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    dialogo.appendChild(topo);
    dialogo.appendChild(barra);
    dialogo.appendChild(palco);
    overlay.appendChild(dialogo);
    document.body.appendChild(overlay);

    overlay.addEventListener('click', function (ev) {
      if (ev.target === overlay) fechar();
    });

    function ajustarCanvas() {
      const proporcao = window.devicePixelRatio || 1;
      const largura = palco.clientWidth;
      const altura = palco.clientHeight;
      if (!largura || !altura) return;
      canvas.width = Math.round(largura * proporcao);
      canvas.height = Math.round(altura * proporcao);
      redesenhar();
    }

    function desenharTraco(traco) {
      if (!traco.pontos.length) return;
      const proporcao = window.devicePixelRatio || 1;
      const espessuraPx = Math.max(traco.espessura * canvas.width, 2 * proporcao);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = traco.cor;
      ctx.lineWidth = espessuraPx;
      ctx.beginPath();
      const primeiro = traco.pontos[0];
      ctx.moveTo(primeiro[0] * canvas.width, primeiro[1] * canvas.height);
      traco.pontos.forEach(function (p) {
        ctx.lineTo(p[0] * canvas.width, p[1] * canvas.height);
      });
      ctx.stroke();
    }

    function redesenhar() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      tracos.forEach(desenharTraco);
      if (tracoEmAndamento) desenharTraco(tracoEmAndamento);
    }

    function guardarParaDesfazer(instantaneo) {
      historico.push(instantaneo !== undefined ? instantaneo : JSON.stringify(tracos));
      if (historico.length > LIMITE_HISTORICO) historico.shift();
    }

    function desfazer() {
      if (!historico.length) return;
      tracos = JSON.parse(historico.pop());
      gravarArmazenamento(chave, tracos);
      redesenhar();
      atualizarBarra();
    }

    function lerPosicao(ev) {
      const caixa = canvas.getBoundingClientRect();
      const x = (ev.clientX - caixa.left) / caixa.width;
      const y = (ev.clientY - caixa.top) / caixa.height;
      return [Math.min(1, Math.max(0, x)), Math.min(1, Math.max(0, y))];
    }

    function apagarPerto(x, y) {
      const xPx = x * canvas.clientWidth;
      const yPx = y * canvas.clientHeight;
      const antes = tracos.length;
      tracos = tracos.filter(function (t) {
        return !tracoEstaPerto(t, xPx, yPx, canvas.clientWidth, canvas.clientHeight, 2);
      });
      return tracos.length !== antes;
    }

    function aoDown(ev) {
      if (ev.pointerType === 'pen' && !preferencias.modoApenasCaneta) {
        preferencias.modoApenasCaneta = true;
        sincronizarModoCaneta();
        if (aoDetectarCaneta) aoDetectarCaneta();
      }
      if (ev.pointerType === 'touch' && preferencias.modoApenasCaneta) return;
      if (ev.pointerType === 'mouse' && ev.button !== 0) return;
      if (ponteiroAtivoId !== null) return;

      ponteiroAtivoId = ev.pointerId;
      ev.preventDefault();
      try { canvas.setPointerCapture(ev.pointerId); } catch (e) {}

      const pos = lerPosicao(ev);
      if (ferramentaRascunho === 'borracha' || (ev.pointerType === 'pen' && ev.button === 5)) {
        apagouNesteGesto = false;
        instantaneoAntesDeApagar = JSON.stringify(tracos);
        if (apagarPerto(pos[0], pos[1])) apagouNesteGesto = true;
        redesenhar();
        return;
      }

      tracoEmAndamento = {
        cor: preferencias.corRascunho,
        espessura: 0.0032,
        pontos: [pos]
      };
      redesenhar();
    }

    function aoMove(ev) {
      if (ev.pointerId !== ponteiroAtivoId) return;
      const eventos = typeof ev.getCoalescedEvents === 'function' ? ev.getCoalescedEvents() : [ev];
      const lista = eventos && eventos.length ? eventos : [ev];

      if (instantaneoAntesDeApagar !== null) {
        lista.forEach(function (e) {
          const p = lerPosicao(e);
          if (apagarPerto(p[0], p[1])) apagouNesteGesto = true;
        });
        redesenhar();
        return;
      }

      if (!tracoEmAndamento) return;
      lista.forEach(function (e) {
        const p = lerPosicao(e);
        const ult = tracoEmAndamento.pontos[tracoEmAndamento.pontos.length - 1];
        if (Math.hypot(p[0] - ult[0], p[1] - ult[1]) >= DISTANCIA_MINIMA_PONTOS) {
          tracoEmAndamento.pontos.push(p);
        }
      });
      redesenhar();
    }

    function aoUp(ev) {
      if (ev.pointerId !== ponteiroAtivoId) return;
      try { canvas.releasePointerCapture(ev.pointerId); } catch (e) {}
      ponteiroAtivoId = null;

      if (instantaneoAntesDeApagar !== null) {
        if (apagouNesteGesto) {
          guardarParaDesfazer(instantaneoAntesDeApagar);
          gravarArmazenamento(chave, tracos);
        }
        instantaneoAntesDeApagar = null;
        apagouNesteGesto = false;
        atualizarBarra();
        return;
      }

      if (!tracoEmAndamento) return;
      guardarParaDesfazer();
      tracos.push(tracoEmAndamento);
      tracoEmAndamento = null;
      gravarArmazenamento(chave, tracos);
      redesenhar();
      atualizarBarra();
    }

    function aoCancel(ev) {
      if (ev.pointerId !== ponteiroAtivoId) return;
      try { canvas.releasePointerCapture(ev.pointerId); } catch (e) {}
      ponteiroAtivoId = null;

      if (instantaneoAntesDeApagar !== null) {
        tracos = JSON.parse(instantaneoAntesDeApagar);
        instantaneoAntesDeApagar = null;
        apagouNesteGesto = false;
      }
      tracoEmAndamento = null;
      redesenhar();
    }

    canvas.addEventListener('pointerdown', aoDown);
    canvas.addEventListener('pointermove', aoMove);
    canvas.addEventListener('pointerup', aoUp);
    canvas.addEventListener('pointercancel', aoCancel);

    function sincronizarModoCaneta() {
      canvas.classList.toggle('fq-modo-caneta', preferencias.modoApenasCaneta);
    }

    function atualizarBarra() {
      btnCaneta.setAttribute('aria-pressed', String(ferramentaRascunho === 'caneta'));
      btnBorracha.setAttribute('aria-pressed', String(ferramentaRascunho === 'borracha'));
      btnPapel.setAttribute('aria-pressed', String(preferencias.papelRascunho === 'quadriculado'));
      palco.classList.toggle('fq-rascunho-palco--quadriculado', preferencias.papelRascunho === 'quadriculado');
      btnDesfazer.disabled = historico.length === 0;
      btnLimpar.disabled = tracos.length === 0;
      sincronizarModoCaneta();

      grupoCores.textContent = '';
      CORES_RASCUNHO.forEach(function (cor) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'fq-cor';
        b.style.background = cor.valor;
        b.title = cor.nome;
        b.setAttribute('aria-label', 'Cor ' + cor.nome);
        b.setAttribute('aria-pressed', String(preferencias.corRascunho === cor.valor));
        b.addEventListener('click', function () {
          preferencias.corRascunho = cor.valor;
          ferramentaRascunho = 'caneta';
          atualizarBarra();
        });
        grupoCores.appendChild(b);
      });
    }

    function abrir() {
      overlay.hidden = false;
      atualizarBarra();
      requestAnimationFrame(ajustarCanvas);
    }

    function fechar() {
      if (overlay.hidden) return false;
      overlay.hidden = true;
      return true;
    }

    function alternar() {
      if (overlay.hidden) abrir();
      else fechar();
    }

    function estaAberto() {
      return !overlay.hidden;
    }

    let observador = null;
    if (typeof ResizeObserver !== 'undefined') {
      observador = new ResizeObserver(ajustarCanvas);
      observador.observe(palco);
    }

    function destruir() {
      if (observador) observador.disconnect();
      overlay.remove();
    }

    return {
      abrir: abrir,
      fechar: fechar,
      alternar: alternar,
      estaAberto: estaAberto,
      desfazer: desfazer,
      sincronizarModoCaneta: sincronizarModoCaneta,
      temTracos: function () { return tracos.length > 0; },
      destruir: destruir
    };
  }

  // ==========================================================================
  // Parte 1 — Eliminar alternativas
  // ==========================================================================

  function montarEliminacaoDeAlternativas(idQuestao, alternativas) {
    const chave = montarChave('eliminadas', idQuestao);
    const letrasEliminadas = new Set(lerArmazenamento(chave, []));

    Array.from(alternativas).forEach(function (alternativa, indice) {
      const letra = alternativa.dataset.letra || String.fromCharCode(65 + indice);

      const jaPosicionada = getComputedStyle(alternativa).position !== 'static';
      if (!jaPosicionada) alternativa.classList.add('fq-alternativa');

      const botao = document.createElement('span');
      botao.className = 'fq-botao-eliminar';
      botao.setAttribute('role', 'button');
      botao.tabIndex = 0;

      function atualizarAparencia() {
        const eliminada = letrasEliminadas.has(letra);
        alternativa.classList.toggle('fq-eliminada', eliminada);
        botao.textContent = '';
        botao.appendChild(criarIcone(eliminada ? 'restaurar' : 'eliminar'));
        const texto = eliminada
          ? 'Restaurar alternativa ' + letra.toUpperCase()
          : 'Eliminar alternativa ' + letra.toUpperCase();
        botao.title = texto;
        botao.setAttribute('aria-label', texto);
      }

      function alternarEliminacao(evento) {
        evento.preventDefault();
        evento.stopPropagation();

        if (letrasEliminadas.has(letra)) {
          letrasEliminadas.delete(letra);
        } else {
          letrasEliminadas.add(letra);
        }
        gravarArmazenamento(chave, Array.from(letrasEliminadas));
        atualizarAparencia();
      }

      function aoPressionarTecla(evento) {
        if (evento.key === 'Enter' || evento.key === ' ') alternarEliminacao(evento);
      }

      function aoSoltarTecla(evento) {
        if (evento.key === ' ') {
          evento.preventDefault();
          evento.stopPropagation();
        }
      }

      botao.addEventListener('click', alternarEliminacao);
      botao.addEventListener('keydown', aoPressionarTecla);
      botao.addEventListener('keyup', aoSoltarTecla);

      alternativa.appendChild(botao);
      atualizarAparencia();

      limpezasPendentes.push(function () {
        botao.remove();
        alternativa.classList.remove('fq-eliminada');
        if (!jaPosicionada) alternativa.classList.remove('fq-alternativa');
      });
    });
  }

  // ==========================================================================
  // Parte 2 — Desenhar sobre a imagem da questão + Zoom + Barra Fixa
  // ==========================================================================

  function montarDesenhoSobreImagem(idQuestao, idBaseRascunho, imagem, elementoAntesDaBarra) {
    const chave = montarChave('desenho', idQuestao);
    const containerOriginal = imagem.parentElement;

    // Envolve a imagem em palco de zoom para que as marcações acompanhem o zoom com nitidez
    const zoomPalco = document.createElement('div');
    zoomPalco.className = 'fq-zoom-palco';
    const zoomConteudo = document.createElement('div');
    zoomConteudo.className = 'fq-zoom-conteudo';

    containerOriginal.insertBefore(zoomPalco, imagem);
    zoomConteudo.appendChild(imagem);
    zoomPalco.appendChild(zoomConteudo);

    // ----- Estado do desenho -----
    let tracos = lerArmazenamento(chave, []);
    const historico = [];
    let ferramentaAtiva = preferencias.ferramentaAtiva; // mantém a ferramenta escolhida entre questões
    let ponteiroAtivoId = null;
    let tracoEmAndamento = null;
    let pontoInicial = null;
    let apagouNesteGesto = false;
    let instantaneoAntesDeApagar = null;
    let aguardandoConfirmacaoDeLimpar = false;
    let temporizadorConfirmacao = null;

    // ----- Camada de desenho (canvas) -----
    const tela = document.createElement('canvas');
    tela.className = 'fq-tela';
    tela.setAttribute('aria-hidden', 'true');
    zoomConteudo.appendChild(tela);
    const contexto = tela.getContext('2d');

    // ----- Folha de rascunho para cálculos -----
    const rascunho = criarModalRascunho(idBaseRascunho, function () {
      atualizarInterface();
    });

    function ajustarTelaAoTamanhoDaImagem() {
      const proporcao = window.devicePixelRatio || 1;
      const largura = imagem.clientWidth;
      const altura = imagem.clientHeight;
      if (!largura || !altura) return;

      tela.style.left = imagem.offsetLeft + 'px';
      tela.style.top = imagem.offsetTop + 'px';
      tela.style.width = largura + 'px';
      tela.style.height = altura + 'px';
      tela.width = Math.round(largura * proporcao);
      tela.height = Math.round(altura * proporcao);
      redesenhar();
    }

    function aplicarZoom() {
      const z = preferencias.zoom;
      const ampliado = z > 1.001;
      zoomConteudo.classList.toggle('fq-zoom-conteudo--ampliado', ampliado);
      zoomConteudo.style.width = ampliado ? Math.round(z * 100) + '%' : '100%';
      atualizarBotoesZoom();
      requestAnimationFrame(ajustarTelaAoTamanhoDaImagem);
    }

    function ajustarZoom(delta) {
      const indiceAtual = NIVEIS_ZOOM.indexOf(preferencias.zoom);
      const base = indiceAtual === -1 ? 0 : indiceAtual;
      const proximo = Math.max(0, Math.min(NIVEIS_ZOOM.length - 1, base + delta));
      preferencias.zoom = NIVEIS_ZOOM[proximo];
      aplicarZoom();
    }

    function redefinirZoom() {
      preferencias.zoom = 1;
      aplicarZoom();
    }

    function desenharTraco(traco) {
      if (!traco.pontos.length) return;

      const proporcao = window.devicePixelRatio || 1;
      const configuracao = FERRAMENTAS[traco.ferramenta];
      const espessuraPx = Math.max(
        traco.espessura * tela.width,
        configuracao.espessuraMinimaPx * proporcao
      );

      contexto.lineCap = 'round';
      contexto.lineJoin = 'round';
      contexto.strokeStyle = traco.cor;
      contexto.lineWidth = espessuraPx;

      contexto.beginPath();
      const primeiro = traco.pontos[0];
      contexto.moveTo(primeiro[0] * tela.width, primeiro[1] * tela.height);
      traco.pontos.forEach(function (ponto) {
        contexto.lineTo(ponto[0] * tela.width, ponto[1] * tela.height);
      });
      contexto.stroke();
    }

    function redesenhar() {
      contexto.clearRect(0, 0, tela.width, tela.height);
      tracos.forEach(desenharTraco);
      if (tracoEmAndamento) desenharTraco(tracoEmAndamento);
    }

    function salvar() {
      gravarArmazenamento(chave, tracos);
    }

    // ----- Histórico (desfazer) -----
    function guardarParaDesfazer(instantaneo) {
      historico.push(instantaneo !== undefined ? instantaneo : JSON.stringify(tracos));
      if (historico.length > LIMITE_HISTORICO) historico.shift();
    }

    function desfazer() {
      if (rascunho.estaAberto()) {
        rascunho.desfazer();
        return;
      }
      if (!historico.length) return;
      tracos = JSON.parse(historico.pop());
      salvar();
      redesenhar();
      atualizarBotoesDeAcao();
    }

    function limpar() {
      if (!tracos.length) return;
      guardarParaDesfazer();
      tracos = [];
      salvar();
      redesenhar();
      atualizarBotoesDeAcao();
    }

    function apagarPerto(x, y) {
      const xPx = x * tela.clientWidth;
      const yPx = y * tela.clientHeight;
      const quantidadeAntes = tracos.length;
      tracos = tracos.filter(function (traco) {
        const cfg = FERRAMENTAS[traco.ferramenta];
        return !tracoEstaPerto(traco, xPx, yPx, tela.clientWidth, tela.clientHeight, cfg.espessuraMinimaPx);
      });
      return tracos.length !== quantidadeAntes;
    }

    // ----- Eventos de ponteiro (rejeição de palma, ponteiro único e cancelamento seguro) -----
    function lerPosicao(evento) {
      const caixa = tela.getBoundingClientRect();
      const x = (evento.clientX - caixa.left) / caixa.width;
      const y = (evento.clientY - caixa.top) / caixa.height;
      return [Math.min(1, Math.max(0, x)), Math.min(1, Math.max(0, y))];
    }

    function aoComecarGesto(evento) {
      if (!ferramentaAtiva) return;

      // Ao detectar uma caneta stylus pela primeira vez, ativa o modo "Só caneta":
      // a partir daí, palma e dedo rolam a página sem riscar a questão.
      if (evento.pointerType === 'pen' && !preferencias.modoApenasCaneta) {
        preferencias.modoApenasCaneta = true;
        atualizarInterface();
        rascunho.sincronizarModoCaneta();
      }

      if (evento.pointerType === 'touch' && preferencias.modoApenasCaneta) {
        return; // deixa o navegador rolar a página normalmente com o dedo
      }

      if (evento.pointerType === 'mouse' && evento.button !== 0) {
        return;
      }

      // Ignora segundo toque enquanto já existe um traço ativo
      if (ponteiroAtivoId !== null) {
        return;
      }

      ponteiroAtivoId = evento.pointerId;
      evento.preventDefault();
      try { tela.setPointerCapture(evento.pointerId); } catch (e) {}

      const posicao = lerPosicao(evento);

      const usarBorracha = ferramentaAtiva === 'borracha' || (evento.pointerType === 'pen' && evento.button === 5);
      if (usarBorracha) {
        apagouNesteGesto = false;
        instantaneoAntesDeApagar = JSON.stringify(tracos);
        if (apagarPerto(posicao[0], posicao[1])) apagouNesteGesto = true;
        redesenhar();
        return;
      }

      const configuracao = FERRAMENTAS[ferramentaAtiva];
      pontoInicial = posicao;
      tracoEmAndamento = {
        ferramenta: ferramentaAtiva,
        cor: ferramentaAtiva === 'marcaTexto' ? preferencias.corMarcaTexto : preferencias.corCaneta,
        espessura: configuracao.espessura,
        pontos: [posicao]
      };
      redesenhar();
    }

    function aoMoverGesto(evento) {
      if (!ferramentaAtiva) return;
      if (evento.pointerId !== ponteiroAtivoId) return;

      const eventos = typeof evento.getCoalescedEvents === 'function'
        ? evento.getCoalescedEvents()
        : [evento];
      const lista = eventos && eventos.length ? eventos : [evento];

      if (instantaneoAntesDeApagar !== null) {
        lista.forEach(function (e) {
          const pos = lerPosicao(e);
          if (apagarPerto(pos[0], pos[1])) apagouNesteGesto = true;
        });
        redesenhar();
        return;
      }

      if (!tracoEmAndamento) return;

      if (preferencias.linhaReta) {
        tracoEmAndamento.pontos = [pontoInicial, lerPosicao(evento)];
      } else {
        lista.forEach(function (e) {
          const pos = lerPosicao(e);
          const ultimo = tracoEmAndamento.pontos[tracoEmAndamento.pontos.length - 1];
          const distancia = Math.hypot(pos[0] - ultimo[0], pos[1] - ultimo[1]);
          if (distancia >= DISTANCIA_MINIMA_PONTOS) tracoEmAndamento.pontos.push(pos);
        });
      }
      redesenhar();
    }

    function aoTerminarGesto(evento) {
      if (evento.pointerId !== ponteiroAtivoId) return;
      try { tela.releasePointerCapture(evento.pointerId); } catch (e) {}
      ponteiroAtivoId = null;

      if (instantaneoAntesDeApagar !== null) {
        if (apagouNesteGesto) {
          guardarParaDesfazer(instantaneoAntesDeApagar);
          salvar();
        }
        instantaneoAntesDeApagar = null;
        apagouNesteGesto = false;
        atualizarBotoesDeAcao();
        return;
      }

      if (!tracoEmAndamento) return;
      guardarParaDesfazer();
      tracos.push(tracoEmAndamento);
      tracoEmAndamento = null;
      pontoInicial = null;
      salvar();
      redesenhar();
      atualizarBotoesDeAcao();
    }

    function aoCancelarGesto(evento) {
      if (evento.pointerId !== ponteiroAtivoId) return;
      try { tela.releasePointerCapture(evento.pointerId); } catch (e) {}
      ponteiroAtivoId = null;

      // Toque cancelado (ex.: palma rejeitada pelo sistema ou gesto de rolagem):
      // descarta completamente o traço ou restaura o estado anterior à borracha.
      if (instantaneoAntesDeApagar !== null) {
        tracos = JSON.parse(instantaneoAntesDeApagar);
        instantaneoAntesDeApagar = null;
        apagouNesteGesto = false;
      }
      tracoEmAndamento = null;
      pontoInicial = null;
      redesenhar();
      atualizarBotoesDeAcao();
    }

    tela.addEventListener('pointerdown', aoComecarGesto);
    tela.addEventListener('pointermove', aoMoverGesto);
    tela.addEventListener('pointerup', aoTerminarGesto);
    tela.addEventListener('pointercancel', aoCancelarGesto);

    // ----- Barra de ferramentas -----
    const barra = document.createElement('div');
    barra.className = 'fq-barra';
    barra.setAttribute('role', 'toolbar');
    barra.setAttribute('aria-label', 'Ferramentas para marcar a questão');

    function criarBotao(icone, rotulo, aoClicar, classeExtra) {
      const botao = document.createElement('button');
      botao.type = 'button';
      botao.className = classeExtra ? 'fq-botao ' + classeExtra : 'fq-botao';
      definirConteudoDoBotao(botao, icone, rotulo);
      botao.addEventListener('click', aoClicar);
      return botao;
    }

    const grupoFerramentas = document.createElement('div');
    grupoFerramentas.className = 'fq-grupo';
    const botoesDeFerramenta = {};

    Object.keys(FERRAMENTAS).forEach(function (nome) {
      const configuracao = FERRAMENTAS[nome];
      const botao = criarBotao(configuracao.icone, configuracao.rotulo, function () {
        selecionarFerramenta(ferramentaAtiva === nome ? null : nome);
      });
      botao.setAttribute('aria-pressed', 'false');
      botoesDeFerramenta[nome] = botao;
      grupoFerramentas.appendChild(botao);
    });

    const grupoCores = document.createElement('div');
    grupoCores.className = 'fq-grupo';

    const botaoLinhaReta = criarBotao('linhaReta', 'Linha reta', function () {
      preferencias.linhaReta = !preferencias.linhaReta;
      atualizarInterface();
    });

    const botaoSoCaneta = criarBotao('stylus', 'Só caneta', function () {
      preferencias.modoApenasCaneta = !preferencias.modoApenasCaneta;
      atualizarInterface();
      rascunho.sincronizarModoCaneta();
    });
    botaoSoCaneta.title = 'Quando ativo, apenas a caneta stylus desenha e o dedo rola a página';

    const grupoAcoes = document.createElement('div');
    grupoAcoes.className = 'fq-grupo';
    const botaoDesfazer = criarBotao('desfazer', 'Desfazer', desfazer);

    const botaoLimpar = criarBotao('limpar', 'Limpar tudo', function () {
      if (!aguardandoConfirmacaoDeLimpar) {
        aguardandoConfirmacaoDeLimpar = true;
        atualizarBotoesDeAcao();
        temporizadorConfirmacao = setTimeout(cancelarConfirmacaoDeLimpar, 3000);
        return;
      }
      cancelarConfirmacaoDeLimpar();
      limpar();
    });

    function cancelarConfirmacaoDeLimpar() {
      clearTimeout(temporizadorConfirmacao);
      aguardandoConfirmacaoDeLimpar = false;
      atualizarBotoesDeAcao();
    }

    grupoAcoes.appendChild(botaoDesfazer);
    grupoAcoes.appendChild(botaoLimpar);

    // Zoom na questão
    const grupoZoom = document.createElement('div');
    grupoZoom.className = 'fq-grupo';
    const botaoZoomMenos = criarBotao('zoomMenos', '', function () { ajustarZoom(-1); }, 'fq-botao--icone');
    botaoZoomMenos.setAttribute('aria-label', 'Diminuir zoom da questão');
    botaoZoomMenos.title = 'Diminuir zoom';
    const botaoZoomPct = criarBotao(null, '100%', redefinirZoom, 'fq-botao--zoom-pct');
    botaoZoomPct.setAttribute('aria-label', 'Redefinir zoom para 100%');
    botaoZoomPct.title = 'Toque para voltar a 100%';
    const botaoZoomMais = criarBotao('zoomMais', '', function () { ajustarZoom(1); }, 'fq-botao--icone');
    botaoZoomMais.setAttribute('aria-label', 'Aumentar zoom da questão');
    botaoZoomMais.title = 'Aumentar zoom';
    grupoZoom.appendChild(botaoZoomMenos);
    grupoZoom.appendChild(botaoZoomPct);
    grupoZoom.appendChild(botaoZoomMais);

    // Folha de rascunho + Botão "?" de atalhos de teclado
    const grupoExtras = document.createElement('div');
    grupoExtras.className = 'fq-grupo';

    const botaoRascunho = criarBotao('rascunho', 'Rascunho', function () {
      rascunho.alternar();
    });
    botaoRascunho.title = 'Abrir folha em branco para cálculos';

    const botaoAjuda = criarBotao('ajuda', '?', function () {
      alternarModalAtalhos();
    }, 'fq-botao--icone');
    botaoAjuda.setAttribute('aria-label', 'Atalhos de teclado');
    botaoAjuda.title = 'Atalhos de teclado (?)';

    grupoExtras.appendChild(botaoRascunho);
    grupoExtras.appendChild(botaoAjuda);

    const dica = document.createElement('p');
    dica.className = 'fq-dica';
    dica.setAttribute('aria-live', 'polite');

    const sep1 = document.createElement('span');
    sep1.className = 'fq-separador';
    sep1.setAttribute('aria-hidden', 'true');
    const sep2 = document.createElement('span');
    sep2.className = 'fq-separador';
    sep2.setAttribute('aria-hidden', 'true');

    barra.appendChild(grupoFerramentas);
    barra.appendChild(grupoCores);
    barra.appendChild(botaoLinhaReta);
    barra.appendChild(botaoSoCaneta);
    barra.appendChild(grupoAcoes);
    barra.appendChild(sep1);
    barra.appendChild(grupoZoom);
    barra.appendChild(sep2);
    barra.appendChild(grupoExtras);
    barra.appendChild(dica);

    const referencia = elementoAntesDaBarra || containerOriginal;
    referencia.parentNode.insertBefore(barra, referencia);

    function selecionarFerramenta(nome) {
      ferramentaAtiva = nome;
      preferencias.ferramentaAtiva = nome;
      ponteiroAtivoId = null;
      tracoEmAndamento = null;
      pontoInicial = null;
      instantaneoAntesDeApagar = null;
      atualizarInterface();
    }

    function atualizarBotoesZoom() {
      const z = preferencias.zoom;
      botaoZoomPct.textContent = Math.round(z * 100) + '%';
      botaoZoomMenos.disabled = z <= NIVEIS_ZOOM[0];
      botaoZoomMais.disabled = z >= NIVEIS_ZOOM[NIVEIS_ZOOM.length - 1];
    }

    function atualizarBotoesDeAcao() {
      botaoDesfazer.disabled = historico.length === 0;
      botaoLimpar.disabled = tracos.length === 0;

      botaoLimpar.classList.toggle('fq-botao--perigo', aguardandoConfirmacaoDeLimpar);
      definirConteudoDoBotao(
        botaoLimpar,
        'limpar',
        aguardandoConfirmacaoDeLimpar ? 'Clique para confirmar' : 'Limpar tudo'
      );
    }

    function atualizarCores() {
      grupoCores.textContent = '';
      const configuracao = FERRAMENTAS[ferramentaAtiva];
      if (!configuracao || !configuracao.cores) return;

      const chavePreferencia = ferramentaAtiva === 'marcaTexto' ? 'corMarcaTexto' : 'corCaneta';

      configuracao.cores.forEach(function (cor) {
        const botao = document.createElement('button');
        botao.type = 'button';
        botao.className = 'fq-cor';
        botao.style.background = cor.valor;
        botao.title = cor.nome;
        botao.setAttribute('aria-label', 'Cor ' + cor.nome);
        botao.setAttribute('aria-pressed', String(preferencias[chavePreferencia] === cor.valor));
        botao.addEventListener('click', function () {
          preferencias[chavePreferencia] = cor.valor;
          atualizarCores();
        });
        grupoCores.appendChild(botao);
      });
    }

    function atualizarInterface() {
      Object.keys(botoesDeFerramenta).forEach(function (nome) {
        botoesDeFerramenta[nome].setAttribute('aria-pressed', String(ferramentaAtiva === nome));
      });

      const desenhando = ferramentaAtiva !== null;
      const usaCores = desenhando && ferramentaAtiva !== 'borracha';

      tela.classList.toggle('fq-tela--ativa', desenhando);
      tela.classList.toggle('fq-modo-caneta', preferencias.modoApenasCaneta);

      botaoLinhaReta.style.display = usaCores ? '' : 'none';
      botaoLinhaReta.setAttribute('aria-pressed', String(preferencias.linhaReta));
      grupoCores.style.display = usaCores ? '' : 'none';

      // Exibe o botão "Só caneta" quando alguma ferramenta está ativa ou quando já foi detectada caneta
      botaoSoCaneta.style.display = (desenhando || preferencias.modoApenasCaneta) ? '' : 'none';
      botaoSoCaneta.setAttribute('aria-pressed', String(preferencias.modoApenasCaneta));

      if (desenhando) {
        dica.textContent = FERRAMENTAS[ferramentaAtiva].dica +
          (preferencias.modoApenasCaneta ? ' (Modo Só caneta: dedo rola a página.)' : '');
      } else {
        dica.textContent = DICA_SEM_FERRAMENTA;
      }

      atualizarCores();
      atualizarBotoesDeAcao();
      atualizarBotoesZoom();
    }

    // ----- Acompanhar o tamanho da imagem (carregamento, rotação do tablet, zoom) -----
    let observador = null;
    if (typeof ResizeObserver !== 'undefined') {
      observador = new ResizeObserver(ajustarTelaAoTamanhoDaImagem);
      observador.observe(imagem);
    } else {
      window.addEventListener('resize', ajustarTelaAoTamanhoDaImagem);
    }
    imagem.addEventListener('load', ajustarTelaAoTamanhoDaImagem);

    controladorAtual = {
      alternarFerramenta: function (nome) {
        if (nome === null) {
          if (ferramentaAtiva !== null) {
            selecionarFerramenta(null);
            return true;
          }
          return false;
        }
        if (!FERRAMENTAS[nome]) return false;
        selecionarFerramenta(ferramentaAtiva === nome ? null : nome);
        return true;
      },
      desfazer: desfazer,
      ajustarZoom: ajustarZoom,
      alternarRascunho: function () { rascunho.alternar(); },
      fecharSobreposicoes: function () {
        if (fecharModalAtalhos()) return true;
        if (rascunho.fechar()) return true;
        return false;
      }
    };

    atualizarInterface();
    aplicarZoom();

    limpezasPendentes.push(function () {
      clearTimeout(temporizadorConfirmacao);
      if (observador) observador.disconnect();
      window.removeEventListener('resize', ajustarTelaAoTamanhoDaImagem);
      imagem.removeEventListener('load', ajustarTelaAoTamanhoDaImagem);
      rascunho.destruir();
      tela.remove();
      barra.remove();
      // Devolve a imagem diretamente para o container original antes de remover o palco de zoom
      if (zoomPalco.parentNode) {
        zoomPalco.parentNode.insertBefore(imagem, zoomPalco);
        zoomPalco.remove();
      }
      controladorAtual = null;
    });
  }

  // ==========================================================================
  // Interface pública
  // ==========================================================================

  function desmontar() {
    limpezasPendentes.forEach(function (limpeza) { limpeza(); });
    limpezasPendentes = [];
    controladorAtual = null;
  }

  function montar(opcoes) {
    desmontar();

    if (!opcoes || !opcoes.idQuestao) {
      console.warn('FerramentasQuestao: informe o "idQuestao" para salvar as marcações.');
      return;
    }

    injetarEstilos();

    if (opcoes.elementosAlternativas) {
      montarEliminacaoDeAlternativas(opcoes.idQuestao, opcoes.elementosAlternativas);
    }
    if (opcoes.elementoImagem) {
      montarDesenhoSobreImagem(
        opcoes.idImagem || opcoes.idQuestao,
        opcoes.idQuestao,
        opcoes.elementoImagem,
        opcoes.elementoAntesDaBarra
      );
    }
  }

  window.FerramentasQuestao = {
    montar: montar,
    desmontar: desmontar,
    alternarFerramenta: function (nome) {
      return controladorAtual ? controladorAtual.alternarFerramenta(nome) : false;
    },
    desfazer: function () {
      if (controladorAtual) controladorAtual.desfazer();
    },
    ajustarZoom: function (delta) {
      if (controladorAtual) controladorAtual.ajustarZoom(delta);
    },
    alternarRascunho: function () {
      if (controladorAtual) controladorAtual.alternarRascunho();
    },
    alternarAjudaAtalhos: alternarModalAtalhos,
    fecharSobreposicoes: function () {
      if (fecharModalAtalhos()) return true;
      return controladorAtual ? controladorAtual.fecharSobreposicoes() : false;
    }
  };
})();
