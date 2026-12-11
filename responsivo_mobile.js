/* ==========================================================================
   Comportamentos exclusivos do mobile (index.html + medtrack.html)
   - Menu do cabeçalho (index.html)
   - Seções recolhíveis (index.html)
   - Zoom por pinça, arrastar e toque duplo na imagem ampliada (index.html)
   - Fechar a gaveta de navegação ao tocar fora/escolher item (medtrack.html)
   Não altera a lógica de app.js, gamificacao.js nem ferramentas_questao.js.
   ========================================================================== */
(function () {
  'use strict';

  const consultaMobile = window.matchMedia('(max-width: 767.98px)');

  // ------------------------------------------------------------------------
  // Menu do cabeçalho
  // ------------------------------------------------------------------------
  function iniciarMenuMobile() {
    const botao = document.getElementById('btn-menu-mobile');
    const painel = document.getElementById('painel-menu-mobile');
    if (!botao || !painel) return;

    function definirAberto(aberto) {
      painel.hidden = !aberto;
      botao.setAttribute('aria-expanded', String(aberto));
      botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    }

    botao.addEventListener('click', function (evento) {
      evento.stopPropagation();
      definirAberto(painel.hidden);
    });

    // Fecha ao tocar fora, ao pressionar Esc ou ao voltar para telas largas
    document.addEventListener('click', function (evento) {
      if (!painel.hidden && !painel.contains(evento.target)) definirAberto(false);
    });
    document.addEventListener('keydown', function (evento) {
      if (evento.key === 'Escape' && !painel.hidden) {
        definirAberto(false);
        botao.focus();
      }
    });
    consultaMobile.addEventListener('change', function () { definirAberto(false); });

    // O item de tema repassa o clique ao botão original do cabeçalho
    const botaoTemaMenu = document.getElementById('btn-menu-tema');
    const botaoTemaOriginal = document.getElementById('btn-alternar-tema');
    if (botaoTemaMenu && botaoTemaOriginal) {
      botaoTemaMenu.addEventListener('click', function () {
        botaoTemaOriginal.click();
        definirAberto(false);
      });
    }
  }

  // ------------------------------------------------------------------------
  // Seções recolhíveis: [data-recolhivel="Título"]
  // O botão é inserido ANTES da seção, pois algumas seções têm o conteúdo
  // recriado pelo app.js (innerHTML) e apagariam um botão interno.
  // ------------------------------------------------------------------------
  function iniciarSecoesRecolhiveis() {
    document.querySelectorAll('[data-recolhivel]').forEach(function (secao) {
      const botao = document.createElement('button');
      botao.type = 'button';
      botao.className = 'recolhivel-botao';
      botao.textContent = secao.dataset.recolhivel;
      if (secao.id) botao.setAttribute('aria-controls', secao.id);

      function definirRecolhido(recolhido) {
        secao.classList.toggle('recolhido', recolhido);
        botao.setAttribute('aria-expanded', String(!recolhido));
      }

      botao.addEventListener('click', function () {
        definirRecolhido(!secao.classList.contains('recolhido'));
      });

      secao.parentNode.insertBefore(botao, secao);
      // Começa recolhida no mobile para a questão aparecer sem rolar
      definirRecolhido(consultaMobile.matches);
    });
  }

  // ------------------------------------------------------------------------
  // Zoom da imagem ampliada: pinça (2 dedos), arrastar (1 dedo), toque duplo e roda do mouse
  // ------------------------------------------------------------------------
  function iniciarZoomDaImagem() {
    const modal = document.getElementById('modal-imagem');
    const imagem = document.getElementById('modal-img-alvo');
    if (!modal || !imagem) return;

    const ESCALA_MINIMA = 1;
    const ESCALA_MAXIMA = 5;
    const ESCALA_TOQUE_DUPLO = 2.5;

    const dedos = new Map();
    let escala = 1;
    let deslocX = 0;
    let deslocY = 0;
    let distanciaInicial = 0;
    let escalaInicial = 1;
    let ultimoToque = 0;

    const dica = document.createElement('div');
    dica.className = 'modal-dica-zoom';
    dica.textContent = 'Use dois dedos para ampliar';
    dica.hidden = true;
    modal.appendChild(dica);

    function aplicar() {
      imagem.style.transform = 'translate(' + deslocX + 'px,' + deslocY + 'px) scale(' + escala + ')';
    }

    function reiniciar() {
      escala = 1;
      deslocX = 0;
      deslocY = 0;
      imagem.style.transform = '';
    }

    // Mantém ao menos uma faixa da imagem visível ao arrastar (já com a transformação aplicada)
    function limitar() {
      aplicar();
      const margem = 48;
      const caixa = imagem.getBoundingClientRect();
      if (caixa.right < margem) deslocX += margem - caixa.right;
      if (caixa.left > window.innerWidth - margem) deslocX -= caixa.left - (window.innerWidth - margem);
      if (caixa.bottom < margem) deslocY += margem - caixa.bottom;
      if (caixa.top > window.innerHeight - margem) deslocY -= caixa.top - (window.innerHeight - margem);
      aplicar();
    }

    // Amplia mantendo o ponto (px, py) da tela parado
    function ampliarEm(px, py, novaEscala) {
      novaEscala = Math.min(ESCALA_MAXIMA, Math.max(ESCALA_MINIMA, novaEscala));
      const fator = novaEscala / escala;
      const caixa = imagem.getBoundingClientRect();
      const origemX = caixa.left - deslocX;
      const origemY = caixa.top - deslocY;
      deslocX = px - origemX - (px - origemX - deslocX) * fator;
      deslocY = py - origemY - (py - origemY - deslocY) * fator;
      escala = novaEscala;
      if (escala === 1) { deslocX = 0; deslocY = 0; }
      limitar();
    }

    function distanciaEntreDedos() {
      const [a, b] = Array.from(dedos.values());
      return Math.hypot(a.x - b.x, a.y - b.y);
    }

    function centroEntreDedos() {
      const [a, b] = Array.from(dedos.values());
      return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    }

    imagem.addEventListener('pointerdown', function (evento) {
      imagem.setPointerCapture(evento.pointerId);
      dedos.set(evento.pointerId, { x: evento.clientX, y: evento.clientY });
      if (dedos.size === 2) {
        distanciaInicial = distanciaEntreDedos();
        escalaInicial = escala;
      }
    });

    imagem.addEventListener('pointermove', function (evento) {
      if (!dedos.has(evento.pointerId)) return;
      const anterior = dedos.get(evento.pointerId);

      if (dedos.size === 2) {
        dedos.set(evento.pointerId, { x: evento.clientX, y: evento.clientY });
        const centro = centroEntreDedos();
        ampliarEm(centro.x, centro.y, escalaInicial * (distanciaEntreDedos() / distanciaInicial));
      } else if (dedos.size === 1 && escala > 1) {
        deslocX += evento.clientX - anterior.x;
        deslocY += evento.clientY - anterior.y;
        dedos.set(evento.pointerId, { x: evento.clientX, y: evento.clientY });
        limitar();
      }
    });

    function soltar(evento) {
      dedos.delete(evento.pointerId);
      if (dedos.size === 1) {
        // Ao sobrar um dedo, ele passa a arrastar a partir da posição atual
        const restante = Array.from(dedos.keys())[0];
        const posicao = dedos.get(restante);
        dedos.set(restante, { x: posicao.x, y: posicao.y });
      }
    }
    imagem.addEventListener('pointerup', function (evento) {
      // Toque duplo: alterna entre ajustada à tela e ampliada
      if (evento.pointerType === 'touch' && dedos.size === 1) {
        const agora = Date.now();
        if (agora - ultimoToque < 300) {
          ampliarEm(evento.clientX, evento.clientY, escala > 1.05 ? 1 : ESCALA_TOQUE_DUPLO);
          ultimoToque = 0;
        } else {
          ultimoToque = agora;
        }
      }
      soltar(evento);
    });
    imagem.addEventListener('pointercancel', soltar);

    // Roda do mouse (desktop): rola para ampliar/reduzir
    modal.addEventListener('wheel', function (evento) {
      evento.preventDefault();
      ampliarEm(evento.clientX, evento.clientY, escala * (evento.deltaY < 0 ? 1.15 : 1 / 1.15));
    }, { passive: false });

    // Zera o zoom sempre que a imagem for aberta ou fechada
    new MutationObserver(function () {
      reiniciar();
      const aberto = !modal.classList.contains('oculto');
      dica.hidden = !aberto;
      if (aberto) setTimeout(function () { dica.hidden = true; }, 2800);
    }).observe(modal, { attributes: true, attributeFilter: ['class'] });
  }

  // ------------------------------------------------------------------------
  // medtrack.html: a gaveta de navegação fecha ao escolher um item ou tocar fora
  // ------------------------------------------------------------------------
  function iniciarGavetaMedtrack() {
    const gaveta = document.getElementById('sidebar');
    if (!gaveta) return;

    gaveta.addEventListener('click', function (evento) {
      if (evento.target.closest('.nav-item')) gaveta.classList.remove('open');
    });

    document.addEventListener('click', function (evento) {
      if (!gaveta.classList.contains('open')) return;
      if (gaveta.contains(evento.target) || evento.target.closest('.mobile-menu-btn')) return;
      gaveta.classList.remove('open');
    });
  }

  // ------------------------------------------------------------------------
  // Auto-hide do cabeçalho ao rolar para baixo no mobile (ganho de espaço)
  // ------------------------------------------------------------------------
  function iniciarAutoHideCabecalhoMobile() {
    const cabecalho = document.querySelector('.cabecalho.navbar-topo');
    if (!cabecalho) return;

    let ultimoY = window.scrollY || 0;
    window.addEventListener('scroll', function () {
      if (window.innerWidth > 768) {
        cabecalho.classList.remove('cabecalho-oculto-scroll');
        return;
      }
      const atualY = window.scrollY || 0;
      const menuAberto = document.getElementById('painel-menu-mobile');
      if (menuAberto && !menuAberto.hidden) {
        cabecalho.classList.remove('cabecalho-oculto-scroll');
        return;
      }
      if (atualY > 72 && atualY > ultimoY + 8) {
        cabecalho.classList.add('cabecalho-oculto-scroll');
      } else if (atualY < ultimoY - 6 || atualY <= 24) {
        cabecalho.classList.remove('cabecalho-oculto-scroll');
      }
      ultimoY = atualY;
    }, { passive: true });
  }

  // ------------------------------------------------------------------------
  // Atalhos Simulados e Ranking no menu mobile (barra inferior com 4 abas)
  // ------------------------------------------------------------------------
  function iniciarAtalhosMenuMobile() {
    const painel = document.getElementById('painel-menu-mobile');
    const btnMenu = document.getElementById('btn-menu-mobile');
    const fecharMenu = function () {
      if (painel) painel.hidden = true;
      if (btnMenu) btnMenu.setAttribute('aria-expanded', 'false');
    };

    const btnSim = document.getElementById('btn-menu-simulados');
    if (btnSim) {
      btnSim.addEventListener('click', function () {
        fecharMenu();
        const abaSim = document.getElementById('aba-simulados');
        if (abaSim) abaSim.click();
      });
    }

    const btnRank = document.getElementById('btn-menu-ranking');
    if (btnRank) {
      btnRank.addEventListener('click', function () {
        fecharMenu();
        const abaRank = document.getElementById('aba-ranking');
        if (abaRank) abaRank.click();
      });
    }
  }

  iniciarMenuMobile();
  iniciarAtalhosMenuMobile();
  iniciarAutoHideCabecalhoMobile();
  iniciarSecoesRecolhiveis();
  iniciarZoomDaImagem();
  iniciarGavetaMedtrack();
})();
