// Renderizador matemático reutilizável baseado em KaTeX para o Banco de Questões UFSM
// - Suporta LaTeX inline ($...$) e destacado ($$...$$)
// - Protege moedas (R$, US$), datas, URLs e unidades compostas
// - Aplica conversão automática conservadora em notações matemáticas em texto puro
// - Seguro contra HTML arbitrário (escape completo + KaTeX trust: false)
(function (global) {
  "use strict";

  function escaparHtml(texto) {
    return String(texto == null ? "" : texto)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderizarLatex(tex, displayMode) {
    const formula = String(tex == null ? "" : tex).trim();
    if (!formula) return "";
    if (global.katex && typeof global.katex.renderToString === "function") {
      try {
        return global.katex.renderToString(formula, {
          displayMode: Boolean(displayMode),
          throwOnError: false,
          strict: false,
          trust: false,
          output: "htmlAndMathml",
        });
      } catch (err) {
        return `<code class="math-fallback">${escaparHtml(formula)}</code>`;
      }
    }
    return `<code class="math-fallback">${escaparHtml(formula)}</code>`;
  }

  function formatarNumeroLatex(numStr) {
    return String(numStr)
      .trim()
      .replace(/\s+/g, "\\,");
  }

  /**
   * Converte de forma conservadora notações matemáticas em texto puro (sem $...$)
   * para trechos LaTeX inline ($...$), preservando datas, preços (R$/US$), URLs e unidades.
   */
  function converterNotacaoLegadaConservadora(texto) {
    if (!texto || typeof texto !== "string") return "";

    // 1. Protege segmentos que nunca devem ser convertidos
    const protegidos = [];
    const guardar = (match) => {
      const idx = protegidos.length;
      protegidos.push(match);
      return `\u0000PROT${idx}\u0000`;
    };

    let s = texto;
    // URLs
    s = s.replace(/https?:\/\/\S+/g, guardar);
    // Moedas (R$ 1 000,00 / US$ 50 000)
    s = s.replace(/\b(?:R|US)\$\s*\d[\d.\s]*(?:,\d+)?/g, guardar);
    // Datas dd/mm/aaaa ou dd/mm (2 dígitos, nunca precedidas por √)
    s = s.replace(/(?<![√\d])\b\d{2}\/\d{2}(?:\/\d{2,4})?\b/g, guardar);
    // Unidades físicas/químicas comuns com barra (m/s, m/s², km/h, kg/m², kg/m³, g/mol, N/m², L/mol, kg/ha, g/L)
    s = s.replace(/\b(?:k?m|c?m|k?g|N|L|mol|J|W|cal|atm)\/(?:s²|s\^2|s|h|m²|m³|m\^2|m\^3|mol|ha|L|min)\b/g, guardar);

    // 2. Raízes com √: √(expr), √n/m, √n
    s = s.replace(/√\(([^()\n]+)\)/g, (_, inner) => {
      const limpo = inner.trim().replace(/\s*·\s*/g, " \\cdot ").replace(/\s*×\s*/g, " \\cdot ");
      const frac = limpo.match(/^([A-Za-z0-9, ]+)\s*\/\s*([A-Za-z0-9, ]+)$/);
      if (frac) {
        return `$\\sqrt{\\frac{${formatarNumeroLatex(frac[1])}}{${formatarNumeroLatex(frac[2])}}}$`;
      }
      return `$\\sqrt{${limpo}}$`;
    });

    s = s.replace(/√(\d+)\s*\/\s*(\d+)/g, (_, num, den) => {
      return `$\\frac{\\sqrt{${num}}}{${den}}$`;
    });

    s = s.replace(/√(\d+|[a-zA-Z])\b/g, (_, rad) => `$\\sqrt{${rad}}$`);

    // 3. Potências explícitas com ^: base^(exp) ou base^exp
    // Evita mexer dentro de $...$ já gerados acima
    s = aplicarForaDeCifrao(s, (parte) => {
      return parte.replace(
        /(\([A-Za-z0-9,+\-−.\s]+\)|[A-Za-z0-9,]+)\^(\([^()\n]+\)|[+\-−]?[A-Za-z0-9]+)/g,
        (_, base, exp) => {
          const b = base.trim();
          let e = exp.trim();
          if (e.startsWith("(") && e.endsWith(")")) {
            e = e.slice(1, -1).trim();
          }
          e = e.replace(/−/g, "-");
          return `$${b}^{${e}}$`;
        }
      );
    });

    // 4. Frações numéricas explícitas: "312 500 / 4" ou "300/400" (fora de $...$ e fora de palavras)
    s = aplicarForaDeCifrao(s, (parte) => {
      return parte.replace(
        /(?<![A-Za-zÀ-ÿ0-9_,])(\d{1,3}(?:\s\d{3})+|\d+(?:,\d+)?)\s*\/\s*(\d{1,3}(?:\s\d{3})+|\d+(?:,\d+)?)(?![A-Za-zÀ-ÿ0-9_,\/])/g,
        (_, num, den) => `$\\frac{${formatarNumeroLatex(num)}}{${formatarNumeroLatex(den)}}$`
      );
    });

    // 5. Índices matemáticos explícitos com _ (ex.: A_n, T_q, T_f, F_m, P_m, μ_e, ΔE_p)
    s = aplicarForaDeCifrao(s, (parte) => {
      return parte.replace(
        /(?<![A-Za-zÀ-ÿ0-9_])([A-Za-zΔμληρΩ]{1,2})_([A-Za-z0-9À-ÿ]{1,6})(?![A-Za-zÀ-ÿ0-9_])/g,
        (_, base, sub) => {
          const baseTex = base
            .replace(/Δ/g, "\\Delta ")
            .replace(/μ/g, "\\mu ")
            .replace(/λ/g, "\\lambda ")
            .replace(/η/g, "\\eta ")
            .replace(/ρ/g, "\\rho ")
            .replace(/Ω/g, "\\Omega ");
          const subTex = /^[0-9]+$|^[a-zA-Z]$/.test(sub) ? sub : `\\text{${sub}}`;
          return `$${baseTex}_{${subTex}}$`;
        }
      );
    });

    // 6. Restaura segmentos protegidos
    s = s.replace(/\u0000PROT(\d+)\u0000/g, (_, idx) => protegidos[Number(idx)]);
    return s;
  }

  function aplicarForaDeCifrao(texto, fn) {
    const tokens = dividirTokensLatex(texto);
    return tokens
      .map((tk) => (tk.tipo === "texto" ? fn(tk.conteudo) : tk.bruto))
      .join("");
  }

  /**
   * Divide um texto em tokens: "texto", "inline" ($...$) e "display" ($$...$$).
   * Ignora $ precedido por R ou US (moedas), \$ escapado e $ seguido de espaço.
   */
  function dividirTokensLatex(texto) {
    const tokens = [];
    const n = texto.length;
    let i = 0;
    let buffer = "";

    const flushBuffer = () => {
      if (buffer) {
        tokens.push({ tipo: "texto", conteudo: buffer, bruto: buffer });
        buffer = "";
      }
    };

    while (i < n) {
      const ch = texto[i];

      // \$ literal escapado
      if (ch === "\\" && i + 1 < n && texto[i + 1] === "$") {
        buffer += "$";
        i += 2;
        continue;
      }

      // Bloco display $$...$$
      if (ch === "$" && i + 1 < n && texto[i + 1] === "$") {
        const fim = texto.indexOf("$$", i + 2);
        if (fim !== -1 && fim > i + 2) {
          flushBuffer();
          const conteudo = texto.slice(i + 2, fim);
          tokens.push({
            tipo: "display",
            conteudo,
            bruto: texto.slice(i, fim + 2),
          });
          i = fim + 2;
          continue;
        }
      }

      // Inline $...$ (protegendo R$ e US$)
      if (ch === "$") {
        const ehMoedaR = i >= 1 && texto[i - 1] === "R" && (i === 1 || !/[A-Za-zÀ-ÿ]/.test(texto[i - 2]));
        const ehMoedaUS = i >= 2 && texto.slice(i - 2, i) === "US" && (i === 2 || !/[A-Za-zÀ-ÿ]/.test(texto[i - 3]));
        const proxEspaco = i + 1 >= n || /\s/.test(texto[i + 1]);

        if (!ehMoedaR && !ehMoedaUS && !proxEspaco) {
          // Procura fechamento $ na mesma linha, não escapado e não precedido por espaço
          let j = i + 1;
          let achou = -1;
          while (j < n && texto[j] !== "\n") {
            if (texto[j] === "\\" && j + 1 < n && texto[j + 1] === "$") {
              j += 2;
              continue;
            }
            if (texto[j] === "$") {
              const antEspaco = /\s/.test(texto[j - 1]);
              const proxDigito = j + 1 < n && /\d/.test(texto[j + 1]);
              if (!antEspaco && !proxDigito) {
                achou = j;
                break;
              }
            }
            j++;
          }

          if (achou !== -1 && achou > i + 1) {
            flushBuffer();
            const conteudo = texto.slice(i + 1, achou);
            tokens.push({
              tipo: "inline",
              conteudo,
              bruto: texto.slice(i, achou + 1),
            });
            i = achou + 1;
            continue;
          }
        }
      }

      buffer += ch;
      i++;
    }

    flushBuffer();
    return tokens;
  }

  function renderizarTextoComMatematica(texto) {
    if (texto == null) return "";
    const str = String(texto);
    if (!str) return "";

    // 1. Primeiro separa fórmulas LaTeX já delimitadas ($...$ e $$...$$)
    const tokensPrimarios = dividirTokensLatex(str);
    const partesHtml = [];

    for (const tk of tokensPrimarios) {
      if (tk.tipo === "display") {
        partesHtml.push(
          `<span class="math-display-wrap">${renderizarLatex(tk.conteudo, true)}</span>`
        );
      } else if (tk.tipo === "inline") {
        partesHtml.push(renderizarLatex(tk.conteudo, false));
      } else {
        // 2. Para trechos em texto puro, aplica conversão conservadora de notações legadas
        const convertido = converterNotacaoLegadaConservadora(tk.conteudo);
        const subTokens = dividirTokensLatex(convertido);
        for (const sub of subTokens) {
          if (sub.tipo === "display") {
            partesHtml.push(
              `<span class="math-display-wrap">${renderizarLatex(sub.conteudo, true)}</span>`
            );
          } else if (sub.tipo === "inline") {
            partesHtml.push(renderizarLatex(sub.conteudo, false));
          } else {
            partesHtml.push(escaparHtml(sub.conteudo).replace(/\n/g, "<br>"));
          }
        }
      }
    }

    return partesHtml.join("");
  }

  global.UFSMMatematica = {
    escaparHtml,
    renderizarLatex,
    converterNotacaoLegadaConservadora,
    dividirTokensLatex,
    renderizarTextoComMatematica,
  };
})(typeof window !== "undefined" ? window : globalThis);
