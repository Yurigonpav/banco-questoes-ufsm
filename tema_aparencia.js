(function () {
  "use strict";

  var STORAGE_KEY = "ufsm_tema_v1";
  var TEMAS = ["light", "sepia", "dark"];
  var METADADOS = {
    light: { icone: "☀", rotulo: "Claro" },
    sepia: { icone: "📖", rotulo: "Sépia" },
    dark: { icone: "☾", rotulo: "Escuro" }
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
    if (iconeEl) iconeEl.textContent = info.icone;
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
      var iconeMobile = btnMobile.querySelector(".icone-tema, [data-icone-tema]");
      var rotuloMobile = btnMobile.querySelector(".rotulo-tema, [data-rotulo-tema]");
      if (iconeMobile && rotuloMobile) {
        iconeMobile.textContent = info.icone;
        rotuloMobile.textContent = info.rotulo;
      } else {
        btnMobile.textContent = info.icone + " Tema: " + info.rotulo;
      }
      btnMobile.setAttribute(
        "aria-label",
        "Alternar tema de aparência. Atual: " + info.rotulo
      );
    }

    var btnRedacao = document.getElementById("botaoTema");
    if (btnRedacao) {
      btnRedacao.textContent = info.icone + " Tema: " + info.rotulo;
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
    toast.textContent = info.icone + " Tema: " + info.rotulo;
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
