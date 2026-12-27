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
 *      - Em computador e tablet deitado (>= 960px e altura >= 600px): barra vertical
 *        estreita fixa ao lado da questão (nunca tampa o texto).
 *      - Em tablet em pé / janelas médias sem espaço lateral: botão pequeno flutuante
 *        no canto inferior direito que abre as ferramentas só quando o usuário quiser.
 *      - Em celular (em pé ou deitado): barra inteira removida; imagem ajustada à
 *        largura da tela sem rolagem lateral (toque para ampliar continua funcionando).
 *
 *   3. ZOOM NA QUESTÃO (tablet e computador): 100%–200% com marcações alinhadas.
 *
 *   4. FOLHA DE RASCUNHO PARA CÁLCULOS: folha em branco ou quadriculada por questão.
 *
 *   5. POP-UP DE ATALHOS DE TECLADO (?): acessível pelo botão "?" ou pela tecla "?".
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
  const NIVEIS_ZOOM = [0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2];

  // Celular em pé (< 700px) ou deitado (altura < 600px com toque)
  const QUERY_CELULAR = '(max-width: 699px), (max-height: 599px) and (any-pointer: coarse)';
  // Telas com espaço para barra lateral vertical sem cobrir a questão
  const QUERY_BARRA_LATERAL = '(min-width: 960px) and (min-height: 600px)';

  const FERRAMENTAS = {
    marcaTexto: {
      rotulo: 'Marca-texto',
      atalho: 'H',
      icone: 'marcaTexto',
      espessura: 0.024,
      espessuraMinimaPx: 12,
      cores: [
        { nome: 'Amarelo', valor: '#fff176' },
        { nome: 'Verde', valor: '#aed581' },
        { nome: 'Rosa', valor: '#f48fb1' }
      ]
    },
    caneta: {
      rotulo: 'Caneta',
      atalho: 'P',
      icone: 'caneta',
      espessura: 0.004,
      espessuraMinimaPx: 2,
      cores: [
        { nome: 'Vermelho', valor: '#e53935' },
        { nome: 'Azul', valor: '#1e88e5' },
        { nome: 'Preto', valor: '#212121' }
      ]
    },
    borracha: {
      rotulo: 'Borracha',
      atalho: 'G',
      icone: 'borracha'
    }
  };

  const CORES_RASCUNHO = [
    { nome: 'Preto', valor: '#1e293b' },
    { nome: 'Azul', valor: '#1e88e5' },
    { nome: 'Vermelho', valor: '#e53935' }
  ];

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

  let limpezasPendentes = [];
  let controladorAtual = null;

  function ehCelular() {
    return Boolean(window.matchMedia && window.matchMedia(QUERY_CELULAR).matches);
  }

  function temEspacoLateral() {
    return Boolean(window.matchMedia && window.matchMedia(QUERY_BARRA_LATERAL).matches);
  }

  // ==========================================================================
  // Utilitários de armazenamento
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
      // Sem espaço ou bloqueado: recurso segue funcionando
    }
  }

  // ==========================================================================
  // Ícones (SVG embutido, estilo Lucide)
  // ==========================================================================

  const CAMINHOS_ICONES = {
    marcaTexto: '<path d="m9 11-6 6v3h9l3-3"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/>',
    caneta: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
    borracha: '<path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/><path d="m5 11 9 9"/>',
    linhaReta: '<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/>',
    desfazer: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/>',
    limpar: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><path d="M10 11v6"/><path d="M14 11v6"/>',
    confirmar: '<path d="M20 6 9 17l-5-5"/>',
    eliminar: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    restaurar: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/>',
    zoomMenos: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M8 11h6"/>',
    zoomMais: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6"/><path d="M8 11h6"/>',
    rascunho: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/>',
    ajuda: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    stylus: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    grade: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M9 3v18"/><path d="M15 3v18"/>',
    ferramentas: '<path d="m12 19 7-7 3 3-7 7-3-3z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="m2 2 7.586 7.586"/><circle cx="11" cy="11" r="2"/>',
    fechar: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'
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
    if (texto) {
      const span = document.createElement('span');
      span.className = 'fq-rotulo';
      span.textContent = texto;
      botao.appendChild(span);
    }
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

      /* ---------- Espaço de trabalho: barra vertical estreita ao lado da questão ---------- */
      .fq-espaco-trabalho {
        display: block;
      }

      .fq-espaco-trabalho > .figura-questao {
        min-width: 0;
      }

      /* ---------- Barra de ferramentas (modo padrão: oculta até abrir no botão de canto em telas médias) ---------- */
      .fq-barra {
        display: none;
        flex-direction: column;
        align-items: stretch;
        gap: 6px;
        font: 500 13px/1.2 system-ui, sans-serif;
        color: var(--text-0, var(--cor-texto, inherit));
        background: var(--bg-1, var(--cor-superficie, #ffffff));
        border: 1px solid var(--border, var(--cor-borda, rgba(127, 127, 127, .32)));
        border-radius: 12px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, .14);
        padding: 8px;
      }

      /* Em telas médias (tablet em pé / janela 700–959px): abre como painel flutuante no canto inferior direito */
      .fq-barra.fq-barra--flutuante-aberta {
        display: flex;
        position: fixed;
        right: 16px;
        bottom: 76px;
        z-index: 950;
        width: min(240px, calc(100vw - 32px));
        max-height: calc(100vh - 140px);
        overflow-y: auto;
      }

      .fq-barra-topo-flutuante {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 2px 4px 6px;
        border-bottom: 1px solid var(--border, rgba(127, 127, 127, .24));
        font-size: 12px;
        font-weight: 700;
        opacity: .85;
      }

      .fq-grupo {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
      }

      .fq-grupo--cores {
        justify-content: center;
        padding: 2px 0;
      }

      .fq-separador {
        height: 1px;
        width: 100%;
        background: var(--border, rgba(127, 127, 127, .25));
        margin: 2px 0;
      }

      .fq-botao {
        display: inline-flex;
        align-items: center;
        justify-content: flex-start;
        gap: 8px;
        min-height: 36px;
        padding: 6px 10px;
        border-radius: 8px;
        border: 1px solid rgba(127, 127, 127, .38);
        background: rgba(127, 127, 127, .08);
        color: inherit;
        font: inherit;
        cursor: pointer;
        flex: 1 1 auto;
      }
      .fq-botao:hover:not(:disabled) { background: rgba(127, 127, 127, .18); }
      .fq-botao:focus-visible { outline: 2px solid #3b82f6; outline-offset: 2px; }
      .fq-botao:disabled { opacity: .4; cursor: not-allowed; }
      .fq-botao[aria-pressed="true"] {
        background: var(--fq-destaque, var(--accent, #14305f));
        border-color: var(--fq-destaque, var(--accent, #14305f));
        color: #fff;
      }
      .fq-botao--perigo { background: #b3261e; border-color: #b3261e; color: #fff; }
      .fq-botao--perigo:hover:not(:disabled) { background: #8f1d17; }
      .fq-botao--compacto { justify-content: center; padding: 6px 8px; flex: 0 0 auto; }
      .fq-botao--zoom-pct {
        justify-content: center;
        font-size: 11.5px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        padding: 4px 6px;
        min-height: 30px;
      }

      .fq-cor {
        position: relative;
        width: 24px;
        height: 24px;
        padding: 0;
        border-radius: 50%;
        border: 2px solid rgba(127, 127, 127, .55);
        cursor: pointer;
        flex: 0 0 auto;
      }
      .fq-cor[aria-pressed="true"] { outline: 2px solid var(--fq-destaque, var(--accent, #14305f)); outline-offset: 2px; }
      .fq-cor:focus-visible { outline: 2px solid #3b82f6; outline-offset: 2px; }

      .fq-icone { width: 18px; height: 18px; flex: none; }
      .fq-botao-eliminar .fq-icone { width: 18px; height: 18px; }

      /* ---------- Botão pequeno no canto (tablet em pé / janelas médias sem espaço lateral) ---------- */
      .fq-fab-toggle {
        position: fixed;
        right: 16px;
        bottom: 20px;
        z-index: 951;
        width: 48px;
        height: 48px;
        padding: 0;
        border-radius: 999px;
        border: 1px solid var(--border, rgba(127, 127, 127, .35));
        background: var(--bg-1, var(--cor-superficie, #ffffff));
        color: var(--text-0, var(--cor-texto, #141e30));
        box-shadow: 0 6px 20px rgba(0, 0, 0, .20);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
      .fq-fab-toggle:focus-visible { outline: 2px solid #3b82f6; outline-offset: 2px; }
      .fq-fab-toggle.fq-fab--ativo {
        background: var(--fq-destaque, var(--accent, #14305f));
        border-color: var(--fq-destaque, var(--accent, #14305f));
        color: #fff;
      }
      .fq-fab-ponto {
        position: absolute;
        top: 6px;
        right: 6px;
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: #f59e0b;
        border: 2px solid var(--bg-1, #ffffff);
        display: none;
      }
      .fq-fab-toggle.fq-fab--ferramenta .fq-fab-ponto { display: block; }

      /* ---------- Computador & Tablet deitado (>= 960px e altura >= 600px): barra vertical estreita ao lado da questão ---------- */
      @media (min-width: 960px) and (min-height: 600px) {
        .fq-espaco-trabalho {
          display: grid;
          grid-template-columns: 52px minmax(0, 1fr);
          gap: 10px;
          align-items: start;
        }

        .fq-fab-toggle {
          display: none !important;
        }

        .fq-barra-topo-flutuante {
          display: none !important;
        }

        .fq-barra,
        .fq-barra.fq-barra--flutuante-aberta {
          display: flex !important;
          position: sticky !important;
          top: 76px !important;
          right: auto !important;
          bottom: auto !important;
          z-index: 25 !important;
          width: 52px !important;
          max-height: calc(100vh - 96px) !important;
          overflow-y: auto;
          scrollbar-width: none;
          padding: 6px 4px !important;
          align-items: center !important;
          gap: 5px !important;
          box-shadow: 0 2px 10px rgba(0, 0, 0, .06) !important;
        }
        .fq-barra::-webkit-scrollbar { display: none; }

        .fq-barra .fq-grupo {
          flex-direction: column;
          align-items: center;
          width: 100%;
          gap: 5px;
        }

        .fq-barra .fq-rotulo {
          display: none !important;
        }

        .fq-barra .fq-botao {
          width: 40px;
          height: 40px;
          min-height: 40px;
          padding: 0;
          justify-content: center;
          flex: 0 0 auto;
        }

        .fq-barra .fq-botao--zoom-pct {
          width: 42px;
          height: 28px;
          min-height: 28px;
          font-size: 11px;
        }

        .fq-barra .fq-cor {
          width: 24px;
          height: 24px;
        }
      }

      /* ---------- Celular (em pé OU deitado): remove a barra inteira e garante imagem 100% sem rolagem lateral ---------- */
      @media (max-width: 699px), (max-height: 599px) and (any-pointer: coarse) {
        .fq-espaco-trabalho {
          display: block !important;
        }
        .fq-barra,
        .fq-fab-toggle {
          display: none !important;
        }
        .fq-zoom-palco {
          overflow: visible !important;
        }
        .fq-zoom-conteudo,
        .fq-zoom-conteudo.fq-zoom-conteudo--dimensionado {
          width: 100% !important;
          margin: 0 auto !important;
        }
        .fq-zoom-conteudo > img {
          width: 100% !important;
          max-width: 100% !important;
          height: auto !important;
        }
      }

      /* ---------- Zoom na questão (sempre centralizado e encaixado dentro da moldura) ---------- */
      .fq-zoom-palco {
        position: relative;
        width: 100%;
        overflow: hidden;
      }
      .fq-zoom-conteudo {
        position: relative;
        display: block;
        margin: 0 auto;
        max-width: 100%;
      }
      .fq-zoom-conteudo--dimensionado > img {
        width: 100% !important;
        max-width: 100% !important;
        height: auto !important;
      }

      /* ---------- Camada de desenho sobre a imagem ---------- */
      .fq-tela {
        position: absolute;
        pointer-events: none;
        mix-blend-mode: multiply;
      }
      .fq-tela--ativa {
        pointer-events: auto;
        cursor: crosshair;
        touch-action: none;
      }
      .fq-tela--ativa.fq-modo-caneta {
        touch-action: pan-x pan-y;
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

      .fq-rascunho-barra {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        padding: 10px 14px;
        border-bottom: 1px solid var(--border, rgba(127, 127, 127, .22));
      }
      .fq-rascunho-barra .fq-botao {
        flex: 0 0 auto;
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
    `;
    document.head.appendChild(estilos);
  }

  // ==========================================================================
  // Pop-up de Atalhos de Teclado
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
          <button type="button" class="fq-botao fq-botao--compacto" data-fq-fechar-atalhos>Fechar (Esc)</button>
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
            <li><span>Abrir / fechar Folha de rascunho</span><span class="fq-kbd"><kbd>R</kbd></span></li>
            <li><span>Zoom da questão (aumentar / diminuir / 100%)</span><span class="fq-kbd"><kbd>+</kbd> <kbd>-</kbd> <kbd>0</kbd></span></li>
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
  // Utilitários de geometria da borracha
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
  // Folha de Rascunho para Cálculos
  // ==========================================================================

  function criarModalRascunho(idQuestao, aoDetectarCaneta) {
    const chave = montarChave('rascunho', idQuestao);
    let tracos = lerArmazenamento(chave, []);
    const historico = [];
    let ferramentaRascunho = 'caneta';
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
    btnFechar.className = 'fq-botao fq-botao--compacto';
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
  // Parte 2 — Barra lateral vertical (PC & tablet deitado) / Botão de canto (tablet em pé)
  //           Em celular (em pé ou deitado): oculta toda a barra e mantém imagem 100% limpa.
  // ==========================================================================

  function montarDesenhoSobreImagem(idQuestao, idBaseRascunho, imagem) {
    const chave = montarChave('desenho', idQuestao);
    const figura = imagem.parentElement;       // <figure class="figura-questao">
    const secaoPai = figura.parentElement;     // <section id="bloco-recorte-completo">

    // Envolve a <figure> em .fq-espaco-trabalho para posicionar a barra vertical ao lado sem cobrir o texto
    const espacoTrabalho = document.createElement('div');
    espacoTrabalho.className = 'fq-espaco-trabalho';
    secaoPai.insertBefore(espacoTrabalho, figura);
    espacoTrabalho.appendChild(figura);

    // Envolve a <img> dentro da <figure> para o zoom acompanhar o canvas
    const zoomPalco = document.createElement('div');
    zoomPalco.className = 'fq-zoom-palco';
    const zoomConteudo = document.createElement('div');
    zoomConteudo.className = 'fq-zoom-conteudo';

    figura.insertBefore(zoomPalco, imagem);
    zoomConteudo.appendChild(imagem);
    zoomPalco.appendChild(zoomConteudo);

    // ----- Estado do desenho -----
    let tracos = lerArmazenamento(chave, []);
    const historico = [];
    let ferramentaAtiva = preferencias.ferramentaAtiva;
    let painelFlutuanteAberto = false;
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

    // ----- Folha de rascunho -----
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

    function calcularLimiteZoom() {
      const larguraDisponivel = zoomPalco.clientWidth;
      const larguraNatural = imagem.naturalWidth;
      if (!larguraDisponivel || !larguraNatural) {
        return {
          pronto: false,
          larguraDisponivel: larguraDisponivel || 0,
          larguraBase: 0,
          zoomMaximo: NIVEIS_ZOOM[NIVEIS_ZOOM.length - 1]
        };
      }
      const larguraBase = Math.min(larguraNatural, larguraDisponivel);
      const razaoMax = larguraBase > 0 ? larguraDisponivel / larguraBase : 1;
      const zoomMaximo = Math.max(1, Math.min(NIVEIS_ZOOM[NIVEIS_ZOOM.length - 1], razaoMax));
      return { pronto: true, larguraDisponivel: larguraDisponivel, larguraBase: larguraBase, zoomMaximo: zoomMaximo };
    }

    function aplicarZoom() {
      const emCelular = ehCelular();
      const info = calcularLimiteZoom();

      if (emCelular || !info.pronto) {
        zoomConteudo.classList.remove('fq-zoom-conteudo--dimensionado');
        zoomConteudo.style.width = '';
        atualizarBotoesZoom(info);
        requestAnimationFrame(ajustarTelaAoTamanhoDaImagem);
        return;
      }

      const zEfetivo = Math.max(NIVEIS_ZOOM[0], Math.min(preferencias.zoom, info.zoomMaximo));
      const larguraFinal = Math.min(
        info.larguraDisponivel,
        Math.max(160, Math.round(info.larguraBase * zEfetivo))
      );

      zoomConteudo.classList.add('fq-zoom-conteudo--dimensionado');
      zoomConteudo.style.width = larguraFinal + 'px';
      atualizarBotoesZoom(info, zEfetivo);
      requestAnimationFrame(ajustarTelaAoTamanhoDaImagem);
    }

    function ajustarZoom(delta) {
      if (ehCelular()) return;
      const info = calcularLimiteZoom();
      const zAtual = info.pronto
        ? Math.min(preferencias.zoom, info.zoomMaximo)
        : preferencias.zoom;

      if (delta > 0) {
        const proximo = NIVEIS_ZOOM.find(function (n) { return n > zAtual + 0.001; });
        if (proximo !== undefined && proximo <= info.zoomMaximo + 0.001) {
          preferencias.zoom = proximo;
        } else if (info.pronto && info.zoomMaximo > zAtual + 0.01) {
          preferencias.zoom = Math.round(info.zoomMaximo * 100) / 100;
        }
      } else if (delta < 0) {
        let anterior = NIVEIS_ZOOM[0];
        for (let i = 0; i < NIVEIS_ZOOM.length; i++) {
          if (NIVEIS_ZOOM[i] < zAtual - 0.001) anterior = NIVEIS_ZOOM[i];
        }
        preferencias.zoom = anterior;
      }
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

    function guardarParaDesfazer(instantaneo) {
      historico.push(instantaneo !== undefined ? instantaneo : JSON.stringify(tracos));
      if (historico.length > LIMITE_HISTORICO) historico.shift();
    }

    function desfazer() {
      if (ehCelular()) return;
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

    // ----- Eventos de ponteiro (rejeição de palma, ponteiro único e pointercancel seguro) -----
    function lerPosicao(evento) {
      const caixa = tela.getBoundingClientRect();
      const x = (evento.clientX - caixa.left) / caixa.width;
      const y = (evento.clientY - caixa.top) / caixa.height;
      return [Math.min(1, Math.max(0, x)), Math.min(1, Math.max(0, y))];
    }

    function aoComecarGesto(evento) {
      if (ehCelular() || !ferramentaAtiva) return;

      if (evento.pointerType === 'pen' && !preferencias.modoApenasCaneta) {
        preferencias.modoApenasCaneta = true;
        atualizarInterface();
        rascunho.sincronizarModoCaneta();
      }

      if (evento.pointerType === 'touch' && preferencias.modoApenasCaneta) {
        return;
      }

      if (evento.pointerType === 'mouse' && evento.button !== 0) {
        return;
      }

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
      if (!ferramentaAtiva || evento.pointerId !== ponteiroAtivoId) return;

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

    // ----- Barra de ferramentas (vertical estreita ao lado ou flutuante no canto) -----
    const barra = document.createElement('div');
    barra.className = 'fq-barra';
    barra.setAttribute('role', 'toolbar');
    barra.setAttribute('aria-label', 'Ferramentas para marcar a questão');

    const topoFlutuante = document.createElement('div');
    topoFlutuante.className = 'fq-barra-topo-flutuante';
    const tituloFlutuante = document.createElement('span');
    tituloFlutuante.textContent = 'Ferramentas';
    const btnFecharFlutuante = document.createElement('button');
    btnFecharFlutuante.type = 'button';
    btnFecharFlutuante.className = 'fq-botao fq-botao--compacto';
    btnFecharFlutuante.setAttribute('aria-label', 'Fechar ferramentas');
    btnFecharFlutuante.title = 'Fechar';
    btnFecharFlutuante.appendChild(criarIcone('fechar'));
    btnFecharFlutuante.addEventListener('click', function () {
      fecharPainelFlutuante();
    });
    topoFlutuante.appendChild(tituloFlutuante);
    topoFlutuante.appendChild(btnFecharFlutuante);

    function criarBotao(icone, rotulo, titulo, aoClicar, classeExtra) {
      const botao = document.createElement('button');
      botao.type = 'button';
      botao.className = classeExtra ? 'fq-botao ' + classeExtra : 'fq-botao';
      definirConteudoDoBotao(botao, icone, rotulo);
      botao.title = titulo || rotulo || '';
      botao.setAttribute('aria-label', titulo || rotulo || '');
      botao.addEventListener('click', aoClicar);
      return botao;
    }

    const grupoFerramentas = document.createElement('div');
    grupoFerramentas.className = 'fq-grupo';
    const botoesDeFerramenta = {};

    Object.keys(FERRAMENTAS).forEach(function (nome) {
      const cfg = FERRAMENTAS[nome];
      const botao = criarBotao(
        cfg.icone,
        cfg.rotulo,
        cfg.rotulo + ' (' + cfg.atalho + ')',
        function () {
          selecionarFerramenta(ferramentaAtiva === nome ? null : nome);
        }
      );
      botao.setAttribute('aria-pressed', 'false');
      botoesDeFerramenta[nome] = botao;
      grupoFerramentas.appendChild(botao);
    });

    const grupoCores = document.createElement('div');
    grupoCores.className = 'fq-grupo fq-grupo--cores';

    const botaoLinhaReta = criarBotao('linhaReta', 'Linha reta', 'Linha reta', function () {
      preferencias.linhaReta = !preferencias.linhaReta;
      atualizarInterface();
    });

    const botaoSoCaneta = criarBotao(
      'stylus',
      'Só caneta',
      'Modo Só caneta: apenas a caneta desenha e o dedo rola a página',
      function () {
        preferencias.modoApenasCaneta = !preferencias.modoApenasCaneta;
        atualizarInterface();
        rascunho.sincronizarModoCaneta();
      }
    );

    const grupoAcoes = document.createElement('div');
    grupoAcoes.className = 'fq-grupo';
    const botaoDesfazer = criarBotao('desfazer', 'Desfazer', 'Desfazer (Ctrl+Z)', desfazer);

    const botaoLimpar = criarBotao('limpar', 'Limpar tudo', 'Limpar marcações', function () {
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

    // Zoom
    const grupoZoom = document.createElement('div');
    grupoZoom.className = 'fq-grupo';
    const botaoZoomMais = criarBotao('zoomMais', 'Ampliar', 'Aumentar zoom (+)', function () { ajustarZoom(1); });
    const botaoZoomPct = criarBotao(null, '100%', 'Redefinir zoom para 100% (0)', redefinirZoom, 'fq-botao--zoom-pct');
    const botaoZoomMenos = criarBotao('zoomMenos', 'Reduzir', 'Diminuir zoom (-)', function () { ajustarZoom(-1); });
    grupoZoom.appendChild(botaoZoomMais);
    grupoZoom.appendChild(botaoZoomPct);
    grupoZoom.appendChild(botaoZoomMenos);

    // Rascunho + Atalhos "?"
    const grupoExtras = document.createElement('div');
    grupoExtras.className = 'fq-grupo';
    const botaoRascunho = criarBotao('rascunho', 'Rascunho', 'Folha de rascunho para cálculos (R)', function () {
      fecharPainelFlutuante();
      rascunho.alternar();
    });
    const botaoAjuda = criarBotao('ajuda', 'Atalhos (?)', 'Atalhos de teclado (?)', function () {
      fecharPainelFlutuante();
      alternarModalAtalhos();
    });
    grupoExtras.appendChild(botaoRascunho);
    grupoExtras.appendChild(botaoAjuda);

    function criarSeparador() {
      const s = document.createElement('span');
      s.className = 'fq-separador';
      s.setAttribute('aria-hidden', 'true');
      return s;
    }

    barra.appendChild(topoFlutuante);
    barra.appendChild(grupoFerramentas);
    barra.appendChild(grupoCores);
    barra.appendChild(botaoLinhaReta);
    barra.appendChild(botaoSoCaneta);
    barra.appendChild(criarSeparador());
    barra.appendChild(grupoAcoes);
    barra.appendChild(criarSeparador());
    barra.appendChild(grupoZoom);
    barra.appendChild(criarSeparador());
    barra.appendChild(grupoExtras);

    // Coloca a barra como 1ª coluna de .fq-espaco-trabalho (ao lado da <figure>)
    espacoTrabalho.insertBefore(barra, figura);

    // Botão pequeno no canto inferior direito (usado em tablet em pé / sem espaço lateral)
    const fabToggle = document.createElement('button');
    fabToggle.type = 'button';
    fabToggle.className = 'fq-fab-toggle';
    fabToggle.setAttribute('aria-label', 'Abrir ferramentas de marcação');
    fabToggle.setAttribute('aria-expanded', 'false');
    fabToggle.title = 'Ferramentas de marcação';
    fabToggle.appendChild(criarIcone('ferramentas'));
    const fabPonto = document.createElement('span');
    fabPonto.className = 'fq-fab-ponto';
    fabPonto.setAttribute('aria-hidden', 'true');
    fabToggle.appendChild(fabPonto);

    fabToggle.addEventListener('click', function () {
      painelFlutuanteAberto = !painelFlutuanteAberto;
      atualizarEstadoFlutuante();
    });
    document.body.appendChild(fabToggle);

    function fecharPainelFlutuante() {
      if (!painelFlutuanteAberto) return false;
      painelFlutuanteAberto = false;
      atualizarEstadoFlutuante();
      return true;
    }

    function atualizarEstadoFlutuante() {
      const mostrar = painelFlutuanteAberto && !ehCelular() && !temEspacoLateral();
      barra.classList.toggle('fq-barra--flutuante-aberta', mostrar);
      fabToggle.setAttribute('aria-expanded', String(mostrar));
      fabToggle.classList.toggle('fq-fab--ativo', mostrar);
      fabToggle.classList.toggle('fq-fab--ferramenta', ferramentaAtiva !== null);
    }

    function aoClicarForaFlutuante(ev) {
      if (!painelFlutuanteAberto) return;
      if (!barra.contains(ev.target) && !fabToggle.contains(ev.target)) {
        fecharPainelFlutuante();
      }
    }
    document.addEventListener('pointerdown', aoClicarForaFlutuante);

    function selecionarFerramenta(nome) {
      if (ehCelular()) return;
      ferramentaAtiva = nome;
      preferencias.ferramentaAtiva = nome;
      ponteiroAtivoId = null;
      tracoEmAndamento = null;
      pontoInicial = null;
      instantaneoAntesDeApagar = null;
      atualizarInterface();
    }

    function atualizarBotoesZoom(infoZoom, zEfetivo) {
      const emCelular = ehCelular();
      const info = infoZoom || calcularLimiteZoom();
      const z = emCelular
        ? 1
        : (zEfetivo !== undefined ? zEfetivo : (info.pronto ? Math.min(preferencias.zoom, info.zoomMaximo) : preferencias.zoom));
      // Mantém o percentual visível inclusive na barra vertical estreita
      botaoZoomPct.textContent = Math.round(z * 100) + '%';
      botaoZoomMenos.disabled = z <= NIVEIS_ZOOM[0] + 0.001;
      botaoZoomMais.disabled = info.pronto
        ? z >= info.zoomMaximo - 0.005
        : z >= NIVEIS_ZOOM[NIVEIS_ZOOM.length - 1] - 0.001;
    }

    function atualizarBotoesDeAcao() {
      botaoDesfazer.disabled = historico.length === 0;
      botaoLimpar.disabled = tracos.length === 0;

      botaoLimpar.classList.toggle('fq-botao--perigo', aguardandoConfirmacaoDeLimpar);
      definirConteudoDoBotao(
        botaoLimpar,
        aguardandoConfirmacaoDeLimpar ? 'confirmar' : 'limpar',
        aguardandoConfirmacaoDeLimpar ? 'Confirmar limpar' : 'Limpar tudo'
      );
      botaoLimpar.title = aguardandoConfirmacaoDeLimpar ? 'Clique novamente para limpar tudo' : 'Limpar marcações';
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
        botao.title = 'Cor ' + cor.nome;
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
      const emCelular = ehCelular();
      Object.keys(botoesDeFerramenta).forEach(function (nome) {
        botoesDeFerramenta[nome].setAttribute('aria-pressed', String(!emCelular && ferramentaAtiva === nome));
      });

      const desenhando = !emCelular && ferramentaAtiva !== null;
      const usaCores = desenhando && ferramentaAtiva !== 'borracha';

      tela.classList.toggle('fq-tela--ativa', desenhando);
      tela.classList.toggle('fq-modo-caneta', preferencias.modoApenasCaneta);

      botaoLinhaReta.style.display = usaCores ? '' : 'none';
      botaoLinhaReta.setAttribute('aria-pressed', String(preferencias.linhaReta));
      grupoCores.style.display = usaCores ? '' : 'none';

      botaoSoCaneta.style.display = (desenhando || preferencias.modoApenasCaneta) ? '' : 'none';
      botaoSoCaneta.setAttribute('aria-pressed', String(preferencias.modoApenasCaneta));

      atualizarCores();
      atualizarBotoesDeAcao();
      atualizarBotoesZoom();
      atualizarEstadoFlutuante();
    }

    function aoMudarViewport() {
      if (ehCelular() || temEspacoLateral()) {
        painelFlutuanteAberto = false;
      }
      atualizarInterface();
      aplicarZoom();
    }

    window.addEventListener('resize', aoMudarViewport);

    let observador = null;
    let observadorPalco = null;
    if (typeof ResizeObserver !== 'undefined') {
      observador = new ResizeObserver(ajustarTelaAoTamanhoDaImagem);
      observador.observe(imagem);
      observadorPalco = new ResizeObserver(aplicarZoom);
      observadorPalco.observe(zoomPalco);
    }
    function aoCarregarImagem() {
      aplicarZoom();
      ajustarTelaAoTamanhoDaImagem();
    }
    imagem.addEventListener('load', aoCarregarImagem);

    controladorAtual = {
      alternarFerramenta: function (nome) {
        if (ehCelular()) return false;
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
      redefinirZoom: redefinirZoom,
      alternarRascunho: function () {
        if (ehCelular()) return;
        fecharPainelFlutuante();
        rascunho.alternar();
      },
      fecharSobreposicoes: function () {
        if (fecharModalAtalhos()) return true;
        if (rascunho.fechar()) return true;
        if (fecharPainelFlutuante()) return true;
        return false;
      }
    };

    atualizarInterface();
    aplicarZoom();

    limpezasPendentes.push(function () {
      clearTimeout(temporizadorConfirmacao);
      window.removeEventListener('resize', aoMudarViewport);
      document.removeEventListener('pointerdown', aoClicarForaFlutuante);
      if (observador) observador.disconnect();
      if (observadorPalco) observadorPalco.disconnect();
      imagem.removeEventListener('load', aoCarregarImagem);
      rascunho.destruir();
      fabToggle.remove();
      tela.remove();
      barra.remove();
      if (zoomPalco.parentNode) {
        zoomPalco.parentNode.insertBefore(imagem, zoomPalco);
        zoomPalco.remove();
      }
      if (espacoTrabalho.parentNode) {
        espacoTrabalho.parentNode.insertBefore(figura, espacoTrabalho);
        espacoTrabalho.remove();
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
        opcoes.elementoImagem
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
    redefinirZoom: function () {
      if (controladorAtual) controladorAtual.redefinirZoom();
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
