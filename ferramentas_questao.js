/*
 * ferramentas_questao.js
 * ----------------------------------------------------------------------------
 * Duas ferramentas de estudo para o banco de questões:
 *
 *   1. ELIMINAR ALTERNATIVAS: botão com ícone de X em cada alternativa que a deixa riscada
 *      (e ícone de seta para restaurar). Não seleciona a alternativa por engano.
 *
 *   2. MARCAR A IMAGEM DA QUESTÃO: marca-texto, caneta, borracha, linha reta
 *      (ótima para sublinhar), desfazer e limpar.
 *
 * Tudo fica salvo no navegador (localStorage), por questão.
 * Não depende de nenhuma biblioteca nem de servidor.
 *
 * COMO USAR (depois de renderizar cada questão na tela):
 *
 *   FerramentasQuestao.montar({
 *     idQuestao: 'ufsm-2025-p1-q12',                        // identificador único
 *     elementoImagem: document.querySelector('.questao img'),
 *     elementosAlternativas: document.querySelectorAll('.alternativa')
 *   });
 *
 * Opcional: idImagem, para separar os desenhos quando a mesma questão pode
 * exibir imagens diferentes (padrão: o próprio idQuestao).
 *
 * Ao trocar de questão, basta chamar montar() de novo (ele limpa o anterior).
 * Para remover tudo: FerramentasQuestao.desmontar().
 * ----------------------------------------------------------------------------
 */
(function () {
  'use strict';

  // ==========================================================================
  // Configurações
  // ==========================================================================

  const PREFIXO_ARMAZENAMENTO = 'bq:';
  const LIMITE_HISTORICO = 50;      // quantos "desfazer" são lembrados
  const RAIO_BORRACHA_PX = 14;      // alcance da borracha, em pixels
  const DISTANCIA_MINIMA_PONTOS = 0.0015; // economiza espaço ao salvar o traço

  // Espessura é uma fração da largura da imagem, para o traço
  // continuar proporcional se a tela mudar de tamanho (celular, zoom...).
  const FERRAMENTAS = {
    marcaTexto: {
      rotulo: 'Marca-texto',
      icone: 'marcaTexto',
      espessura: 0.024,
      espessuraMinimaPx: 12,
      dica: 'Arraste sobre o texto para destacar. Use "Linha reta" para sublinhar.',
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
      dica: 'Arraste para escrever ou circular algo na questão.',
      cores: [
        { nome: 'Vermelho', valor: '#e53935' },
        { nome: 'Azul', valor: '#1e88e5' },
        { nome: 'Preto', valor: '#212121' }
      ]
    },
    borracha: {
      rotulo: 'Borracha',
      icone: 'borracha',
      dica: 'Toque ou arraste sobre um traço para apagá-lo.'
    }
  };

  const DICA_SEM_FERRAMENTA = 'Escolha uma ferramenta para marcar a imagem da questão.';

  // Preferências lembradas enquanto o aluno navega entre questões
  const preferencias = {
    corMarcaTexto: FERRAMENTAS.marcaTexto.cores[0].valor,
    corCaneta: FERRAMENTAS.caneta.cores[0].valor,
    linhaReta: false
  };

  // Guarda o que está montado agora, para podermos desmontar depois
  let limpezasPendentes = [];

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
      // Lista vazia: remove a chave para não acumular lixo no navegador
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
    restaurar: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/>'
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

  // Troca o conteúdo do botão por "ícone + texto"
  function definirConteudoDoBotao(botao, nomeIcone, texto) {
    botao.textContent = '';
    botao.appendChild(criarIcone(nomeIcone));
    botao.appendChild(document.createTextNode(texto));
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

      /* ---------- Barra de ferramentas ---------- */
      .fq-barra {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        margin: 0 0 10px;
        font: 500 13px/1.2 system-ui, sans-serif;
        color: inherit;
      }
      .fq-grupo { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }

      .fq-botao {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        min-height: 36px;
        padding: 6px 12px;
        border-radius: 8px;
        border: 1px solid rgba(127, 127, 127, .45);
        background: rgba(127, 127, 127, .10);
        color: inherit;
        font: inherit;
        cursor: pointer;
      }
      .fq-botao:hover:not(:disabled) { background: rgba(127, 127, 127, .22); }
      .fq-botao:focus-visible { outline: 2px solid #3b82f6; outline-offset: 2px; }
      .fq-botao:disabled { opacity: .4; cursor: not-allowed; }
      .fq-botao[aria-pressed="true"] {
        background: var(--fq-destaque, #14305f);
        border-color: var(--fq-destaque, #14305f);
        color: #fff;
      }
      .fq-botao--perigo { background: #b3261e; border-color: #b3261e; color: #fff; }
      .fq-botao--perigo:hover:not(:disabled) { background: #8f1d17; }

      .fq-cor {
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

      .fq-dica { flex-basis: 100%; margin: 0; font-size: 12px; opacity: .75; }

      /* ---------- Camada de desenho sobre a imagem ---------- */
      .fq-tela {
        position: absolute;
        pointer-events: none;            /* sem ferramenta: o clique passa para a imagem */
        mix-blend-mode: multiply;        /* o marca-texto não esconde o texto */
      }
      .fq-tela--ativa {
        pointer-events: auto;
        cursor: crosshair;
        touch-action: none;              /* impede a página de rolar enquanto desenha */
      }

      @media (max-width: 520px) {
        .fq-botao { padding: 6px 10px; }
      }
    `;
    document.head.appendChild(estilos);
  }

  // ==========================================================================
  // Parte 1 — Eliminar alternativas
  // ==========================================================================

  function montarEliminacaoDeAlternativas(idQuestao, alternativas) {
    const chave = montarChave('eliminadas', idQuestao);
    const letrasEliminadas = new Set(lerArmazenamento(chave, []));

    Array.from(alternativas).forEach(function (alternativa, indice) {
      const letra = alternativa.dataset.letra || String.fromCharCode(65 + indice);

      // O botão precisa ser posicionado em relação à alternativa
      const jaPosicionada = getComputedStyle(alternativa).position !== 'static';
      if (!jaPosicionada) alternativa.classList.add('fq-alternativa');

      // Usamos <span role="button"> porque a alternativa pode ser um <button>,
      // e não é permitido colocar um botão dentro de outro.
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
          ? 'Restaurar alternativa ' + letra
          : 'Eliminar alternativa ' + letra;
        botao.title = texto;
        botao.setAttribute('aria-label', texto);
      }

      function alternarEliminacao(evento) {
        // Impede que o clique também "marque" a alternativa como resposta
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

      // Espaço dispara o clique do <button> pai quando a tecla é solta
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

      // Como desfazer tudo isso quando a questão for trocada
      limpezasPendentes.push(function () {
        botao.remove();
        alternativa.classList.remove('fq-eliminada');
        if (!jaPosicionada) alternativa.classList.remove('fq-alternativa');
      });
    });
  }

  // ==========================================================================
  // Parte 2 — Desenhar sobre a imagem da questão
  // ==========================================================================

  function montarDesenhoSobreImagem(idQuestao, imagem, elementoAntesDaBarra) {
    const chave = montarChave('desenho', idQuestao);
    const container = imagem.parentElement;

    // A camada de desenho é posicionada em relação ao container da imagem
    const posicaoOriginal = container.style.position;
    if (getComputedStyle(container).position === 'static') {
      container.style.position = 'relative';
    }

    // ----- Estado do desenho -----
    // Cada traço: { ferramenta, cor, espessura, pontos: [[x, y], ...] }
    // x e y vão de 0 a 1 (proporção da imagem), por isso funcionam em qualquer tamanho de tela.
    let tracos = lerArmazenamento(chave, []);
    const historico = [];
    let ferramentaAtiva = null;       // null = modo leitura (sem desenhar)
    let tracoEmAndamento = null;
    let pontoInicial = null;          // usado pela "linha reta"
    let apagouNesteGesto = false;
    let instantaneoAntesDeApagar = null;
    let aguardandoConfirmacaoDeLimpar = false;
    let temporizadorConfirmacao = null;

    // ----- Camada de desenho (canvas) -----
    const tela = document.createElement('canvas');
    tela.className = 'fq-tela';
    tela.setAttribute('aria-hidden', 'true');
    container.appendChild(tela);
    const contexto = tela.getContext('2d');

    function ajustarTelaAoTamanhoDaImagem() {
      const proporcao = window.devicePixelRatio || 1;
      const largura = imagem.clientWidth;
      const altura = imagem.clientHeight;
      if (!largura || !altura) return; // imagem ainda não carregou

      tela.style.left = imagem.offsetLeft + 'px';
      tela.style.top = imagem.offsetTop + 'px';
      tela.style.width = largura + 'px';
      tela.style.height = altura + 'px';
      tela.width = Math.round(largura * proporcao);
      tela.height = Math.round(altura * proporcao);
      redesenhar();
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
      // Com um único ponto, o lineTo no mesmo lugar desenha uma bolinha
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

    // ----- Geometria da borracha -----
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

    function tracoEstaPerto(traco, xPx, yPx) {
      const largura = tela.clientWidth;
      const altura = tela.clientHeight;
      const configuracao = FERRAMENTAS[traco.ferramenta];
      const metadeDaEspessura = Math.max(traco.espessura * largura, configuracao.espessuraMinimaPx) / 2;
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

    function apagarPerto(x, y) {
      const xPx = x * tela.clientWidth;
      const yPx = y * tela.clientHeight;
      const quantidadeAntes = tracos.length;
      tracos = tracos.filter(function (traco) { return !tracoEstaPerto(traco, xPx, yPx); });
      return tracos.length !== quantidadeAntes;
    }

    // ----- Eventos de ponteiro (mouse, toque e caneta) -----
    function lerPosicao(evento) {
      const caixa = tela.getBoundingClientRect();
      const x = (evento.clientX - caixa.left) / caixa.width;
      const y = (evento.clientY - caixa.top) / caixa.height;
      return [Math.min(1, Math.max(0, x)), Math.min(1, Math.max(0, y))];
    }

    function aoComecarGesto(evento) {
      if (!ferramentaAtiva) return;
      evento.preventDefault();
      tela.setPointerCapture(evento.pointerId);

      const posicao = lerPosicao(evento);

      if (ferramentaAtiva === 'borracha') {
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
      const posicao = lerPosicao(evento);

      if (ferramentaAtiva === 'borracha') {
        if (instantaneoAntesDeApagar === null) return; // ponteiro não está pressionado
        if (apagarPerto(posicao[0], posicao[1])) apagouNesteGesto = true;
        redesenhar();
        return;
      }

      if (!tracoEmAndamento) return;

      if (preferencias.linhaReta) {
        // Linha reta: só importa o ponto inicial e o atual
        tracoEmAndamento.pontos = [pontoInicial, posicao];
      } else {
        const ultimo = tracoEmAndamento.pontos[tracoEmAndamento.pontos.length - 1];
        const distancia = Math.hypot(posicao[0] - ultimo[0], posicao[1] - ultimo[1]);
        if (distancia >= DISTANCIA_MINIMA_PONTOS) tracoEmAndamento.pontos.push(posicao);
      }
      redesenhar();
    }

    function aoTerminarGesto() {
      if (ferramentaAtiva === 'borracha') {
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

    tela.addEventListener('pointerdown', aoComecarGesto);
    tela.addEventListener('pointermove', aoMoverGesto);
    tela.addEventListener('pointerup', aoTerminarGesto);
    tela.addEventListener('pointercancel', aoTerminarGesto);

    // ----- Barra de ferramentas -----
    const barra = document.createElement('div');
    barra.className = 'fq-barra';
    barra.setAttribute('role', 'toolbar');
    barra.setAttribute('aria-label', 'Ferramentas para marcar a questão');

    function criarBotao(icone, rotulo, aoClicar) {
      const botao = document.createElement('button');
      botao.type = 'button';
      botao.className = 'fq-botao';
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
        // Clicar de novo na ferramenta ativa desliga o modo desenho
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

    const grupoAcoes = document.createElement('div');
    grupoAcoes.className = 'fq-grupo';
    const botaoDesfazer = criarBotao('desfazer', 'Desfazer', desfazer);

    const botaoLimpar = criarBotao('limpar', 'Limpar tudo', function () {
      // Pede confirmação com um segundo clique, para não perder as marcações sem querer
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

    const dica = document.createElement('p');
    dica.className = 'fq-dica';
    dica.setAttribute('aria-live', 'polite');

    barra.appendChild(grupoFerramentas);
    barra.appendChild(grupoCores);
    barra.appendChild(botaoLinhaReta);
    barra.appendChild(grupoAcoes);
    barra.appendChild(dica);

    // A barra fica logo acima da caixa da questão (ou do elemento indicado)
    const referencia = elementoAntesDaBarra || container;
    referencia.parentNode.insertBefore(barra, referencia);

    function selecionarFerramenta(nome) {
      ferramentaAtiva = nome;
      tracoEmAndamento = null;
      instantaneoAntesDeApagar = null;
      atualizarInterface();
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

      // Só captura os cliques quando há uma ferramenta ativa;
      // fora disso, "Clique na imagem para ampliar" continua funcionando.
      tela.classList.toggle('fq-tela--ativa', desenhando);

      botaoLinhaReta.style.display = usaCores ? '' : 'none';
      botaoLinhaReta.setAttribute('aria-pressed', String(preferencias.linhaReta));
      grupoCores.style.display = usaCores ? '' : 'none';

      dica.textContent = desenhando ? FERRAMENTAS[ferramentaAtiva].dica : DICA_SEM_FERRAMENTA;

      atualizarCores();
      atualizarBotoesDeAcao();
    }

    // ----- Acompanhar o tamanho da imagem (carregamento, rotação do celular, zoom) -----
    let observador = null;
    if (typeof ResizeObserver !== 'undefined') {
      observador = new ResizeObserver(ajustarTelaAoTamanhoDaImagem);
      observador.observe(imagem);
    } else {
      window.addEventListener('resize', ajustarTelaAoTamanhoDaImagem);
    }
    imagem.addEventListener('load', ajustarTelaAoTamanhoDaImagem);

    atualizarInterface();
    ajustarTelaAoTamanhoDaImagem();

    // Como desfazer tudo isso quando a questão for trocada
    limpezasPendentes.push(function () {
      clearTimeout(temporizadorConfirmacao);
      if (observador) observador.disconnect();
      window.removeEventListener('resize', ajustarTelaAoTamanhoDaImagem);
      imagem.removeEventListener('load', ajustarTelaAoTamanhoDaImagem);
      tela.remove();
      barra.remove();
      container.style.position = posicaoOriginal;
    });
  }

  // ==========================================================================
  // Interface pública
  // ==========================================================================

  function desmontar() {
    limpezasPendentes.forEach(function (limpeza) { limpeza(); });
    limpezasPendentes = [];
  }

  /**
   * @param {Object}  opcoes
   * @param {string}  opcoes.idQuestao               Identificador único da questão.
   * @param {Element} [opcoes.elementoImagem]        <img> da questão (ativa o desenho).
   * @param {Iterable<Element>} [opcoes.elementosAlternativas]  Alternativas (ativa o "eliminar").
   * @param {Element} [opcoes.elementoAntesDaBarra]  A barra de ferramentas é inserida antes dele.
   */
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
        // idImagem (opcional): permite que a mesma questão tenha mais de uma imagem
        // (ex.: recorte da prova x figura do enunciado) sem misturar os desenhos.
        opcoes.idImagem || opcoes.idQuestao,
        opcoes.elementoImagem,
        opcoes.elementoAntesDaBarra
      );
    }
  }

  window.FerramentasQuestao = { montar: montar, desmontar: desmontar };
})();
