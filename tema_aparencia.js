(function () {
  "use strict";

  var STORAGE_KEY = "ufsm_tema_v1";
  var TEMAS = ["light", "sepia", "dark"];
  var SVG_ATTRS =
    'xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" ' +
    'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" ' +
    'stroke-linejoin="round" aria-hidden="true" style="display:block;flex-shrink:0"';

  var METADADOS = {
    light: {
      svg:
        "<svg " +
        SVG_ATTRS +
        ">" +
        '<circle cx="12" cy="12" r="4"/>' +
        '<path d="M12 2v2"/><path d="M12 20v2"/>' +
        '<path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/>' +
        '<path d="M2 12h2"/><path d="M20 12h2"/>' +
        '<path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>' +
        "</svg>",
      rotulo: "Claro"
    },
    sepia: {
      svg:
        "<svg " +
        SVG_ATTRS +
        ">" +
        '<path d="M12 7v14"/>' +
        '<path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>' +
        "</svg>",
      rotulo: "Sépia"
    },
    dark: {
      svg:
        "<svg " +
        SVG_ATTRS +
        ">" +
        '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>' +
        "</svg>",
      rotulo: "Escuro"
    }
  };

  function temaValido(valor) {
    return TEMAS.indexOf(valor) !== -1;
  }

  function obterTemaInicial() {
    try {
      var salvo = localStorage.getItem(STORAGE_KEY);
      if (temaValido(salvo)) return salvo;
    } catch (e) {}
    var attr = document.documentElement.getAttribute("data-theme");
    if (temaValido(attr)) return attr;
    var prefereEscuro =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    return prefereEscuro ? "dark" : "light";
  }

  function atualizarBotoes(tema) {
    var info = METADADOS[tema] || METADADOS.light;

    var iconeEl = document.getElementById("icone-tema");
    var rotuloEl = document.getElementById("rotulo-tema");
    var btnDesktop = document.getElementById("btn-alternar-tema");
    if (iconeEl) iconeEl.innerHTML = info.svg;
    if (rotuloEl) rotuloEl.textContent = info.rotulo;
    if (btnDesktop) {
      btnDesktop.setAttribute(
        "title",
        "Tema atual: " + info.rotulo + " (atalho: T)"
      );
      btnDesktop.setAttribute(
        "aria-label",
        "Alternar tema de aparência. Atual: " + info.rotulo
      );
    }

    var btnMobile = document.getElementById("btn-menu-tema");
    if (btnMobile) {
      btnMobile.innerHTML =
        '<span class="icone-tema" aria-hidden="true" style="display:inline-flex;align-items:center;margin-right:8px">' +
        info.svg +
        '</span><span class="rotulo-tema">Tema: ' +
        info.rotulo +
        "</span>";
      btnMobile.setAttribute(
        "aria-label",
        "Alternar tema de aparência. Atual: " + info.rotulo
      );
    }

    var btnRedacao = document.getElementById("botaoTema");
    if (btnRedacao) {
      btnRedacao.innerHTML = info.svg + "<span>Tema: " + info.rotulo + "</span>";
      btnRedacao.setAttribute(
        "title",
        "Tema atual: " + info.rotulo + " (atalho: T)"
      );
    }
  }

  function aplicarTema(tema, salvar) {
    var escolhido = temaValido(tema) ? tema : "light";
    document.documentElement.setAttribute("data-theme", escolhido);
    document.documentElement.style.colorScheme =
      escolhido === "dark" ? "dark" : "light";
    if (salvar !== false) {
      try {
        localStorage.setItem(STORAGE_KEY, escolhido);
      } catch (e) {}
    }
    atualizarBotoes(escolhido);
    return escolhido;
  }

  function mostrarToastTema(tema) {
    var stack = document.getElementById("toast-stack");
    if (!stack) return;
    var info = METADADOS[tema] || METADADOS.light;
    var toast = document.createElement("div");
    toast.className = "toast toast-info";
    toast.setAttribute("role", "status");
    toast.style.display = "inline-flex";
    toast.style.alignItems = "center";
    toast.style.gap = "8px";
    toast.innerHTML = info.svg + "<span>Tema: " + info.rotulo + "</span>";
    stack.appendChild(toast);
    window.setTimeout(function () {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.25s ease";
      window.setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 260);
    }, 1800);
  }

  function ciclarTema(exibirToast) {
    var atual = document.documentElement.getAttribute("data-theme");
    var idx = TEMAS.indexOf(atual);
    var proximo = TEMAS[(idx + 1) % TEMAS.length];
    aplicarTema(proximo, true);
    if (exibirToast) mostrarToastTema(proximo);
    return proximo;
  }

  function aoClicarBotaoTema(e) {
    e.preventDefault();
    e.stopImmediatePropagation();
    ciclarTema(false);
  }

  function vincularBotoes() {
    var ids = ["btn-alternar-tema", "btn-menu-tema", "botaoTema"];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el && !el.dataset.temaCicloVinculado) {
        el.dataset.temaCicloVinculado = "1";
        el.addEventListener("click", aoClicarBotaoTema, true);
      }
    }
  }

  function elementoEditavel(alvo) {
    if (!alvo) return false;
    var tag = alvo.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
    if (alvo.isContentEditable) return true;
    return false;
  }

  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key !== "t" && e.key !== "T") return;
    if (elementoEditavel(document.activeElement) || elementoEditavel(e.target)) {
      return;
    }
    e.preventDefault();
    ciclarTema(true);
  });

  window.addEventListener("storage", function (ev) {
    if (ev.key === STORAGE_KEY && temaValido(ev.newValue)) {
      aplicarTema(ev.newValue, false);
    }
  });

  function iniciar() {
    aplicarTema(obterTemaInicial(), true);
    vincularBotoes();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
