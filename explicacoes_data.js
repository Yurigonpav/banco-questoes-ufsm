// Explicações didáticas das questões do Banco de Questões UFSM
// Chave: ID original da questão (conforme questoes_data.js)
// Status possíveis: "verificada" | "anulada" | "precisaRevisao"
// Campo opcional "aviso": ressalva visível ao estudante (ex.: ambiguidade, nuance interpretativa ou anulação oficial)
//
// CONVENÇÃO DE FÓRMULAS MATEMÁTICAS (LaTeX / KaTeX):
// - Inline: $...$  |  Destacadas (bloco): $$...$$
// - Expoentes: $5^{t+1}$  |  Índices: $a_{1}$  |  Multiplicação: \cdot
// - Frações: \frac{312\,500}{4}  |  Raízes: \sqrt{x}  |  Porcentagens em LaTeX: 25\%
// - Moedas em texto (R$ 1 000,00 / US$ 50 000) permanecem fora de $...$
window.UFSM_EXPLICACOES_DATA = {
  "2024_p1_q01": {
    "status": "verificada",
    "ideiaChave": "O convívio com animais de estimação estimula respostas favoráveis do sistema imunológico, incluindo a produção de anticorpos (como a imunoglobulina A) mediada por linfócitos, sem relação com hemácias.",
    "passos": [
      "Releia o texto: ele destaca que bebês em convívio com animais de estimação têm menor chance de desenvolver crises alérgicas e apresentam maiores níveis de imunoglobulina A (IgA), um anticorpo presente nas mucosas.",
      "Analise a afirmativa I: tanto a redução de alergias quanto o aumento de anticorpos (IgA) são efeitos diretos sobre o sistema imunológico. Portanto, I está correta.",
      "Analise a afirmativa II: hemácias (eritrócitos) são células sanguíneas responsáveis pelo transporte de gases respiratórios (O2 e CO2), e não pela resposta imunológica ou produção de anticorpos. Portanto, II está incorreta.",
      "Analise a afirmativa III: a produção de anticorpos (como a IgA) é realizada por plasmócitos derivados dos linfócitos B, e os linfócitos também regulam as respostas alérgicas. Portanto, III está correta.",
      "Conclua que apenas as afirmativas I e III estão corretas (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Desconsidera a afirmativa III, que também é correta, pois os linfócitos são os responsáveis pela produção de anticorpos como a IgA e pela regulação imune.",
      "B": "Considera correta apenas a afirmativa II, que é falsa por atribuir funções imunológicas às hemácias (células transportadoras de gases).",
      "C": "Desconsidera a afirmativa I, que decorre diretamente dos dois resultados citados no texto (menor risco de alergias e aumento de IgA).",
      "E": "Inclui indevidamente a afirmativa II, confundindo hemácias com leucócitos/linfócitos do sistema imunológico."
    }
  },
  "2024_p1_q02": {
    "status": "verificada",
    "ideiaChave": "Usando a porcentagem de mortalidade do grupo com animais (6% correspondendo a 3 óbitos), determina-se o tamanho de cada grupo e, em seguida, o total de sobreviventes entre as 90 pessoas.",
    "passos": [
      "Seja x o número de pessoas que possuíam animais de estimação. Como a mortalidade nesse grupo foi de 6% e 3 pessoas faleceram, temos: 0,06 × x = 3.",
      "Resolva para x: x = 3 / 0,06 = 50 pessoas no grupo com animais de estimação.",
      "Como o estudo avaliou 90 pessoas no total, o grupo sem animais de estimação tinha 90 - 50 = 40 pessoas.",
      "Calcule os óbitos no grupo sem animais (mortalidade de 30%): 0,30 × 40 = 12 pessoas falecidas.",
      "Some o total de óbitos: 3 + 12 = 15 pessoas. Logo, o número total de sobreviventes foi 90 - 15 = 75 (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "12 corresponde apenas ao número de pessoas que faleceram no grupo que não possuía animais de estimação.",
      "B": "15 corresponde ao número total de pessoas que faleceram no estudo (3 + 12), e não às que sobreviveram.",
      "C": "50 corresponde ao tamanho do grupo que possuía animais de estimação, não ao total de sobreviventes.",
      "E": "78 resulta de subtrair apenas os 12 óbitos do grupo sem animais do total de 90, esquecendo os 3 óbitos do grupo com animais."
    }
  },
  "2024_p1_q03": {
    "status": "verificada",
    "ideiaChave": "O vinagre é uma solução aquosa de ácido acético (CH3COOH), um monoácido orgânico polar que se ioniza parcialmente em água, liberando um íon H+ por molécula ionizada.",
    "passos": [
      "Identifique o principal componente ácido do vinagre: o ácido acético (ácido etanoico, CH3COOH).",
      "Verifique seu comportamento em água: por ser um ácido carboxílico (monoácido), apenas o hidrogênio ligado ao oxigênio do grupo carboxila (-COOH) é ionizável, liberando 1 íon H+ (H3O+) em solução aquosa.",
      "Note que, embora seja um ácido fraco, a presença de íons H+ e CH3COO- faz a solução conduzir corrente elétrica, e o grupo carboxila torna a molécula polar.",
      "Portanto, a alternativa correta é a C."
    ],
    "alternativasErradas": {
      "A": "Incorreta: em solução aquosa, o ácido acético sofre ionização parcial formando íons H+ e CH3COO-, portanto conduz corrente elétrica (eletrólito fraco).",
      "B": "Incorreta: o ácido presente no vinagre é o ácido acético (etanoico, CH3COOH), e não o ácido carbônico (H2CO3).",
      "D": "Incorreta: hidrácidos não possuem oxigênio na fórmula; o ácido acético possui oxigênio (é um ácido carboxílico orgânico).",
      "E": "Incorreta: a molécula de ácido acético é polar devido à presença do grupo carboxila (-COOH), razão pela qual é solúvel em água."
    }
  },
  "2024_p1_q04": {
    "status": "verificada",
    "ideiaChave": "Na leitura do gráfico do PoderData, 'SIM' representa ser favorável ao fim da compra (apenas adoção) e 'NÃO' representa defender a continuidade da compra; em quase todos os estratos, 'SIM' supera 'NÃO'.",
    "passos": [
      "Identifique a pergunta da pesquisa no topo do gráfico: 'as pessoas deveriam parar de comprar cães e gatos e apenas adotar animais abandonados?' Logo, SIM = fim da compra/adoção; NÃO = continuar comprando.",
      "Compare as colunas SIM e NÃO nos 18 grupos estratificados: em 17 deles (incluindo população total: 59% SIM vs. 21% NÃO), o percentual de SIM é maior que o de NÃO; apenas na faixa de renda 'de 5 a 10 SM' o NÃO (49%) supera o SIM (27%).",
      "Verifique os extremos citados nas outras alternativas: fundamental (62% SIM), sem renda fixa (68% SIM), jovens de 16 a 24 anos (70% SIM), mulheres (65% SIM), Centro-Oeste (66% SIM) e Nordeste (62% SIM) estão entre os mais favoráveis ao SIM (adoção/fim da compra), e não à compra.",
      "Conclua que a alternativa E descreve corretamente o levantamento."
    ],
    "alternativasErradas": {
      "A": "Inverte os dados: pessoas com ensino fundamental (62% SIM, 18% NÃO) e sem renda fixa (68% SIM, 11% NÃO) estão entre os grupos mais favoráveis ao fim da compra, e não à sua continuidade.",
      "B": "Inverte os dados: pessoas com renda de 5 a 10 SM (27% SIM, 49% NÃO) e ensino superior (48% SIM, 33% NÃO) apresentam os menores índices de apoio à adoção exclusiva e maiores índices de apoio à compra.",
      "C": "Incorreta: Centro-Oeste (66% SIM, 21% NÃO) e Nordeste (62% SIM, 19% NÃO) são as regiões mais favoráveis ao fim da compra; Norte (36% NÃO) e Sul (31% NÃO) têm os maiores índices de defesa da compra.",
      "D": "Inverte os dados: jovens de 16 a 24 anos (70% SIM) e mulheres (65% SIM) são os grupos mais favoráveis à adoção exclusiva, e não à compra."
    }
  },
  "2024_p1_q05": {
    "status": "verificada",
    "ideiaChave": "Substitui-se $f(t) = 312\\,502$ na equação exponencial $f(t) = 4 \\cdot 5^{t+1} + 2$ e igualam-se as potências de base $5$ para determinar $t$.",
    "passos": [
      "Escreva a equação com $f(t) = 312\\,502$: $$4 \\cdot 5^{t+1} + 2 = 312\\,502$$",
      "Subtraia $2$ de ambos os lados: $4 \\cdot 5^{t+1} = 312\\,500$.",
      "Divida ambos os lados por $4$: $$5^{t+1} = \\frac{312\\,500}{4} = 78\\,125$$",
      "Fatore $78\\,125$ em potências de $5$: $5^{5} = 3\\,125$, $5^{6} = 15\\,625$ e $5^{7} = 78\\,125$.",
      "Iguale os expoentes: $t + 1 = 7$, donde $t = 6$ anos (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "$5$ resultaria em $f(5) = 4 \\cdot 5^{6} + 2 = 4 \\cdot 15\\,625 + 2 = 62\\,502$ indivíduos.",
      "C": "$7$ corresponde ao valor do expoente ($t + 1 = 7$), esquecendo de subtrair $1$ para encontrar $t$.",
      "D": "$8$ resultaria em $f(8) = 4 \\cdot 5^{9} + 2 = 7\\,812\\,502$ indivíduos, muito acima do valor pedido.",
      "E": "$9$ resultaria em $f(9) = 4 \\cdot 5^{10} + 2 = 39\\,062\\,502$ indivíduos."
    }
  },
  "2024_p1_q06": {
    "status": "verificada",
    "ideiaChave": "As Meninas (1656), de Diego Velázquez, sintetiza características essenciais do Barroco (dualidades e jogo de luz e sombra), integra o acervo do Museu do Prado e apresenta a complexa composição de corte descrita na questão.",
    "passos": [
      "Avalie a afirmativa I: o Barroco expressa conflitos e dualidades (divino/humano, céu/inferno, otimismo/pessimismo) e emprega fortemente o contraste de luz e sombra (claro-escuro). Correta.",
      "Avalie a afirmativa II: As Meninas é uma tela de grandes dimensões (318 cm × 276 cm) exposta no Museu Nacional do Prado, em Madrid, sendo uma obra-prima do Barroco espanhol. Correta.",
      "Avalie a afirmativa III: observando a pintura, confirma-se a presença da Infanta Margarida no centro, rodeada por duas damas de honra, duas pessoas com nanismo (uma delas apoiando o pé no cão), o próprio Velázquez diante de uma grande tela, uma dama e um cavalheiro ao fundo, um homem na porta ao fundo e o reflexo dos reis no espelho atrás da infanta. Correta.",
      "Como I, II e III estão corretas, a resposta é a alternativa E."
    ],
    "alternativasErradas": {
      "A": "Exclui as afirmativas II e III, ambas corretas sobre a localização, importância e descrição iconográfica da obra.",
      "B": "Exclui as afirmativas I e II, que caracterizam corretamente o Barroco e o acervo onde a tela se encontra.",
      "C": "Exclui a afirmativa III, embora a descrição dos personagens e do espelho corresponda fielmente à composição da tela.",
      "D": "Exclui a afirmativa I, que define corretamente o espírito dualista e o uso de luz e sombra típicos da arte barroca."
    }
  },
  "2024_p1_q07": {
    "status": "verificada",
    "ideiaChave": "Fenômenos físicos alteram apenas aspecto, forma ou estado físico sem mudar a composição da matéria; fenômenos químicos alteram a composição formando novas substâncias.",
    "passos": [
      "Analise a definição de fenômeno físico: nele HÁ alteração de aparência, forma, tamanho ou estado físico (como a evaporação da água), SEM alteração na composição química da matéria.",
      "Analise a definição de fenômeno químico: nele HÁ alteração na natureza/composição da matéria, COM formação de novas substâncias.",
      "Junte as quatro lacunas na ordem: há – sem – há – com (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Inverte a definição de fenômeno físico ao afirmar que não há mudança de aparência/estado físico e que há alteração na composição.",
      "C": "Erra tanto nos fenômenos físicos quanto nos químicos ao negar a ocorrência de alterações em ambos os casos.",
      "D": "Erra na definição de fenômenos químicos ao afirmar que não há alteração da composição e que não se formam novas substâncias.",
      "E": "Inverte a segunda parte de fenômenos físicos (dizendo que há mudança de composição) e nega a transformação química na segunda frase."
    }
  },
  "2024_p1_q08": {
    "status": "verificada",
    "ideiaChave": "Para Peter Singer, a senciência (capacidade de sofrer e sentir prazer) é condição necessária e suficiente para que um ser tenha interesses eticamente relevantes, independentemente de ser humano ou propriedade de alguém.",
    "passos": [
      "1ª afirmativa (F): para Singer, o fato de animais serem tratados como propriedade não elimina seus interesses eticamente relevantes, pois eles possuem capacidade de sofrer e sentir prazer.",
      "2ª afirmativa (V): a guarda compartilhada após a separação dos tutores afeta diretamente o bem-estar do animal, tornando-se uma questão ética relevante sob esse princípio.",
      "3ª afirmativa (F): leis contra maus-tratos protegem o interesse dos animais de não sofrer, portanto estão de acordo (e não em desacordo) com a igual consideração de interesses.",
      "4ª afirmativa (V): o texto afirma explicitamente que a capacidade de sofrer assegura que o ser possui interesses — 'no mínimo, o interesse de não sofrer'.",
      "A sequência correta é F – V – F – V (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Classifica erroneamente a 1ª e a 3ª como verdadeiras e a 2ª e a 4ª como falsas, invertendo toda a argumentação ética de Peter Singer.",
      "B": "Classifica a 2ª como falsa e a 3ª como verdadeira, contrariando a ideia de que o bem-estar animal é eticamente relevante e que leis contra maus-tratos o protegem.",
      "D": "Classifica a 1ª como verdadeira e a 4ª como falsa, contradizendo diretamente a definição de interesses presente no texto.",
      "E": "Classifica a 3ª como verdadeira e a 4ª como falsa, em oposição direta à conclusão do texto de Singer."
    }
  },
  "2024_p1_q09": {
    "status": "verificada",
    "ideiaChave": "A humanização de pets transforma os animais em membros da família, impulsionando inovação industrial, cuidados com a saúde (dos pets e tutores) e novos espaços urbanos/residenciais integrados.",
    "passos": [
      "1ª afirmativa (V): os fragmentos mostram que construtoras e o mercado pet identificaram na humanização uma forte tendência de negócios, inovação e crescimento mesmo diante de crises.",
      "2ª afirmativa (V): tratar pets como parte da família envolve cuidados ampliados com sua saúde e bem-estar, o que também repercute na saúde e qualidade de vida dos tutores.",
      "3ª afirmativa (V): o destaque dado às construtoras que apostam em residenciais com 'espaço pet' evidencia como empreendimentos e bairros planejados incorporam áreas de convivência e socialização para animais e moradores.",
      "Todas as três afirmativas são verdadeiras: V – V – V (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Considera falsa a 1ª afirmativa, embora os fragmentos confirmem expressamente o crescimento e o aproveitamento dessa oportunidade pelo mercado.",
      "B": "Considera falsas a 1ª e a 3ª afirmativas, ignorando o crescimento econômico do setor e o investimento de construtoras em espaços pet.",
      "C": "Considera todas falsas, contrariando diretamente os fragmentos apresentados no enunciado.",
      "D": "Considera falsas a 2ª e a 3ª afirmativas, desconsiderando a relação com saúde e com os novos espaços residenciais pet friendly."
    }
  },
  "2024_p1_q10": {
    "status": "verificada",
    "ideiaChave": "Determina-se a função afim f(t) = at + b a partir dos pontos (0; 24,3) e (5; 34,4) do gráfico, calcula-se f(8) para 2021 e subtrai-se esse valor do faturamento real de R$ 51,7 bilhões.",
    "passos": [
      "Leia os dois pontos extremos do segmento linear no gráfico: em t = 0 (2013), f(0) = 24,3; em t = 5 (2018), f(5) = 34,4.",
      "Calcule a taxa de variação (coeficiente angular): a = (34,4 - 24,3) / (5 - 0) = 10,1 / 5 = 2,02 bilhões por ano.",
      "Escreva a lei da função: f(t) = 2,02t + 24,3.",
      "Calcule o valor previsto para 2021 (t = 2021 - 2013 = 8): f(8) = 2,02 × 8 + 24,3 = 16,16 + 24,3 = 40,46 bilhões.",
      "Calcule a diferença entre o faturamento real de 2021 e o previsto: 51,7 - 40,46 = 11,24 bilhões (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "13,26 decorre de usar t = 7 (2020) em vez de t = 8 (2021), obtendo f(7) = 38,44 e fazendo 51,7 - 38,44 = 13,26.",
      "C": "38,44 corresponde ao valor f(7) (faturamento projetado para 2020), e não à diferença pedida para 2021.",
      "D": "40,46 corresponde ao valor projetado f(8) para 2021, faltando subtrair esse valor de 51,7 bilhões.",
      "E": "41,90 não corresponde nem ao valor projetado nem à diferença entre o faturamento real e o projetado."
    }
  },
  "2024_p1_q11": {
    "status": "verificada",
    "ideiaChave": "Monta-se um sistema linear com os gastos mensais do gráfico (cães R$ 339, gatos R$ 197 e pássaros R$ 8), o total de 13 animais e a relação g = 2c.",
    "passos": [
      "Extraia do gráfico o gasto médio mensal por animal: cão = R$ 339,00; gato = R$ 197,00; pássaro = R$ 8,00.",
      "Monte as equações chamando de c, g e p as quantidades de cães, gatos e pássaros: (1) c + g + p = 13; (2) g = 2c; (3) 339c + 197g + 8p = 2 231.",
      "Substitua g = 2c em (1) para isolar p: c + 2c + p = 13, logo p = 13 - 3c.",
      "Substitua g = 2c e p = 13 - 3c em (3): 339c + 197(2c) + 8(13 - 3c) = 2 231 => 339c + 394c + 104 - 24c = 2 231 => 709c = 2 127 => c = 3.",
      "Como o número de gatos é o dobro do de cães, g = 2 × 3 = 6 gatos (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Se g = 2, então c = 1 e p = 10, gerando gasto de 1×339 + 2×197 + 10×8 = R$ 813,00 (diferente de R$ 2 231,00).",
      "B": "Se g = 4, então c = 2 e p = 7, gerando gasto de 2×339 + 4×197 + 7×8 = R$ 1 522,00.",
      "D": "Se g = 8, então c = 4 e p = 1, gerando gasto de 4×339 + 8×197 + 1×8 = R$ 2 940,00.",
      "E": "Se g = 10, então c = 5, o que já soma 15 animais (ultrapassando o total de 13)."
    }
  },
  "2024_p1_q12": {
    "status": "verificada",
    "ideiaChave": "Os três setores clássicos da economia dividem-se em primário (extração de matérias-primas e agropecuária), secundário (indústria e transformação) e terciário (comércio e serviços).",
    "passos": [
      "1ª lacuna: indústria de remédios e fabricação de produtos (sanitários, arranhadores, brinquedos) são atividades industriais de transformação -> setor SECUNDÁRIO.",
      "2ª lacuna: extração de matéria-prima para a fabricação -> setor PRIMÁRIO.",
      "3ª lacuna: clínicas, hospitais veterinários, agrolojas e lojas de conveniência são prestação de serviços e comércio -> setor TERCIÁRIO.",
      "A sequência correta é secundário – primário – terciário (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Troca secundário por terciário na primeira lacuna e terciário por secundário na última.",
      "C": "Atribui a extração de matéria-prima ao setor terciário e os serviços/comércio ao setor primário.",
      "D": "Inverte o setor primário com o secundário nas duas primeiras lacunas.",
      "E": "Inverte completamente os setores: chama indústria de terciário, extração de secundário e serviços de primário."
    }
  },
  "2024_p1_q13": {
    "status": "verificada",
    "ideiaChave": "Ligações covalentes ocorrem entre ametais (compartilhamento de elétrons), enquanto a ligação iônica ocorre caracteristicamente entre metal e ametal, como no cloreto de ferro III (FeCl3).",
    "passos": [
      "Verifique a classificação dos elementos em cada composto citado nas alternativas.",
      "SeO2 (selênio + oxigênio), N2 (nitrogênio + nitrogênio), O2 (oxigênio + oxigênio) e F2 (flúor + flúor) são formados exclusivamente por ametais, estabelecendo ligações covalentes.",
      "FeCl3 (cloreto de ferro III) é um sal inorgânico formado por um metal (ferro, Fe) e um ametal (cloro, Cl), sendo classificado no ensino médio como composto de ligação iônica.",
      "Como a questão pede o composto que NÃO possui ligação covalente (EXCETO), a resposta correta é a alternativa C."
    ],
    "alternativasErradas": {
      "A": "O dióxido de selênio (SeO2) é formado por dois ametais (Se e O), unidos por ligações covalentes.",
      "B": "O gás nitrogênio (N2) é uma substância simples formada por átomos de ametal unidos por ligação covalente tripla.",
      "D": "O gás oxigênio (O2) é formado por átomos de ametal unidos por ligação covalente dupla.",
      "E": "O gás flúor (F2) é formado por átomos de ametal unidos por ligação covalente simples."
    }
  },
  "2024_p1_q14": {
    "status": "verificada",
    "ideiaChave": "Comparando as duas pirâmides, a base da dieta canina é composta por carnes (proteínas), enquanto a humana tem base em carboidratos (amido e açúcar), e em ambas os óleos/gorduras ficam no topo em menor proporção.",
    "passos": [
      "Analise a figura I (cães): base de carnes (maior proporção), seguida por vegetais e frutas, e no topo grãos e óleos.",
      "Analise a figura II (humanos): base de amido e açúcar, seguida por vegetais e frutas, depois proteínas, e no topo gorduras.",
      "Afirmativa I (Incorreta): como as proporções recomendadas são bem diferentes (especialmente na base), a dieta humana não corresponde à dieta adequada para cães.",
      "Afirmativa II (Correta): na pirâmide dos cães, as carnes/proteínas ocupam a base (maior volume), enquanto nos humanos ocupam o terceiro nível; logo, cães precisam de dieta proporcionalmente mais rica em proteínas.",
      "Afirmativa III (Incorreta): em ambas as pirâmides, óleos e gorduras estão no topo (menor quantidade), e não em quantidade equivalente às proteínas.",
      "Portanto, apenas a afirmativa II está correta (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Considera correta apenas a afirmativa I, que contradiz as diferenças evidentes entre as bases das duas pirâmides.",
      "C": "Inclui as afirmativas I e III, ambas incorretas segundo os gráficos apresentados.",
      "D": "Inclui indevidamente a afirmativa III, pois óleos e gorduras aparecem no topo (menor consumo) em ambas as pirâmides.",
      "E": "Considera todas corretas, ignorando os erros das afirmativas I e III."
    }
  },
  "2024_p1_q15": {
    "status": "verificada",
    "ideiaChave": "Na pirâmide alimentar humana, os quatro níveis (da base ao topo) correspondem, respectivamente, a carboidratos, fibras (hortaliças e frutas), proteínas e lipídeos.",
    "passos": [
      "Base (arroz, macarrão, pão / amido e açúcar): alimentos energéticos fontes de CARBOIDRATOS.",
      "2º andar (hortaliças e frutas): fontes importantes de FIBRAS (além de vitaminas e sais minerais).",
      "3º andar (carnes, ovos, leite): alimentos construtores ricos em PROTEÍNAS.",
      "Topo (manteiga, nata / gorduras): alimentos ricos em LIPÍDEOS, que devem ser consumidos em pequenas quantidades.",
      "A sequência correta é carboidratos – fibras – proteínas – lipídeos (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Inverte proteínas e lipídeos nos dois últimos andares da pirâmide.",
      "C": "Inverte carboidratos e fibras nos dois primeiros andares da pirâmide.",
      "D": "Mistura grupos incorretamente (ex.: coloca proteínas na base e no 2º andar e restringe manteiga/nata a 'açúcar').",
      "E": "Classifica carnes, ovos e leite como lipídeos e manteiga/nata como açúcar."
    }
  },
  "2024_p1_q16": {
    "status": "verificada",
    "ideiaChave": "Todas as três etapas envolvem variação de número de oxidação (oxirredução), mas na etapa 3 o alumínio metálico (Al0 -> Al3+) sofre oxidação e atua como agente redutor, não como agente oxidante.",
    "passos": [
      "Analise a etapa 1: FeCr2O4 (cromita) reage com Na2CO3 e O2, gerando Na2CrO4 (cromato de sódio), Fe2O3 (óxido de ferro III) e CO2 (gás carbônico). Há variação de Nox (Fe: +2 -> +3; Cr: +3 -> +6; O2: 0 -> -2). Logo, a afirmativa I é verdadeira.",
      "Analise a etapa 2: no Na2CrO4 o cromo tem Nox +6 e passa para +3 no Cr2O3 (óxido de cromo III), ou seja, sofre redução usando carbono (que oxida de 0 para +2/+4). Logo, a afirmativa II é verdadeira.",
      "Analise a etapa 3: Cr2O3 + 2Al -> Al2O3 + 2Cr. O cromo reduz (+3 -> 0) e o alumínio oxida (0 -> +3). Quem sofre oxidação é o agente REDUTOR, e não o agente oxidante. Logo, a afirmativa III é falsa.",
      "Analise a afirmativa IV: como há variação de Nox em todas as três etapas, todas são reações de oxirredução. Verdadeira.",
      "Estão corretas apenas I, II e IV (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Omite as afirmativas II e IV, que também estão corretas.",
      "B": "Marca como correta justamente a única afirmativa incorreta (III), pois o alumínio é agente redutor.",
      "C": "Omite a afirmativa I, que descreve fielmente os reagentes e produtos da etapa 1.",
      "E": "Inclui indevidamente a afirmativa III, confundindo agente redutor com agente oxidante."
    }
  },
  "2024_p1_q17": {
    "status": "verificada",
    "ideiaChave": "Em um lançamento horizontal, o tempo de queda depende apenas do desnível vertical (h = 0,50 m) e da aceleração da gravidade (g = 9,81 m/s²), pela equação h = g·t²/2.",
    "passos": [
      "Leia na figura a diferença de altura entre as prateleiras P3 e P2: h = 50 cm = 0,50 m.",
      "Como o gato pula na horizontal, a componente vertical da velocidade inicial é nula (v0y = 0).",
      "Aplique a equação da queda livre: h = (1/2) · g · t² => 0,50 = (1/2) · 9,81 · t².",
      "Isole t²: t² = (2 × 0,50) / 9,81 = 1 / 9,81 ≈ 0,1019 s².",
      "Extraia a raiz quadrada: t = √0,1019 ≈ 0,319 s ≈ 0,32 s (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "0,10 s corresponde aproximadamente ao valor de t² (0,1019), esquecendo de extrair a raiz quadrada.",
      "B": "0,23 s resulta de esquecer o fator 2 na fórmula (calculando √(0,50 / 9,81) ≈ 0,226 s).",
      "D": "0,64 s equivale ao dobro do tempo de queda (2 × 0,32 s).",
      "E": "0,84 s não condiz com a queda de 0,50 m sob g = 9,81 m/s²."
    }
  },
  "2024_p1_q18": {
    "status": "verificada",
    "ideiaChave": "O trabalho realizado pela força gravitacional (Terra) durante a queda de P3 para P2 depende apenas da massa, da gravidade e do desnível vertical: W = m · g · h.",
    "passos": [
      "Reúna os dados: massa do gato m = 3,20 kg; aceleração da gravidade g = 9,81 m/s²; desnível vertical entre P3 e P2 h = 50 cm = 0,50 m.",
      "Como o deslocamento vertical ocorre no mesmo sentido da força peso (para baixo), o trabalho realizado pela Terra é positivo e dado por W = m · g · h.",
      "Calcule: W = 3,20 × 9,81 × 0,50 = 1,60 × 9,81 = 15,696 J ≈ 15,70 J.",
      "Portanto, a alternativa correta é a B."
    ],
    "alternativasErradas": {
      "A": "9,81 J corresponde apenas ao valor numérico de g, desconsiderando a massa e a altura.",
      "C": "25,51 J resulta de erro aritmético na multiplicação dos fatores.",
      "D": "31,39 J equivale a m · g = 3,20 × 9,81 (o peso do gato em newtons, ou trabalho para 1,0 m de queda), esquecendo de multiplicar por 0,50 m.",
      "E": "41,20 J não corresponde ao produto m · g · h para um desnível de 0,50 m."
    }
  },
  "2024_p1_q19": {
    "status": "verificada",
    "ideiaChave": "Pelo teorema do impulso (F_m · Δt = m · Δv) combinado com a 3ª Lei de Newton, o módulo da força horizontal média que o gato exerce sobre a prateleira é igual ao da força que a prateleira exerce sobre o gato.",
    "passos": [
      "Identifique os dados: massa do gato m = 3,20 kg (da questão anterior, 'com as mesmas hipóteses'), velocidade inicial v0 = 0, velocidade final horizontal v = 3,40 m/s e tempo de impulso Δt = 0,50 s.",
      "Pelo teorema do impulso, o módulo da força horizontal média resultante sobre o gato é: F_m = (m · Δv) / Δt.",
      "Substitua os valores: F_m = (3,20 × 3,40) / 0,50 = 10,88 / 0,50 = 21,76 N.",
      "Pela 3ª Lei de Newton (ação e reação), a força exercida pelo gato sobre a prateleira tem o mesmo módulo da força exercida pela prateleira sobre o gato: 21,76 N (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "2,18 N resulta de erro de casa decimal ao dividir por 5 em vez de 0,50.",
      "B": "6,80 N corresponde apenas à aceleração média a = Δv / Δt = 3,40 / 0,50 = 6,80 m/s², esquecendo de multiplicar pela massa.",
      "C": "10,88 N corresponde à variação da quantidade de movimento (m · Δv = 3,20 × 3,40), esquecendo de dividir por Δt = 0,50 s.",
      "D": "18,50 N não corresponde ao cálculo correto de (m · Δv) / Δt."
    }
  },
  "2024_p1_q20": {
    "status": "verificada",
    "ideiaChave": "A interação gravitacional é sempre atrativa, nunca se anula no ponto mais alto do salto e forma um par ação-reação de módulos iguais entre o gato e a Terra.",
    "passos": [
      "Afirmativa I (Incorreta): a força gravitacional entre massas é sempre atrativa, independentemente de o gato estar subindo (P2 para P3) ou descendo (P3 para P2).",
      "Afirmativa II (Correta): pela 3ª Lei de Newton, a força que a Terra exerce sobre o gato e a força que o gato exerce sobre a Terra formam um par ação-reação, tendo módulos iguais, mesma direção e sentidos opostos.",
      "Afirmativa III (Incorreta): no ponto mais alto da trajetória, o que se anula é a componente vertical da velocidade, mas a força gravitacional (peso) continua atuando normalmente com valor P = m · g.",
      "Portanto, apenas a afirmativa II está correta (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Considera correta a afirmativa I, que afirma erroneamente que a gravidade se torna repulsiva na subida.",
      "C": "Considera correta a afirmativa III, confundindo velocidade vertical nula no topo com força gravitacional nula.",
      "D": "Inclui indevidamente a afirmativa III, que confunde velocidade com força no ponto mais alto.",
      "E": "Considera todas corretas, ignorando os erros conceituais das afirmativas I e III."
    }
  },
  "2024_p1_q21": {
    "status": "verificada",
    "ideiaChave": "Usando a forma canônica da função quadrática f(t) = a(t - t_v)² + y_v com o vértice (0,65; 605/8) e a raiz (0,1; 0), determina-se a = -250 e expande-se o polinômio.",
    "passos": [
      "Extraia do gráfico as coordenadas do vértice V = (0,65; 605/8) e da raiz à esquerda t1 = 0,1.",
      "Escreva a função na forma canônica: f(t) = a(t - 0,65)² + 605/8.",
      "Substitua o ponto (0,1; 0): 0 = a(0,1 - 0,65)² + 605/8 => a(-0,55)² = -605/8.",
      "Como 0,55 = 11/20, temos (0,55)² = 121/400. Assim, a = -(605/8) × (400/121) = -5 × 50 = -250.",
      "Pela simetria, a outra raiz é t2 = 2(0,65) - 0,1 = 1,2. Usando a forma fatorada: f(t) = -250(t - 0,1)(t - 1,2) = -250(t² - 1,3t + 0,12) = -250t² + 325t - 30 (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Apresenta coeficiente a = -302,5 incorreto e sinais errados para os termos linear e independente (daria vértice em t negativo).",
      "B": "Apresenta coeficiente a = -302,5 incorreto, o que não satisfaz f(0,65) = 605/8 com raiz em 0,1.",
      "C": "Inverte os sinais dos termos +325t e -30, o que deslocaria o vértice para t_v = -0,65 (negativo).",
      "E": "Corresponde apenas à forma normalizada com a = -1, omitindo a multiplicação pelo fator de escala 250."
    }
  },
  "2024_p1_q22": {
    "status": "verificada",
    "ideiaChave": "Trata-se de um texto literário ficcional em formato de carta escrito por José Jorge Letria para homenagear gatos famosos; por isso, não tem como propósito um diálogo efetivo entre Paul Klee e seus gatos, mas sim ampliar sentidos literários.",
    "passos": [
      "Analise a afirmativa I: embora o texto use vocativo e assinatura (estrutura de carta), ele é uma ficção criada por José Jorge Letria em um livro literário; não tem o propósito comunicativo de estabelecer um diálogo real entre o pintor e seus gatos (que nem sequer leem/respondem). Logo, I está incorreta.",
      "Analise a afirmativa II: o enunciado confirma que o livro 'Amados Gatos' ficcionaliza histórias de figuras célebres e seus felinos, prestando-lhes homenagem, o que se evidencia na carta. Correta.",
      "Analise a afirmativa III: a circulação desse texto com estrutura epistolar dentro de uma obra literária amplia suas possibilidades de sentido (efeito estético, ficcional e poético). Correta.",
      "Portanto, estão corretas apenas II e III (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Considera correta apenas a afirmativa I, confundindo a encenação epistolar interna com o propósito comunicativo real do texto literário.",
      "B": "Exclui a afirmativa III, que destaca corretamente a ampliação de sentidos proporcionada pelo contexto literário do livro.",
      "C": "Inclui indevidamente a afirmativa I e exclui a III.",
      "E": "Inclui indevidamente a afirmativa I."
    }
  },
  "2024_p1_q23": {
    "status": "verificada",
    "ideiaChave": "O emprego de 'vosso' e 'vos' no texto de um autor português exemplifica a variação linguística geográfica (diatópica) entre o português europeu e o português brasileiro, fenômeno que também ocorre dentro de um mesmo país.",
    "passos": [
      "Reconheça o tipo de variação descrito no enunciado: português europeu (Portugal) versus português brasileiro (Brasil) — trata-se de variação geográfica (diatópica).",
      "Avalie a alternativa E: afirma corretamente que o uso de 'vosso' e 'vos' indica uma variação que pode ocorrer dentro de um mesmo país e que, nesse caso, decorre da distância geográfica entre Brasil e Portugal.",
      "Descarte as demais alternativas, que contêm preconceito linguístico (B), erro factual sobre exclusividade da norma culta (A), erro sobre exigência de formalidade (C) ou rotulação equivocada de uso padrão do PE como 'erro' (D)."
    ],
    "alternativasErradas": {
      "A": "Incorreta: a adequação ao padrão culto não é exclusividade do português europeu, existindo também no português brasileiro.",
      "B": "Incorreta: reproduz preconceito linguístico ao atribuir a variação a diferenças socioeconômicas entre países, em vez de variação geográfica.",
      "C": "Incorreta: no português europeu, o uso de 'vosso' e 'vos' (combinados com 'vocês') é comum na variedade regional e não decorre necessariamente de exigência de registro formal.",
      "D": "Incorreta: no português europeu, combinar o pronome sujeito 'vocês' com os pronomes 'vos' e 'vosso' é uso corrente e aceito, não constituindo erro."
    }
  },
  "2024_p1_q24": {
    "status": "verificada",
    "ideiaChave": "O texto exalta a fidelidade dos gatos ao longo da vida atribulada do pintor, personificando-os com traços humanos e elevando-os, em seguida, ao plano do sagrado e divino.",
    "passos": [
      "1ª afirmativa (V): em 'Vocês acompanharam-me nas horas de sofrimento... mas também naquelas que me deram a ilusão da felicidade', o verbo 'acompanharam' valoriza positivamente a constância dos gatos.",
      "2ª afirmativa (F): em 'no meu atribulado percurso como pintor' (l. 04), o adjetivo 'atribulado' qualifica a trajetória de vida/arte de Paul Klee, e não a relação dele com os gatos.",
      "3ª afirmativa (V): adjetivos de caráter humano como 'meigo', 'matreiro' e 'terno' personificam os gatos, aproximando-os afetivamente dos humanos em relação de simetria.",
      "4ª afirmativa (V): ao usar 'toque do sagrado' e 'seres divinos', o texto desloca os gatos de uma posição de paridade para uma posição de superioridade espiritual diante do pintor.",
      "A sequência correta é V – F – V – V (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Classifica erroneamente a 1ª afirmativa como falsa, ignorando o tom de gratidão associado ao verbo 'acompanharam'.",
      "C": "Classifica a 2ª como verdadeira (confundindo o referente de 'atribulado') e a 3ª como falsa.",
      "D": "Classifica a 3ª e a 4ª como falsas, desconsiderando a personificação e a sacralização dos gatos no texto.",
      "E": "Classifica a 1ª e a 4ª como falsas e a 2ª como verdadeira."
    }
  },
  "2024_p1_q25": {
    "status": "verificada",
    "ideiaChave": "O advérbio 'sempre' indica tempo/frequência constante (em todo momento), não podendo ser substituído por 'muito' (intensidade) sem alteração de sentido.",
    "passos": [
      "Afirmativa I (Correta): nas linhas 22-23 ('sempre dedicado, sempre presente, sempre terno e atento'), a repetição anafórica de 'sempre' enfatiza/gradua a frequência constante com que Bimbo manifesta essas qualidades.",
      "Afirmativa II (Incorreta): embora 'sempre' modifique o adjetivo 'dedicado', ele exprime frequência/tempo ('em todos os momentos'), enquanto 'muito' exprime intensidade; a troca altera o sentido.",
      "Afirmativa III (Correta): nas linhas 24 ('sempre vislumbrei'), 30 ('sempre que me diziam') e 43 ('tentou sempre estar'), 'sempre' desempenha valor temporal, situando o tempo/frequência dos fatos.",
      "Estão corretas apenas I e III (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Exclui a afirmativa III, ignorando o valor temporal de 'sempre' nas linhas 24, 30 e 43.",
      "B": "Considera correta apenas a afirmativa II, que confunde advérbio de tempo/frequência com advérbio de intensidade.",
      "D": "Inclui a afirmativa II (incorreta) e exclui a I (correta).",
      "E": "Inclui indevidamente a afirmativa II."
    }
  },
  "2024_p1_q26": {
    "status": "verificada",
    "ideiaChave": "Os marcadores 'primeiro', 'depois' e 'por fim' ordenam cronologicamente os três gatos ao longo das fases da vida de Paul Klee, expressando sequencialidade.",
    "passos": [
      "Observe o trecho das linhas 15 a 20: 'Primeiro, o meu querido Nuggi... ainda nos anos da juventude; depois, Fritzy... nos tempos mais intensos da criação pictórica; por fim, Bimbo... já nos anos da doença'.",
      "Note que esses articuladores organizam os eventos e personagens em ordem sucessiva no tempo (juventude -> maturidade artística -> velhice/doença).",
      "Portanto, indicam sequencialidade (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Recorrência indica repetição periódica de um mesmo fato, e não a ordenação de etapas sucessivas.",
      "C": "Oposição indica contraste ou adversidade (como 'mas', 'porém'), ausente nesses marcadores.",
      "D": "Simultaneidade indica fatos que ocorrem ao mesmo tempo (como 'enquanto'), ao contrário da sucessão temporal apresentada.",
      "E": "Refutação indica contestação de um argumento, sem relação com a enumeração cronológica feita no texto."
    }
  },
  "2024_p1_q27": {
    "status": "verificada",
    "ideiaChave": "Práticas alimentares no Brasil colonial (século XVI) descritas por cronistas europeus na obra de Sheila Moura Hue: contrastes culturais entre o paladar indígena e o português.",
    "passos": [
      "I (V): Segundo os relatos quinhentistas reunidos por Sheila Moura Hue, a carne de macaco era apreciada pelos indígenas, enquanto os europeus recorriam a ela sobretudo durante expedições nas matas.",
      "II (F): Não há registro de que os indígenas rejeitassem a carne de porco por considerá-lo 'animal sujo'; pelo contrário, o porco e o queixada/cateto faziam parte do convívio e da alimentação colonial.",
      "III (V): As formigas (especialmente tanajuras/içás) eram amplamente apreciadas tanto por indígenas quanto por colonos portugueses.",
      "IV (V): Conforme os relatos citados pela fonte, a carne de tartaruga era valorizada como iguaria pelos portugueses, mas evitada por determinados grupos indígenas por considerá-la indigesta.",
      "Estão corretas apenas I, III e IV (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Omite as afirmativas III e IV, consideradas corretas pela banca com base na fonte.",
      "B": "Omite as afirmativas I e IV.",
      "C": "Inclui a afirmativa falsa II e omite I e III.",
      "E": "Inclui a afirmativa falsa II sobre a rejeição indígena à carne de porco."
    },
    "aviso": "Ressalva histórica: as afirmativas I e IV apoiam-se em relatos específicos de cronistas do século XVI citados na obra de Sheila Moura Hue; em outras regiões do Brasil (como na Amazônia), quelônios sempre foram amplamente consumidos por povos indígenas."
  },
  "2024_p1_q28": {
    "status": "verificada",
    "ideiaChave": "No processo de domesticação iniciado no Neolítico, o auroque (Bos primigenius) originou os bovinos domésticos usados para carne, leite e couro, enquanto lobos não foram domesticados para tração/transporte e abelhas não foram domesticadas no Neolítico para polinização.",
    "passos": [
      "Afirmativa I (Incorreta): lobos (ancestrais dos cães) foram domesticados inicialmente para auxílio na caça, guarda e companhia, e não por serem aptos para transporte e atividades de tração agrícola.",
      "Afirmativa II (Incorreta): a criação de abelhas (apicultura) visava inicialmente à obtenção de mel e cera; o uso planejado de abelhas domesticadas para polinização agrícola é muito posterior à Revolução do Neolítico.",
      "Afirmativa III (Correta): o auroque (Bos primigenius) é o ancestral selvagem dos bovinos atuais, domesticado para fornecer carne, leite, couro (e tração).",
      "Portanto, apenas a afirmativa III está correta (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Considera correta apenas a afirmativa I, atribuindo erroneamente aos lobos função típica de bovinos e equinos.",
      "B": "Considera correta apenas a afirmativa II, anacrônica em relação ao papel das abelhas no Neolítico.",
      "D": "Combina exatamente as duas afirmativas incorretas (I e II).",
      "E": "Considera todas corretas, ignorando os erros históricos das afirmativas I e II."
    }
  },
  "2024_p1_q29": {
    "status": "verificada",
    "ideiaChave": "No período colonial, tanto indígenas quanto europeus comercializavam pássaros vivos e suas penas, além de consumirem aves silvestres, desmentindo a visão idealizada de que os indígenas não exploravam ou comercializavam esses animais.",
    "passos": [
      "1ª afirmativa (F): contradiz o próprio enunciado, que afirma que pássaros eram apreciados e comercializados como animais domésticos e destinados a outros usos além da subsistência.",
      "2ª afirmativa (V): no escambo colonial, indígenas e europeus comercializavam intensamente aves vivas (como papagaios e araras) e suas penas para adorno.",
      "3ª afirmativa (V): além do uso como animais de estimação e da arte plumária, pássaros silvestres também faziam parte da alimentação, apesar da carne mais dura.",
      "4ª afirmativa (F): a exploração de aves (caça, domesticação, uso de penas e comércio) era prática comum entre os indígenas, refutando a ideia de que não eram explorados.",
      "A sequência correta é F – V – V – F (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Classifica a 1ª e a 4ª como verdadeiras e a 3ª como falsa, contrariando o enunciado e os registros históricos do período colonial.",
      "C": "Classifica a 2ª e a 3ª como falsas e a 4ª como verdadeira.",
      "D": "Classifica a 1ª e a 4ª como verdadeiras e a 2ª como falsa, negando o comércio de pássaros citado no próprio texto-base.",
      "E": "Classifica a 1ª como verdadeira e a 3ª como falsa."
    }
  },
  "2024_p1_q30": {
    "status": "verificada",
    "ideiaChave": "No Arcadismo, era convenção adotar pseudônimos pastoris clássicos; no soneto de Bocage, a amada recebe o nome 'Marília', o mesmo usado por Tomás Antônio Gonzaga em Marília de Dirceu.",
    "passos": [
      "Identifique o movimento literário (Arcadismo) e os elementos do soneto de Bocage: cenário pastoril/bucólico (flautas dos pastores, Tejo, flores, rouxinol, abelhinha) e a musa Marília.",
      "Avalie a alternativa A: tanto Bocage (Arcadismo português) quanto Tomás Antônio Gonzaga (Arcadismo brasileiro, em 'Marília de Dirceu') utilizam o pseudônimo poético 'Marília' para a musa inspiradora. Correta.",
      "Verifique os erros das demais: conflito corpo/alma é traço barroco (B); a simples presença de animais é bucolismo, não antropomorfização geral (C); o poema não trata de perda da inocência de Marília (D); e a hipérbole final refere-se à dor da ausência da amada, não ao bucolismo (E)."
    ],
    "alternativasErradas": {
      "B": "Descreve um conflito dualista (corpo versus alma) característico do Barroco, e não deste soneto árcade.",
      "C": "Atribui incorretamente antropomorfização à mera presença de borboletas, abelhas e rouxinóis, que na verdade compõem o cenário bucólico (locus amoenus).",
      "D": "Distorce o desfecho do poema: o eu lírico não lamenta a perda da inocência de Marília, mas afirma que a beleza da natureza lhe causaria tristeza se não pudesse vê-la.",
      "E": "Erra ao dizer que o eu lírico usa hipérboles para retratar o bucolismo; o Arcadismo valoriza a sobriedade na paisagem, e a hipérbole final ('Mais tristeza que a morte') expressa o sentimento pela ausência da amada."
    }
  },
  "2024_p1_q31": {
    "status": "verificada",
    "ideiaChave": "Entre as cinco figuras, I é uma bactéria (célula procarionte), II e IV são células eucariontes, e III (vírus envelopado) e V (bacteriófago) são partículas virais acelulares.",
    "passos": [
      "Identifique cada estrutura: I = bactéria (procarionte, sem núcleo delimitado, com flagelos); II = célula animal (eucarionte, com núcleo e organelas membranosas); III = vírus envelopado (acelular); IV = célula animal secretora/epitelial (eucarionte, com núcleo e organelas); V = bacteriófago (vírus, acelular).",
      "1ª afirmativa (F): III não é uma célula, mas uma partícula viral.",
      "2ª afirmativa (F): apenas I é célula procarionte; III é um vírus (acelular).",
      "3ª afirmativa (V): tanto III (vírus envelopado) quanto V (bacteriófago) são partículas virais.",
      "4ª afirmativa (F): além da figura IV, a figura II também representa uma célula eucarionte.",
      "A sequência correta é F – F – V – F (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Classifica erroneamente a figura III como célula procarionte e nega que III e V sejam vírus.",
      "C": "Considera III uma célula e nega que II seja eucarionte e que III e V sejam partículas virais.",
      "D": "Classifica III simultaneamente como célula procarionte e partícula viral, o que é contraditório.",
      "E": "Nega que III e V sejam vírus e afirma que apenas IV é eucarionte (ignorando II)."
    }
  },
  "2024_p1_q32": {
    "status": "verificada",
    "ideiaChave": "Na Carta de Pero Vaz de Caminha, evidencia-se o jogo semântico com 'vergonha', a visão eurocêntrica que inferioriza os indígenas ao compará-los a animais e o projeto de conversão cristã (catequese), sem tratá-los como pecadores a expulsar.",
    "passos": [
      "Afirmativa I (Correta): no primeiro trecho, 'sua vergonha – que ela não tinha!' usa 'vergonha' no sentido de genitália feminina e, logo depois, 'provocaria vergonha' usa o termo no sentido de constrangimento/pudor.",
      "Afirmativa II (Incorreta): Caminha descreve os indígenas como pessoas de 'tal inocência', e não como pecadores que deveriam ser expulsos.",
      "Afirmativa III (Correta): no segundo trecho, chamá-los de 'gente bestial' e compará-los a 'aves ou animais' revela o olhar eurocêntrico que inferioriza o indígena para justificar a subordinação ao colonizador.",
      "Afirmativa IV (Correta): no terceiro trecho, Caminha recomenda ao rei cuidar da 'salvação deles' pela conversão à fé católica, antecipando a catequese jesuítica.",
      "Estão corretas apenas I, III e IV (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Omite as afirmativas III e IV, claramente sustentadas pelo segundo e terceiro fragmentos.",
      "B": "Omite a afirmativa III, ignorando a inferiorização expressa pela comparação com aves e animais.",
      "C": "Inclui a afirmativa II (falsa) e omite I e IV (verdadeiras).",
      "D": "Inclui a afirmativa II (falsa), pois Caminha destaca a inocência indígena, não a expulsão de pecadores."
    }
  },
  "2024_p1_q33": {
    "status": "verificada",
    "ideiaChave": "A chegada dos europeus à América promoveu profundas mudanças ecológicas (Troca Colombiana), com destaque para a expansão do gado bovino, a reintrodução dos cavalos e a introdução acidental dos ratos.",
    "passos": [
      "Afirmativa I (Correta): embora os porcos tenham sido trazidos em grande número, o gado vacum (bovino) ganhou enorme destaque econômico e ecológico na América por transformar pastagens (celulose) em carne e fornecer leite, couro e força de tração.",
      "Afirmativa II (Correta): os equinos haviam se extinguido nas Américas há cerca de 8 a 10 mil anos; reintroduzidos pelos europeus no final do século XV, causaram temor inicial mas logo foram adotados por diversos povos indígenas.",
      "Afirmativa III (Correta): ratos europeus chegaram de forma não intencional nos navios e proliferaram rapidamente no Novo Mundo, mesmo combatidos pelos humanos.",
      "Todas as afirmativas (I, II e III) estão corretas (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Exclui as afirmativas II e III, ambas historicamente corretas.",
      "B": "Exclui as afirmativas I e III, ambas corretas.",
      "C": "Exclui a afirmativa II, ignorando a reintrodução do cavalo e sua apropriação pelos indígenas.",
      "D": "Exclui a afirmativa I, ignorando o papel central do gado vacum na colonização americana."
    }
  },
  "2024_p1_q34": {
    "status": "verificada",
    "ideiaChave": "O daguerreótipo consolidou a fotografia em 1839 e Muybridge (1878) usou câmeras fotográficas em sequência para estudo científico, muito antes do cinematógrafo dos irmãos Lumière (1895), enquanto a câmera escura já existia séculos antes de Daguerre.",
    "passos": [
      "1ª afirmativa (V): em 1839, Louis Daguerre apresentou o daguerreótipo, processo fotográfico em placas metálicas fotossensíveis que se popularizou rapidamente.",
      "2ª afirmativa (V): a sequência 'O cavalo em movimento' (1878), de Muybridge, foi produzida para investigar cientificamente o galope equino, evidenciando o uso documental/científico da fotografia.",
      "3ª afirmativa (F): a câmera escura já era conhecida desde a Antiguidade e amplamente utilizada por artistas do Renascimento, séculos antes de Daguerre.",
      "4ª afirmativa (F): Muybridge fotografou o cavalo em 1878 com uma bateria de câmeras fotográficas acionadas em sequência; o cinematógrafo dos irmãos Lumière só foi inventado em 1895.",
      "A sequência correta é V – V – F – F (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Nega os fatos históricos corretos sobre o daguerreótipo e Muybridge e afirma erroneamente que a câmera escura só surgiu com Daguerre.",
      "C": "Classifica a 4ª afirmativa como verdadeira, cometendo anacronismo ao ligar Muybridge (1878) aos irmãos Lumière (1895).",
      "D": "Nega a consolidação pelo daguerreótipo em 1839 e atribui a invenção da câmera escura a Daguerre.",
      "E": "Classifica a 2ª como falsa e a 3ª e 4ª como verdadeiras."
    }
  },
  "2024_p1_q35": {
    "status": "verificada",
    "ideiaChave": "Na década de 1920, durante o período oficialmente amador do futebol brasileiro, o pagamento do 'bicho' (como animais dados por comerciantes torcedores do Vasco) era uma estratégia dos financiadores para recompensar e manter os atletas no clube.",
    "passos": [
      "Releia o relato de Franco Júnior: nos anos 1920, o futebol era oficialmente amador, mas comerciantes portugueses ligados ao Vasco premiavam os jogadores com animais ('bicho') conforme a importância das vitórias.",
      "Relacione essa prática ao contexto: sem salários formalizados pela profissionalização, tais gratificações serviam como estratégia dos financiadores para incentivar e reter os atletas no clube (prática conhecida como 'profissionalismo marrom').",
      "Conclua que a alternativa D sintetiza corretamente o contexto descrito."
    ],
    "alternativasErradas": {
      "A": "Incorreta: o texto não indica que todos os atletas fossem obrigados a permanecer ligados às suas equipes.",
      "B": "Incorreta: por ser oficialmente amador na década de 1920, o futebol não era a única forma de sustento dos jogadores.",
      "C": "Incorreta: o pagamento do 'bicho' ocorria de modo informal justamente porque o futebol ainda era oficialmente amador (a profissionalização só veio na década de 1930).",
      "E": "Incorreta: contradiz diretamente o relato, que descreve as premiações em animais oferecidas pelos financiadores."
    }
  },
  "2024_p1_q36": {
    "status": "verificada",
    "ideiaChave": "Os dados de crescimento expressivo (27% em 2021 e 16,4% em 2022) e o gráfico de forte vínculo afetivo com os pets mostram que o mercado pet está em expansão devido às transformações nas relações sociais, e não saturado nem movido por investimentos públicos.",
    "passos": [
      "Afirmativa I (Incorreta): o setor não está em processo de saturação; pelo contrário, cresceu 27% em 2021 e 16,4% em 2022 (chegando a R$ 60,2 bilhões), e 72% dos entrevistados afirmam que teriam mais pets se pudessem.",
      "Afirmativa II (Incorreta): nem o texto nem a pesquisa atribuem esse crescimento a investimentos das administrações públicas, mas sim ao consumo privado no varejo pet.",
      "Afirmativa III (Correta): o gráfico evidencia novas relações afetivas e sociais (80% dizem que o pet diminui estresse, 76% gastam o necessário para mantê-lo seguro e saudável, 72% consideram o pet sua melhor companhia), o que impulsiona a expansão do mercado.",
      "Portanto, apenas a afirmativa III está correta (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Considera correta apenas a afirmativa I, contradizendo os altos índices de crescimento e demanda apresentados.",
      "B": "Considera correta apenas a afirmativa II, que introduz uma causa (investimento público) sem respaldo no texto ou no gráfico.",
      "D": "Reúne justamente as duas afirmativas incorretas (I e II).",
      "E": "Inclui indevidamente a afirmativa I (saturação do mercado)."
    }
  },
  "2024_p1_q37": {
    "status": "verificada",
    "ideiaChave": "Os elementos obrigatórios (essenciais) de um mapa cartográfico convencional são título, legenda, escala, orientação (rosa dos ventos) e projeção cartográfica.",
    "passos": [
      "Relembre os elementos básicos indispensáveis para a leitura técnica de um mapa na Cartografia: título (tema/local), legenda (significado dos símbolos), escala (proporção), orientação (direção norte/rosa dos ventos) e projeção cartográfica (sistema de representação da superfície terrestre).",
      "Compare com as alternativas: apenas a alternativa D lista exatamente esses elementos obrigatórios.",
      "Descarte as demais, que misturam linhas climáticas/topográficas (isóbaras, isoietas, isotermas, curvas de nível), astros (cruzeiro do sul, estrela polar) ou distorções temáticas (anamorfismo)."
    ],
    "alternativasErradas": {
      "A": "Cita elementos da rede de coordenadas e divisão da Terra (hemisférios, paralelos e meridianos), e não o conjunto completo das partes obrigatórias de um mapa.",
      "B": "Cita isolinhas específicas de mapas climáticos/meteorológicos (isóbaras, isoietas, isotermas) e cromatismo, que não são obrigatórios em todo mapa.",
      "C": "Cita referências de orientação astronômica (Cruzeiro do Sul e Estrela Polar), que não são partes estruturais de um mapa.",
      "E": "Cita recursos específicos de mapas temáticos ou topográficos (anamorfismo, curvas de nível, isolinhas), que não são obrigatórios em qualquer mapa."
    }
  },
  "2024_p1_q38_espanhol": {
    "status": "verificada",
    "ideiaChave": "O texto destaca os benefícios físicos e mentais dos pets, a lei pioneira na Espanha que os reconhece como membros da família, o crescimento profissional de 90% de empregabilidade e o impacto de lares unipessoais e novas gerações.",
    "passos": [
      "1ª afirmativa (V): o 2º parágrafo afirma que animais reduzem cortisol e pressão arterial (saúde física) e reduzem solidão, aumentam apoio social e melhoram o ânimo (saúde mental).",
      "2ª afirmativa (F): o último parágrafo diz que o setor profissional tem crescimento exponencial e 90% de empregabilidade; o dado de 168 mil cães sem lar não caracteriza o setor como investimento de risco.",
      "3ª afirmativa (F): o 6º parágrafo afirma o contrário: a Espanha destaca-se por ser um dos países pioneiros em criar uma lei animal que reconhece os pets como membros de pleno direito da família.",
      "4ª afirmativa (V): o 3º parágrafo atribui o aumento de cães nas famílias espanholas ao crescimento de lares unipessoais e à mudança de mentalidade das novas gerações, mais afins a ter pets do que filhos.",
      "A sequência correta é V – F – F – V (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Inverte exatamente todas as respostas em relação às informações explícitas no texto.",
      "B": "Classifica a 3ª como verdadeira (contradizendo a lei pioneira espanhola) e a 4ª como falsa.",
      "C": "Classifica a 2ª como verdadeira (contradizendo os 90% de empregabilidade) e a 4ª como falsa.",
      "E": "Classifica a 1ª como falsa e a 2ª como verdadeira."
    }
  },
  "2024_p1_q39_espanhol": {
    "status": "verificada",
    "ideiaChave": "Segundo o professor Juan Benítez, a adoção bem-sucedida requer ambiente familiar adequado com hierarquia, socialização inclusive com outras espécies, experiências novas e positivas e acompanhamento da equipe veterinária.",
    "passos": [
      "Afirmativa I (Correta): o texto indica que o cão precisa viver em ambiente familiar adequado, ter um referente e lembrar que 'son animales que siguen una jerarquía'.",
      "Afirmativa II (Correta): o texto afirma que se deve expor o animal a 'experiencias nuevas y positivas para él'.",
      "Afirmativa III (Incorreta): o texto afirma exatamente o oposto — que o cão deve poder socializar com toda a família e 'con otras especies', sem restringir esse convívio.",
      "Afirmativa IV (Correta): o texto destaca como crucial 'el trabajo del equipo veterinario que ha atendido y controlado al animal en todo el proceso de adopción'.",
      "Estão corretas apenas I, II e IV (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Omite as afirmativas I e IV, ambas explicitamente confirmadas pelo texto.",
      "B": "Inclui a afirmativa III (que contraria o texto) e omite II e IV.",
      "C": "Inclui a afirmativa III (falsa) e omite I e II.",
      "E": "Inclui indevidamente a afirmativa III e omite a I."
    }
  },
  "2024_p1_q40_espanhol": {
    "status": "verificada",
    "ideiaChave": "A frase 'yo soy diez razas a la vez' valoriza a mistura/diversidade de raças dos cães sem raça definida (SRD), e não uma suposta 'unicidade genética'.",
    "passos": [
      "Analise a peça publicitária: um cão abandonado, sentado encostado no muro, pergunta em registro informal ('¿Quieres...?'): '¿Quieres un perro de raza? ...yo soy diez razas a la vez'.",
      "Confirme as afirmativas corretas: A (incentiva adoção de SRD via diálogo com o leitor), B ('a la vez' = ao mesmo tempo, reforça o argumento de que o SRD não deve ser preterido), C (imagem antropomorfizada/estilizada + pergunta retórica chamam atenção para adoção) e D (emprego de 'tú' em 'quieres' indica registro informal).",
      "Identifique o erro na alternativa E: dizer 'eu sou dez raças ao mesmo tempo' brinca justamente com a multiplicidade/mistura racial do vira-lata, e não com 'unicidade genética'.",
      "Como a questão pede a afirmação INCORRETA, a resposta é a alternativa E."
    ],
    "alternativasErradas": {
      "A": "É correta (portanto não é o gabarito): a campanha realmente incentiva a adoção de cães SRD simulando diálogo com o leitor.",
      "B": "É correta (portanto não é o gabarito): 'a la vez' reforça a ideia de que o SRD reúne qualidades de várias raças e não deve ser preterido.",
      "C": "É correta (portanto não é o gabarito): a ilustração estilizada e a fala do cão funcionam juntas para sensibilizar o leitor à adoção.",
      "D": "É correta (portanto não é o gabarito): o uso da 2ª pessoa informal 'quieres' caracteriza registro informal."
    }
  },
  "2024_p1_q38_ingles": {
    "status": "verificada",
    "ideiaChave": "O infográfico 'The Five Domains for Animal Welfare' dirige-se diretamente aos tutores ('your pets', 'will help you make sure...') com verbos no imperativo para orientá-los sobre os cinco fatores essenciais ao bem-estar animal.",
    "passos": [
      "Leia a introdução do texto: 'Did you know that your pets have different welfare needs? The Five Domains Model will help you make sure your pets are healthy and happy.'",
      "Observe o tom instrucional dos cinco quadros: 'Give animals...', 'Try to prevent...', 'Give them enough space...', 'Try to eliminate...'.",
      "Identifique o objetivo comunicativo: orientar tutores sobre os cinco fatores (nutrição, ambiente, saúde, comportamento apropriado e experiência mental positiva) para garantir o bem-estar de seus animais de estimação (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Incorreta: o texto é um guia informativo/orientativo, não uma norma jurídica para regulamentar criação de animais.",
      "B": "Incorreta: reduz o propósito à mera classificação, ignorando o caráter prático e orientativo dirigido aos tutores ('will help you make sure...').",
      "C": "Incorreta: o texto não tem tom de advertência nem se restringe a criadores comerciais, mas orienta tutores de pets.",
      "D": "Incorreta: não é um convite genérico à sociedade em geral, e sim orientações voltadas a quem tem pets ('your pets')."
    }
  },
  "2024_p1_q39_ingles": {
    "status": "verificada",
    "ideiaChave": "O infográfico valoriza igualmente os cinco domínios (sem hierarquizar saúde física acima da mental) e explicita a necessidade de socialização com a mesma espécie, espaço, abrigo/descanso e autonomia para decisões.",
    "passos": [
      "Afirmativa I (Incorreta): o infográfico não afirma que a saúde física seja mais importante que a mental; ao contrário, dedica o domínio 5 exclusivamente a 'Positive Mental Experience' e menciona aspectos emocionais também no domínio 2.",
      "Afirmativa II (Correta): o domínio 4 ('Appropriate Behaviour') recomenda oferecer 'company of their own kind' (companhia de outros da mesma espécie).",
      "Afirmativa III (Correta): o domínio 2 cita 'a suitable place to rest and get shelter' (lugar adequado para descansar e se abrigar) e o domínio 4 cita 'enough space... and opportunities to make their own decisions' (espaço suficiente e oportunidades de tomar suas próprias decisões).",
      "Estão corretas apenas II e III (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Exclui a afirmativa III, que reproduz fielmente recomendações dos domínios 2 e 4.",
      "B": "Exclui a afirmativa II, que corresponde diretamente a 'company of their own kind' no domínio 4.",
      "C": "Inclui a afirmativa I (falsa) e exclui a III (verdadeira).",
      "D": "Inclui a afirmativa I (falsa) e exclui a II (verdadeira)."
    }
  },
  "2024_p1_q40_ingles": {
    "status": "verificada",
    "ideiaChave": "Os pronomes destacados retomam, por coesão referencial, 'animals' (em 'keep them happy') e 'disease or injury' nas duas ocorrências de 'it'.",
    "passos": [
      "Analise o primeiro segmento: 'Give animals the right amount and the right quality of fresh water and food to suit their needs and keep THEM happy.' Quem deve ser mantido feliz são os animais ('animals').",
      "Analise o segundo segmento: 'Try to prevent any disease or injury, and if IT does happen, have IT treated quickly and as stress free as possible.' O que pode acontecer ('if it does happen') e o que deve ser tratado ('have it treated') é qualquer doença ou ferimento ('disease or injury').",
      "Portanto, os referentes são, respectivamente: animals – disease or injury – disease or injury (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Incorreta: 'them' não retoma 'needs', e os dois 'it' retomam conjuntamente 'disease or injury' (além do erro de grafia 'desease' na alternativa).",
      "B": "Incorreta: o primeiro 'it' não retoma o verbo 'prevent', pois o que pode acontecer é a doença ou lesão.",
      "D": "Incorreta: 'them' não retoma 'fresh water and food' (água e comida não ficam felizes) e o segundo 'it' não retoma 'prevent'.",
      "E": "Incorreta: atribui referentes errados tanto a 'them' ('fresh water and food') quanto ao primeiro 'it' ('prevent')."
    }
  },
  "2024_p2_q01": {
    "status": "verificada",
    "ideiaChave": "No mito clássico e nos relatos coloniais sobre as amazonas, essas guerreiras não eram assexuadas: interagiam periodicamente com homens de povos vizinhos para reprodução.",
    "passos": [
      "A questão pede a alternativa INCORRETA sobre o mito das amazonas e os relatos dos exploradores europeus dos séculos XV e XVI na América.",
      "Tanto na mitologia grega quanto na crônica de Frei Gaspar de Carvajal (expedição de Francisco de Orellana), as amazonas eram descritas como mulheres guerreiras que viviam em comunidades próprias, sem convivência permanente com homens, mas que mantinham encontros periódicos com homens de povos vizinhos para gerar descendência.",
      "Assim, afirmar que elas seriam 'assexuadas, negando interação com homens' contradiz diretamente o mito e os relatos de época."
    ],
    "alternativasErradas": {
      "A": "Correta segundo o mito e os relatos: elas eram descritas como mulheres guerreiras que viviam e combatiam sem a companhia permanente de homens.",
      "B": "Correta segundo a etimologia popular clássica: 'a-mazon' ('sem seio'), associada ao mito de que retiravam ou cauterizavam um dos seios para facilitar o uso do arco.",
      "C": "Correta: a ideia de um reino feminino nas terras recém-alcançadas despertava grande fascínio e curiosidade no imaginário europeu.",
      "E": "Correta: nos relatos quinhentistas (como o de Carvajal), foram descritas como altas, de pele clara e com o busto descoberto ou quase nuas."
    }
  },
  "2024_p2_q02": {
    "status": "verificada",
    "ideiaChave": "Em uma embarcação flutuando em equilíbrio, o módulo do empuxo é igual ao módulo do peso total (embarcação + carga), independendo da forma do casco.",
    "passos": [
      "Pelo Princípio de Arquimedes, o empuxo tem módulo igual ao peso do fluido deslocado: E = d_água · V_sub · g.",
      "Como a embarcação flutua em equilíbrio vertical, a força resultante é nula, logo o empuxo equilibra o peso total: E = P_barco + P_carga.",
      "Analisando I: ao aumentar a massa da carga, aumenta o peso total; enquanto o barco continuar flutuando, o empuxo aumenta na mesma medida (I é correta).",
      "Analisando II: o empuxo depende do peso total (barco + carga), e não apenas do peso da embarcação vazia (II é incorreta).",
      "Analisando III: o empuxo depende do volume de água deslocado (ou do peso total na flutuação), e não da forma geométrica do casco submerso (III é incorreta)."
    ],
    "alternativasErradas": {
      "B": "Incorreta, pois II é falsa: com carga, o empuxo equilibra o peso da embarcação somado ao da carga.",
      "C": "Incorreta, pois III é falsa: o empuxo depende do volume deslocado, não do formato do casco.",
      "D": "Incorreta, pois inclui III, que é falsa.",
      "E": "Incorreta, pois II e III são falsas."
    }
  },
  "2024_p2_q03": {
    "status": "verificada",
    "ideiaChave": "Ondas de rádio são ondas eletromagnéticas transversais (campos elétrico e magnético perpendiculares à propagação) e diferem da luz pela frequência e pelo comprimento de onda.",
    "passos": [
      "Analisando I: as ondas de rádio são ondas eletromagnéticas (propagam-se no vácuo), enquanto as ondas sonoras são ondas mecânicas (precisam de meio material). Portanto, não têm a mesma natureza (I é falsa).",
      "Analisando II: ondas de rádio e ondas luminosas pertencem ao espectro eletromagnético e diferem entre si pela frequência e pelo comprimento de onda (II é correta).",
      "Analisando III: toda onda eletromagnética no espaço livre é transversal, ou seja, seus campos elétrico e magnético oscilam perpendicularmente entre si e à direção de propagação (III é correta).",
      "Logo, estão corretas apenas II e III."
    ],
    "alternativasErradas": {
      "A": "Incorreta, pois I é falsa (ondas de rádio são eletromagnéticas e ondas sonoras são mecânicas).",
      "B": "Incorreta, pois omite III, que também é verdadeira.",
      "C": "Incorreta, pois omite II, que também é verdadeira.",
      "D": "Incorreta, pois inclui I (falsa) e omite III (verdadeira)."
    }
  },
  "2024_p2_q04": {
    "status": "verificada",
    "ideiaChave": "A Floresta Amazônica presta serviços ecossistêmicos essenciais em escala regional e global: regulação hídrica ('rios voadores'), polinização, biodiversidade e estabilidade climática.",
    "passos": [
      "Analisando I: a evapotranspiração da floresta abastece massas de ar úmidas ('rios voadores') que levam chuvas ao Centro-Oeste, Sudeste e Sul do Brasil e a países vizinhos (Bolívia, Paraguai, Uruguai), sustentando áreas econômicas decisivas da América do Sul (I é correta).",
      "Analisando II: florestas preservadas no entorno de lavouras favorecem polinizadores e resguardam espécies com princípios ativos para alimentos, fármacos, cosméticos e controle biológico (II é correta).",
      "Analisando III: a Amazônia provê serviços ecológicos locais e globais; queimadas e desmatamento liberam gases de efeito estufa, intensificando o aquecimento global e rompendo processos ecológicos complexos (III é correta).",
      "Portanto, todas as afirmativas (I, II e III) estão corretas."
    ],
    "alternativasErradas": {
      "A": "Incorreta, pois II e III também estão corretas.",
      "B": "Incorreta, pois I e III também estão corretas.",
      "C": "Incorreta, pois II também está correta.",
      "D": "Incorreta, pois I também está correta."
    }
  },
  "2024_p2_q05": {
    "status": "verificada",
    "ideiaChave": "Florestas tropicais e equatoriais situam-se em baixas latitudes (próximo ao Equador), sob clima quente e úmido, o que favorece elevada biodiversidade vegetal.",
    "passos": [
      "Pela figura, as florestas equatorial e tropical localizam-se na faixa próxima ao Equador, ou seja, em regiões de baixas latitudes (não altitudes).",
      "No diagrama, essa faixa corresponde ao extremo 'Quente' (maior temperatura) e 'Úmido' (maior precipitação).",
      "A combinação de calor e umidade constantes ao longo do ano sustenta uma grande biodiversidade vegetal.",
      "Assim, as lacunas são preenchidas corretamente por: latitudes – quente – úmido – biodiversidade."
    ],
    "alternativasErradas": {
      "A": "Incorreta, pois o clima dessas florestas não é frio nem seco.",
      "B": "Incorreta, pois confunde latitudes com altitudes, indica clima frio e seco e fala em homogeneidade (o oposto da diversidade amazônica).",
      "C": "Incorreta, pois usa 'altitudes' em vez de 'latitudes' e indica clima 'seco' em vez de 'úmido'.",
      "E": "Incorreta, pois usa 'altitudes' em vez de 'latitudes' e indica clima 'frio'."
    }
  },
  "2024_p2_q06": {
    "status": "verificada",
    "ideiaChave": "As reações de degradação orgânica no solo ilustram conceitos fundamentais de termoquímica (energia de ligação e entalpia) e equilíbrio ácido-base (acidificação por CO2 e correção por calcário).",
    "passos": [
      "Analisando I: toda reação química envolve quebra de ligações nos reagentes (processo endotérmico) e formação de ligações nos produtos (processo exotérmico), permitindo estimar ΔH a partir das energias de ligação (I é correta).",
      "Analisando II: os calcários (CaCO3 e MgCO3) são sais de caráter básico (hidrólise do íon carbonato) usados na calagem para neutralizar a acidez do solo (II é correta).",
      "Analisando III: a energia absorvida na quebra de uma ligação equivale numericamente à liberada na sua formação; por definição, energia de ligação é a energia necessária para romper 1 mol de ligações no estado gasoso a 25 °C e 1 atm (III é correta).",
      "Analisando IV: a oxidação biológica da matéria orgânica gera CO2, que em contato com a água forma ácido carbônico, liberando íons H+ e contribuindo para a acidificação do solo (IV é correta).",
      "Logo, I, II, III e IV estão corretas."
    ],
    "alternativasErradas": {
      "A": "Incorreta, pois II, III e IV também estão corretas.",
      "B": "Incorreta, pois II e IV também estão corretas.",
      "C": "Incorreta, pois I e III também estão corretas.",
      "D": "Incorreta, pois I também está correta."
    }
  },
  "2024_p2_q07": {
    "status": "verificada",
    "ideiaChave": "A mandioca é originária da América do Sul e difundiu-se pelo mundo nas trocas coloniais; já a batata-inglesa também é americana (andina), e não originária da Inglaterra.",
    "passos": [
      "1ª afirmativa (V): a resistência agronômica e a versatilidade culinária da mandioca (cozida, farinha, tapioca, gomas) ampliaram seu uso gastronômico.",
      "2ª afirmativa (V): o contato entre indígenas e europeus no período colonial promoveu a circulação da mandioca para outros continentes, como África e Ásia.",
      "3ª afirmativa (V): espécies de mandioca-brava contêm compostos cianogênicos tóxicos, mas povos indígenas desenvolveram técnicas eficazes (ralação, prensagem no tipiti, torrefação) para eliminar o veneno.",
      "4ª afirmativa (F): apesar do nome popular 'batata-inglesa', a batata é originária da região andina (América do Sul), e não foi trazida da Inglaterra para o Novo Mundo.",
      "A sequência correta é V – V – V – F."
    ],
    "alternativasErradas": {
      "A": "Incorreta, pois classifica como falsas a 1ª e a 3ª afirmativas, que são verdadeiras.",
      "C": "Incorreta, pois classifica como falsa a 2ª afirmativa, que é verdadeira.",
      "D": "Incorreta, pois erra a 1ª, a 3ª e a 4ª afirmativas.",
      "E": "Incorreta, pois classifica como falsa a 2ª e como verdadeira a 4ª (a batata é originária dos Andes, não da Inglaterra)."
    }
  },
  "2024_p2_q08": {
    "status": "verificada",
    "ideiaChave": "Os textos valorizam a medicina popular e fitoterápica em sua dimensão biológica e simbólica, alertando contra o 'memoricídio cultural'; tanto a OMS quanto o Ministério da Saúde reconhecem práticas integrativas e plantas medicinais.",
    "passos": [
      "1ª afirmativa (V): o uso tradicional de plantas medicinais (chás, emplastros, unguentos) é antigo e recorrente em várias regiões brasileiras, como a Amazônia.",
      "2ª afirmativa (V): o Texto 1 destaca que a eficácia dos princípios ativos das plantas coexiste com dimensões simbólicas, afetivas e espirituais na melhoria da saúde.",
      "3ª afirmativa (F): não é verdade que a OMS e o Ministério da Saúde desaconselhem o uso de práticas populares/fitoterápicas; ao contrário, existem políticas públicas como a PNPIC no SUS e recomendações da OMS sobre medicina tradicional segura, além de os textos não fazerem essa afirmação.",
      "4ª afirmativa (V): o Texto 2 afirma explicitamente que resgatar esses saberes orais evita o 'memoricídio cultural', preservando memórias coletivas e identidades.",
      "A sequência correta é V – V – F – V."
    ],
    "alternativasErradas": {
      "A": "Incorreta, pois erra a 1ª, a 3ª e a 4ª afirmativas.",
      "B": "Incorreta, pois marca a 4ª afirmativa como falsa, contrariando o Texto 2.",
      "D": "Incorreta, pois marca a 2ª afirmativa como falsa, contrariando o Texto 1.",
      "E": "Incorreta, pois inverte todas as quatro afirmativas."
    }
  },
  "2024_p2_q09": {
    "status": "verificada",
    "ideiaChave": "Biopirataria é a apropriação, exploração ou patenteamento irregular de recursos biológicos e conhecimentos tradicionais sem autorização ou repartição de benefícios com o país/comunidades detentoras.",
    "passos": [
      "O enunciado descreve a exploração de espécies amazônicas para isolar princípios ativos e patentear medicamentos com fins lucrativos, sem ressarcimento ou repartição de benefícios ao país detentor da biodiversidade.",
      "Esse conceito corresponde exatamente à definição de biopirataria."
    ],
    "alternativasErradas": {
      "A": "Incorreta: 'inovação' refere-se à criação ou aprimoramento de produtos/processos, não à apropriação indevida de recursos biológicos sem ressarcimento.",
      "B": "Incorreta: 'transgenia' é a técnica de transferir genes de um organismo para outro (organismos geneticamente modificados).",
      "D": "Incorreta: 'biodiversidade' designa a variedade de seres vivos de um ecossistema ou do planeta, não o ato de apropriação ilegal.",
      "E": "Incorreta: 'desenvolvimento sustentável' pressupõe uso equilibrado, ético e socialmente justo dos recursos, oposto à exploração sem ressarcimento."
    }
  },
  "2024_p2_q10": {
    "status": "verificada",
    "ideiaChave": "Sob a perspectiva econômica, o mercado de créditos de carbono baseia-se em incentivos financeiros: quem reduz emissões ou conserva florestas gera créditos para vender, e quem excede limites paga para compensar.",
    "passos": [
      "A figura mostra o funcionamento econômico do mecanismo: empresas/países com emissões excedentes pagam pela compra de créditos, enquanto empresas/projetos/países que emitem abaixo do limite ou sequestram carbono geram créditos que podem vender.",
      "O texto reforça que projetos de conservação na Amazônia geram créditos comercializáveis a interessados em compensar suas emissões.",
      "Portanto, do ponto de vista econômico, o mercado opera por meio de incentivos financeiros tanto para vendedores (receita pela conservação/redução) quanto para compradores (compensação de metas e incentivo econômico para reduzir custos com emissões)."
    ],
    "alternativasErradas": {
      "B": "Incorreta: o comando pede a perspectiva econômica, e o mecanismo de mercado opera por incentivos financeiros, não apenas por preocupações morais.",
      "C": "Incorreta: o objetivo do mercado de carbono é mitigar emissões e compensar excedentes via mecanismos econômicos, não meramente 'reduzir estigma'.",
      "D": "Incorreta: o crédito de carbono não torna empresas 'imunes aos impasses ético-políticos' nem é uma autorização irrestrita para poluir.",
      "E": "Incorreta: não há preço único mundial padronizado; o valor do crédito varia conforme mercados regulados/voluntários, jurisdições e oferta e demanda."
    }
  },
  "2024_p2_q11": {
    "status": "verificada",
    "ideiaChave": "A Amazônia integra o grande bioma das florestas tropicais/equatoriais, distribuído por América do Sul, África, Sudeste Asiático e Oceania; sua extensão territorial abrange mais estados e países do que lista o item I e não possui uniformidade morfoclimática.",
    "passos": [
      "Analisando I: está incorreta por restringir a Amazônia brasileira a apenas 5 estados (faltam Amapá, Mato Grosso, Tocantins e Maranhão) e omitir outros países sul-americanos que integram a Amazônia (como Peru, Colômbia, Bolívia, Equador e Guiana Francesa).",
      "Analisando II: está incorreta ao afirmar que a região apresenta 'árvores altas em toda sua extensão' e 'uniformidade morfoclimática'; na realidade, há grande heterogeneidade (matas de igapó, várzea, terra firme, campinaranas, áreas de cerrado/savana).",
      "Analisando III: está correta, pois a Amazônia compõe o grande bioma das florestas tropicais (equatoriais), presentes principalmente na América do Sul, África, Sudeste Asiático e Oceania.",
      "Logo, apenas III está correta."
    ],
    "alternativasErradas": {
      "A": "Incorreta, pois I é falsa ao omitir diversos estados brasileiros e países amazônicos.",
      "B": "Incorreta, pois II é falsa ao atribuir uniformidade morfoclimática e vegetacional a toda a Amazônia.",
      "D": "Incorreta, pois tanto I quanto II são falsas.",
      "E": "Incorreta, pois I e II são falsas."
    }
  },
  "2024_p2_q12": {
    "status": "verificada",
    "ideiaChave": "Em uma progressão aritmética, o crescimento anual é constante: calcula-se a razão r entre 2012 e 2022 e projeta-se 8 anos adiante até 2030.",
    "passos": [
      "Entre 2012 e 2022 passaram-se 2022 − 2012 = 10 anos, e a população cresceu de 26,4 milhões para 29,4 milhões.",
      "A razão anual da PA é r = (29,4 − 26,4) / 10 = 3,0 / 10 = 0,3 milhão por ano.",
      "De 2022 até 2030 passam-se 2030 − 2022 = 8 anos.",
      "Mantendo a mesma razão, a população em 2030 será: 29,4 + 8 · 0,3 = 29,4 + 2,4 = 31,8 milhões."
    ],
    "alternativasErradas": {
      "A": "Incorreta: 31,5 corresponderia a 7 anos após 2022 (2029), não a 2030.",
      "C": "Incorreta: 32,4 corresponderia a 10 anos após 2022 (2032), somando mais 3,0 milhões.",
      "D": "Incorreta: superestima o crescimento linear calculado pela razão de 0,3 milhão/ano.",
      "E": "Incorreta: corresponderia a 20 anos após 2022 (2042) com a mesma taxa."
    }
  },
  "2024_p2_q13": {
    "status": "verificada",
    "ideiaChave": "A geopolítica contemporânea da Amazônia envolve a tensão entre valorização do capital natural, cooperação internacional no contexto da globalização e disputas em torno da soberania e da agenda climática.",
    "passos": [
      "Analisando I: a relevância ambiental e hídrica da Amazônia (maior bacia hidrográfica do mundo) frequentemente faz a valorização de seu capital natural ganhar destaque e gerar debates internacionais que muitas vezes se sobrepõem às dimensões culturais locais (I é correta).",
      "Analisando II: a globalização evidencia a dimensão internacional e geopolítica da Amazônia, estimulando fóruns e mecanismos de cooperação entre países (II é correta).",
      "Analisando III: debates sobre soberania, poder, biodiversidade e mudanças climáticas colocam a região em constante tensão frente a demandas e pressões externas (III é correta).",
      "Portanto, I, II e III estão corretas."
    ],
    "alternativasErradas": {
      "A": "Incorreta, pois II e III também estão corretas.",
      "B": "Incorreta, pois I e III também estão corretas.",
      "C": "Incorreta, pois II também está correta.",
      "D": "Incorreta, pois I também está correta."
    }
  },
  "2024_p2_q14": {
    "status": "verificada",
    "ideiaChave": "A energia térmica necessária para aquecer a água é Q = m·c·ΔT, e o tempo gasto sob potência constante P é Δt = Q / P.",
    "passos": [
      "Dados: potência do painel P = 40 J/s = 40 W; volume de água = 1 L, logo massa m = 1 kg; calor específico c = 4 × 10³ J/(kg·°C); variação de temperatura ΔT = 70 − 20 = 50 °C.",
      "Calculamos o calor sensível necessário: Q = m · c · ΔT = 1 · (4 × 10³) · 50 = 200 × 10³ = 2 × 10⁵ J.",
      "Como não há perdas, a energia elétrica gerada no tempo Δt iguala Q: P · Δt = Q ⇒ Δt = (2 × 10⁵) / 40 = 5.000 s = 5 × 10³ s."
    ],
    "alternativasErradas": {
      "A": "Incorreta: 2 × 10³ s geraria apenas 8 × 10⁴ J, insuficiente para elevar a temperatura em 50 °C.",
      "B": "Incorreta: 4 × 10³ s geraria 1,6 × 10⁵ J, abaixo dos 2 × 10⁵ J necessários.",
      "D": "Incorreta: 7 × 10³ s geraria 2,8 × 10⁵ J (equivalente a aquecer 70 °C em vez de ΔT = 50 °C).",
      "E": "Incorreta: 9 × 10³ s geraria 3,6 × 10⁵ J, muito acima da energia necessária."
    }
  },
  "2024_p2_q15": {
    "status": "verificada",
    "ideiaChave": "No ciclo do carbono, a fotossíntese assimila CO2 (não O2) da atmosfera, a respiração de plantas, animais e decompositores devolve CO2 à atmosfera, e a alimentação transfere carbono orgânico entre níveis tróficos.",
    "passos": [
      "1ª afirmativa (F): a seta I (da atmosfera para a árvore) representa a fotossíntese, mas esse processo assimila CO2 (gás carbônico), e não O2.",
      "2ª afirmativa (V): a seta II (da árvore para a atmosfera) e as setas III (da anta, da ave e do solo para a atmosfera) representam a liberação de CO2 pela respiração celular de produtores, consumidores e decompositores.",
      "3ª afirmativa (V): a seta IV (da vegetação para a anta) indica a transferência e assimilação de compostos orgânicos de carbono via alimentação.",
      "4ª afirmativa (V): as setas ligadas ao solo representam a decomposição de detritos orgânicos por organismos decompositores/detritívoros, cujo metabolismo devolve carbono à atmosfera.",
      "A sequência correta é F – V – V – V."
    ],
    "alternativasErradas": {
      "A": "Incorreta, pois marca a 1ª como verdadeira (a fotossíntese assimila CO2, não O2) e a 2ª como falsa.",
      "C": "Incorreta, pois marca a 1ª como verdadeira e a 3ª como falsa.",
      "D": "Incorreta, pois marca a 4ª afirmativa como falsa.",
      "E": "Incorreta, pois inverte todas as afirmativas."
    }
  },
  "2024_p2_q16": {
    "status": "verificada",
    "ideiaChave": "Produtores ocupam o 1º nível trófico; herbívoros são consumidores primários (2º nível); predadores são consumidores secundários ou superiores; onívoros podem ocupar vários níveis tróficos.",
    "passos": [
      "1ª afirmativa (V): a árvore é um organismo autotrófico (produtor), ocupando o primeiro nível trófico ao sintetizar matéria orgânica a partir de luz, água e CO2.",
      "2ª afirmativa (F): os papéis foram invertidos — a anta, sendo herbívora, é consumidora primária, enquanto a ave de rapina, sendo predadora, atua como consumidora secundária (ou terciária).",
      "3ª afirmativa (V): macacos e humanos são onívoros, podendo atuar como consumidores primários (ao ingerir vegetais) ou secundários/terciários (ao ingerir animais).",
      "A sequência correta é V – F – V."
    ],
    "alternativasErradas": {
      "A": "Incorreta, pois marca a 2ª como verdadeira e a 3ª como falsa.",
      "B": "Incorreta, pois marca a 1ª como falsa e a 2ª como verdadeira.",
      "C": "Incorreta, pois marca a 1ª afirmativa como falsa.",
      "D": "Incorreta, pois marca a 3ª afirmativa como falsa."
    }
  },
  "2024_p2_q17": {
    "status": "verificada",
    "ideiaChave": "A condutividade elétrica de soluções eletrolíticas depende da natureza das ligações, do estado físico/meio e da concentração/grau de ionização dos íons; íons maiores não geram campo elétrico mais intenso nem se movem mais rápido por isso.",
    "passos": [
      "Analisando I: a natureza da substância e de suas ligações químicas (iônicas, covalentes polares ionizáveis ou apolares) determina se há formação de portadores de carga livres (I é correta).",
      "Analisando II: o estado físico é decisivo — um sal sólido tem íons presos na rede cristalina e não conduz bem, mas fundido ou em solução aquosa os íons adquirem mobilidade (II é correta).",
      "Analisando III: é falsa; para uma mesma carga, íons maiores possuem menor densidade de carga (geram campo elétrico menos intenso em sua superfície, não mais intenso) e sofrem maior resistência ao deslocamento.",
      "Analisando IV: quanto maior o grau de ionização/dissociação e o número de íons livres em solução, maior a condutividade elétrica (IV é correta).",
      "Logo, estão corretas apenas I, II e IV."
    ],
    "alternativasErradas": {
      "A": "Incorreta, pois II e IV também estão corretas.",
      "B": "Incorreta, pois inclui III (falsa) e omite I e IV (corretas).",
      "D": "Incorreta, pois inclui III (falsa) e omite II (correta).",
      "E": "Incorreta, pois inclui III (falsa) e omite I (correta)."
    }
  },
  "2024_p2_q18": {
    "status": "verificada",
    "ideiaChave": "A presença de solutos não voláteis (sais) em água provoca abaixamento da pressão de vapor (tonoscopia), aumento da temperatura de ebulição (ebulioscopia) e abaixamento da temperatura de fusão/congelamento (crioscopia).",
    "passos": [
      "1ª afirmativa (V): mesmo pobre em sais, a água preta contém solutos dissolvidos; pelo efeito tonoscópico, sua pressão de vapor é menor que a da água pura na mesma temperatura.",
      "2ª afirmativa (F): pelo efeito ebulioscópico, a presença de soluto não volátil eleva (não reduz) a temperatura de ebulição da solução em relação à água pura (acima de 100 °C a 1 atm).",
      "3ª afirmativa (F): pelo efeito crioscópico, a presença de soluto reduz (não aumenta) a temperatura de fusão/congelamento em relação à água pura (abaixo de 0 °C).",
      "A sequência correta é V – F – F."
    ],
    "alternativasErradas": {
      "A": "Incorreta, pois inverte a 1ª e a 2ª afirmativas (tonoscopia e ebulioscopia).",
      "B": "Incorreta, pois marca tonoscopia como falsa e crioscopia como verdadeira.",
      "C": "Incorreta, pois inverte todas as três propriedades coligativas.",
      "E": "Incorreta, pois marca a 2ª afirmativa como verdadeira (a ebulição ocorre em temperatura maior, não menor, que 100 °C)."
    }
  },
  "2024_p2_q19": {
    "status": "verificada",
    "ideiaChave": "Pelo Princípio de Le Chatelier, adicionar um reagente desloca o equilíbrio para a direita (produtos), enquanto remover um reagente desloca o equilíbrio para a esquerda (reagentes).",
    "passos": [
      "Na 1ª reação (NaCl + AgNO3 ⇌ AgCl + NaNO3), adicionar um reagente — como o cloreto de sódio (NaCl) — favorece o sentido direto, deslocando o equilíbrio para a direita.",
      "Na segunda frase, o texto descreve o princípio: ao realizar a remoção de uma substância de um sistema em equilíbrio, favorece-se a reação que a produz (isto é, o equilíbrio se desloca para o lado da substância removida).",
      "Para que o equilíbrio da 2ª reação (2 AgNO3 + K2CrO4 ⇌ Ag2CrO4 + 2 KNO3) se desloque para a esquerda, é preciso remover um reagente do lado esquerdo. (Nota técnica: a fórmula K2CrO4 corresponde ao cromato de potássio, embora a banca tenha grafado 'dicromato de potássio' na alternativa A; ainda assim, A é a única opção que acerta as três primeiras lacunas simultaneamente: cloreto de sódio – direita – remoção.)"
    ],
    "alternativasErradas": {
      "B": "Incorreta, pois preenche a 3ª lacuna com 'adição' em vez de 'remoção'.",
      "C": "Incorreta, pois preenche a 2ª lacuna com 'esquerda' (adicionar reagente desloca o equilíbrio para a direita, sentido direto).",
      "D": "Incorreta, pois cloreto de prata (AgCl) é produto da 1ª reação (adicioná-lo não favorece o sentido direto) e usa 'adição' na 3ª lacuna.",
      "E": "Incorreta, pois K2CrO4/dicromato não participa da 1ª reação e usa 'adição' na 3ª lacuna."
    }
  },
  "2024_p2_q20": {
    "status": "verificada",
    "ideiaChave": "Os três textos jornalísticos organizam manchetes, imagens e legendas de modos distintos, modulando o destaque ao agente (ilustrador), ao propósito (protesto) e à fonte da ilustração.",
    "passos": [
      "1ª afirmativa (V): as manchetes dos Textos 1 ('Ilustrador cria...') e 2 ('Designer adapta...') destacam o agente na posição de sujeito, mas apenas o Texto 2 explicita o propósito ('em protesto contra queimadas').",
      "2ª afirmativa (V): no Texto 3, a imagem aparece no topo da página antes da manchete, e o nome do ilustrador surge ao final ('por Vilmar Rossi Júnior'), deixando a agentividade em segundo plano.",
      "3ª afirmativa (V): a legenda do Texto 1 traz '(Foto: Vilmar Rossi Junior / Facebook)', indicando a fonte primária (o perfil do próprio autor), diferentemente das reproduções dos Textos 2 e 3.",
      "4ª afirmativa (F): a ilustração é parte constitutiva da notícia sobre o trabalho visual do artista (no Texto 3 há até o convite 'Veja releitura nacional...'); suprimi-la prejudicaria a informação veiculada.",
      "A sequência correta é V – V – V – F."
    ],
    "alternativasErradas": {
      "A": "Incorreta, pois marca a 2ª como falsa e a 4ª como verdadeira.",
      "B": "Incorreta, pois inverte todas as quatro afirmativas.",
      "C": "Incorreta, pois marca a 2ª e a 3ª como falsas e a 4ª como verdadeira.",
      "D": "Incorreta, pois marca a 1ª e a 3ª como falsas."
    }
  },
  "2024_p2_q21": {
    "status": "verificada",
    "ideiaChave": "A obra de Vilmar Rossi Júnior estabelece intertextualidade com uma cena icônica de 'O Rei Leão' e interdiscursividade com o debate sócio-histórico brasileiro sobre as queimadas na Amazônia.",
    "passos": [
      "O texto e a imagem mostram que o artista adaptou a cena clássica de Simba, Timão e Pumba andando pela floresta, substituindo-os por animais da fauna brasileira (jaguar, cateto e ariranha) fugindo de um incêndio.",
      "A retomada de uma obra anterior ('O Rei Leão') configura uma relação intertextual.",
      "A inserção do incêndio florestal em 2019 conecta a ilustração aos discursos e acontecimentos sócio-históricos brasileiros ligados às queimadas na Amazônia, caracterizando interdiscursividade."
    ],
    "alternativasErradas": {
      "A": "Incorreta: a releitura tem tom dramático e de protesto ambiental, não satírico.",
      "C": "Incorreta: não é cômica nem ironiza ou critica a animação ou o contexto norte-americano.",
      "D": "Incorreta: a obra retrata a fauna brasileira/amazônica, não presta homenagem à fauna africana.",
      "E": "Incorreta: há intertextualidade explícita com o filme da Disney."
    }
  },
  "2024_p2_q22": {
    "status": "verificada",
    "ideiaChave": "'Mamífero' e 'ave' são hiperônimos (mais gerais, não inferiores); orações adjetivas restritivas particularizam antecedentes; inverter orações ligadas por 'mas' altera o sentido; e substituições artísticas não são sinônimos.",
    "passos": [
      "1ª afirmativa (F): 'mamífero' (que retoma 'cateto') e 'uma ave pequena' (que retoma 'araçari-castanho') são termos mais gerais (hiperônimos), estabelecendo relação hierárquica de superioridade/inclusão, e não de inferioridade.",
      "2ª afirmativa (V): as orações adjetivas restritivas 'que vive no Pantanal e na Amazônia' e 'que faz parte da fauna amazônica' delimitam/particularizam o significado de 'mamífero' e 'uma ave pequena'.",
      "3ª afirmativa (F): inverter a ordem em 'quase virou X, mas acabou sendo transformado em Y' altera a cronologia e a força argumentativa introduzida pela conjunção adversativa 'mas'.",
      "4ª afirmativa (F): as correspondências entre personagens do filme e animais brasileiros são adaptações/substituições criativas, não relações lexicais de sinonímia.",
      "A sequência correta é F – V – F – F."
    ],
    "alternativasErradas": {
      "B": "Incorreta, pois marca a 1ª afirmativa como verdadeira.",
      "C": "Incorreta, pois marca a 3ª afirmativa como verdadeira.",
      "D": "Incorreta, pois erra a 2ª, a 3ª e a 4ª afirmativas.",
      "E": "Incorreta, pois marca a 1ª e a 4ª como verdadeiras e a 2ª como falsa."
    }
  },
  "2024_p2_q23": {
    "status": "verificada",
    "ideiaChave": "Na contemporaneidade, recursos tecnológicos e digitais (como tablets e redes sociais) modelam e medeiam as formas de produzir, comunicar e fazer circular informações.",
    "passos": [
      "O excerto mostra o uso de ferramentas digitais tanto na produção da obra (tablet) quanto na sua divulgação (Instagram), evidenciando o papel das mídias digitais nos fluxos comunicativos atuais.",
      "Esses recursos não apenas servem de canal (medeiam a comunicação), mas também moldam/configuram formatos, linguagens e modos de circulação (modelam os processos comunicativos)."
    ],
    "alternativasErradas": {
      "B": "Incorreta: 'prejudica e limita' atribui um juízo exclusivamente negativo que não corresponde ao papel descrito no excerto.",
      "C": "Incorreta: recursos digitais por si sós não garantem legitimação nem qualificação da informação.",
      "D": "Incorreta: 'vulnerabiliza e fragiliza' expressa apenas aspecto negativo e restrito, sem refletir o contexto do texto.",
      "E": "Incorreta: 'superioriza e individualiza' não descreve adequadamente a função comunicativa e coletiva das redes digitais."
    }
  },
  "2024_p2_q24": {
    "status": "verificada",
    "ideiaChave": "'Uma diferença' funciona como elemento catafórico (antecipa a explicação); 'os' retoma anaforicamente 'animais'; e 'não... mas' estabelece relação de oposição/exclusão, não de inclusão.",
    "passos": [
      "Analisando I: o sintagma 'uma diferença', seguido de dois-pontos, antecipa a explicação que virá logo depois (coesão catafórica) — correta.",
      "Analisando II: em 'os animais não são os da savana africana', o pronome demonstrativo 'os' (= 'aqueles') retoma anaforicamente o substantivo 'animais' — correta.",
      "Analisando III: o par correlativo 'não ... mas' opõe e exclui a primeira característica ('da savana africana') para afirmar a segunda ('da fauna brasileira'), estabelecendo oposição/exclusão, e não inclusão (como ocorreria em 'não só... mas também') — incorreta.",
      "Logo, estão corretas apenas I e II."
    ],
    "alternativasErradas": {
      "A": "Incorreta, pois omite I, que também é correta.",
      "B": "Incorreta, pois III é falsa e omite I e II.",
      "D": "Incorreta, pois inclui III (falsa) e omite II (correta).",
      "E": "Incorreta, pois inclui III, que é falsa."
    }
  },
  "2024_p2_q25": {
    "status": "verificada",
    "ideiaChave": "A arte indígena contemporânea brasileira não se restringe a técnicas tradicionais nem a museus etnográficos: ela ocupa amplos circuitos artísticos e utiliza suportes variados, como pintura, performance e mídias digitais.",
    "passos": [
      "Analisando I: incorreta, pois a arte indígena contemporânea não se limita a pintura corporal, cestaria e cerâmica nem segue apenas suportes tradicionais; artistas indígenas atuam também com telas, fotografia, vídeo, instalações e arte digital.",
      "Analisando II: incorreta, pois a circulação dessa produção não está restrita a feiras, praças ou Museus do Índio; ela integra bienais, museus de arte contemporânea (como MASP e Pinacoteca) e galerias no Brasil e no exterior.",
      "Analisando III: correta, pois destaca a valorização da cultura indígena na arte contemporânea por meio de suportes diversos (pinturas, performances, meios digitais).",
      "Portanto, apenas III está correta."
    ],
    "alternativasErradas": {
      "A": "Incorreta, pois I é falsa ao restringir a arte indígena contemporânea a suportes tradicionais.",
      "B": "Incorreta, pois II é falsa ao restringir os espaços de circulação da arte indígena.",
      "D": "Incorreta, pois I e II são falsas.",
      "E": "Incorreta, pois II é falsa."
    }
  },
  "2024_p2_q26": {
    "status": "verificada",
    "ideiaChave": "No Brasil-Colônia, as práticas corporais indígenas (caça, pesca, luta, natação, canoagem) estavam integradas à sobrevivência cotidiana, favorecendo os indivíduos fisicamente mais fortes e aptos.",
    "passos": [
      "O texto enumera atividades corporais ligadas diretamente à subsistência e defesa (caça, pesca, arco e flecha, tacape, canoagem, corrida, natação) e destaca a robustez física dos indígenas.",
      "Nesse contexto histórico, a boa aptidão corporal decorria dessas exigências vitais, dando aos mais fortes e fisicamente bem preparados melhores condições na luta pela sobrevivência."
    ],
    "alternativasErradas": {
      "B": "Incorreta: a finalidade não era o 'culto ao corpo' estético moderno, mas a sobrevivência e a vida comunitária/ritual.",
      "C": "Incorreta: não havia programação de 'treinamentos' baseada em 'conhecimento científico' moderno.",
      "D": "Incorreta: o texto não afirma que o objetivo ou consequência fosse 'terem orgulho dos seus corpos'.",
      "E": "Incorreta: as atividades não eram 'planejadas para a participação em jogos', mas integradas à subsistência, guerra e cultura."
    }
  },
  "2024_p2_q27": {
    "status": "verificada",
    "ideiaChave": "No romance indianista de José de Alencar, há forte idealização da natureza e do indígena (herói nacional) e valorização do léxico local; não há ironia predominante nem crítica à miscigenação.",
    "passos": [
      "Analisando I: no indianismo romântico de Alencar, a natureza e o indígena são fortemente idealizados, alçando o índio à condição de herói nacional (I é correta).",
      "Analisando II: embora metáforas e personificações (como na figura da jandaia) sejam abundantes em 'Iracema', a ironia não é traço típico dessa narrativa romântica — é marca mais própria do Realismo (II é incorreta).",
      "Analisando III: o Romantismo indianista não critica a miscigenação; pelo contrário, mitifica-a positivamente como origem da nação brasileira, simbolizada em Moacir (III é incorreta).",
      "Analisando IV: a prosa indianista valoriza a cor local e incorpora termos indígenas (como jandaia, ará, Iracema, Moacir) para construir identidade nacional e verossimilhança (IV é correta).",
      "Logo, apenas I e IV estão corretas."
    ],
    "alternativasErradas": {
      "A": "Incorreta, pois omite IV, que também é correta.",
      "B": "Incorreta, pois III é falsa e omite I e IV.",
      "C": "Incorreta, pois inclui II (falsa) e omite IV (correta).",
      "E": "Incorreta, pois inclui II e III (falsas) e omite I (correta)."
    }
  },
  "2024_p2_q28": {
    "status": "verificada",
    "ideiaChave": "'Velhas Árvores', de Olavo Bilac, é um soneto parnasiano em decassílabos com sentido moral sobre o envelhecimento solidário; porém, nos quartetos as rimas são interpoladas/abraçadas (ABBA), e não alternadas.",
    "passos": [
      "Analisando I: o poema descreve um elemento da natureza (as árvores) com rigor formal, ritmo medido e vocabulário característicos do Parnasianismo de Olavo Bilac (I é correta).",
      "Analisando II: embora seja um soneto em versos decassílabos, o esquema de rimas dos quartetos é ABBA (belas/amigas/antigas/procelas; delas/fadigas/cantigas/tagarelas), isto é, rimas interpoladas/abraçadas — e não alternadas (ABAB). Já nos tercetos é CDE CDE. Logo, II é incorreta.",
      "Analisando III: o poema compara as árvores antigas às pessoas maduras, exaltando um envelhecer generoso que oferece amparo e consolo aos necessitados (III é correta).",
      "Portanto, apenas I e III estão corretas."
    ],
    "alternativasErradas": {
      "A": "Incorreta, pois omite III, que também é correta.",
      "B": "Incorreta, pois II é falsa quanto ao esquema de rimas.",
      "D": "Incorreta, pois inclui II (falsa) e omite I (correta).",
      "E": "Incorreta, pois inclui II, que é falsa."
    }
  },
  "2024_p2_q29": {
    "status": "verificada",
    "ideiaChave": "A organização dos seringueiros liderada por Chico Mendes nas décadas de 1970 e 1980 teve relação direta com a Ditadura Militar, cujas políticas de ocupação e incentivos a fazendeiros acirraram os conflitos na Amazônia.",
    "passos": [
      "A questão solicita a alternativa INCORRETA sobre o contexto histórico em que viveu Chico Mendes.",
      "Durante a Ditadura Militar (1964–1985), o Estado promoveu grandes projetos de integração e incentivos fiscais para pecuaristas e empresários ocuparem a Amazônia, gerando expulsão de seringueiros, desmatamento e repressão sindical.",
      "Portanto, é incorreto afirmar que o processo de organização dos trabalhadores 'não teve qualquer relação com a Ditadura Militar'."
    ],
    "alternativasErradas": {
      "A": "Correta: Chico Mendes foi seringueiro e liderança sindical em Xapuri, no Acre.",
      "C": "Correta: a mobilização dos trabalhadores rurais recebeu forte apoio das Comunidades Eclesiais de Base e da Teologia da Libertação.",
      "D": "Correta: Chico Mendes conquistou grande repercussão nacional e internacional, articulando apoio de intelectuais, ONGs e organismos internacionais.",
      "E": "Correta: o embate central ocorria contra grandes proprietários de terra/fazendeiros que recorriam à violência armada contra os seringueiros."
    }
  },
  "2024_p2_q30": {
    "status": "verificada",
    "ideiaChave": "Decompondo o triângulo pela altura h (ou aplicando a Lei dos Cossenos), obtém-se a base igual a 0,8 km, resultando em perímetro de 2,0 km.",
    "passos": [
      "No triângulo retângulo à esquerda, com hipotenusa 0,5 km e ângulo de 60°: a projeção na base é x = 0,5 · cos 60° = 0,5 · 0,5 = 0,25 km, e a altura é h = 0,5 · sen 60° = 0,5 · (√3 / 2) = √3 / 4 km (logo, h² = 3/16 = 0,1875).",
      "No triângulo retângulo à direita, com hipotenusa 0,7 km e cateto h: pelo Teorema de Pitágoras, y² = 0,7² − h² = 0,49 − 0,1875 = 0,3025 ⇒ y = √0,3025 = 0,55 km.",
      "A base total do triângulo vale c = x + y = 0,25 + 0,55 = 0,80 km.",
      "Somando os três lados, o perímetro é P = 0,5 + 0,7 + 0,8 = 2,0 km."
    ],
    "alternativasErradas": {
      "A": "Incorreta: 1,5 km corresponderia a uma base de apenas 0,3 km.",
      "B": "Incorreta: 1,6 km corresponderia a uma base de 0,4 km.",
      "C": "Incorreta: 1,8 km corresponderia a uma base de 0,6 km.",
      "E": "Incorreta: 2,3 km superestima a medida da base."
    }
  },
  "2024_p2_q31": {
    "status": "verificada",
    "ideiaChave": "Com base c = 0,8 km (calculada na questão anterior) e altura h = 0,5·sen 60° = √3/4 ≈ 0,425 km, a área do triângulo é A = (c·h)/2 = 0,170 km².",
    "passos": [
      "Da geometria da figura (resolvida na questão 30), a base mede c = 0,8 km.",
      "A altura relativa à base é h = 0,5 · sen 60° = 0,5 · (√3 / 2) = √3 / 4.",
      "Usando √3 = 1,7, temos h = 1,7 / 4 = 0,425 km.",
      "Calculamos a área do triângulo: A = (base · altura) / 2 = (0,8 · 0,425) / 2 = 0,4 · 0,425 = 0,170 km²."
    ],
    "alternativasErradas": {
      "B": "Incorreta: 0,200 km² não corresponde ao produto (0,8 · 0,425) / 2.",
      "C": "Incorreta: 0,250 km² superestima a área.",
      "D": "Incorreta: 0,340 km² é o valor de base · altura sem dividir por 2.",
      "E": "Incorreta: 0,425 é o valor numérico da altura h em km, não da área."
    }
  },
  "2024_p2_q32": {
    "status": "verificada",
    "ideiaChave": "Calor é energia térmica em trânsito transferida espontaneamente do corpo de maior temperatura para o corpo de menor temperatura; corpos não 'armazenam calor'.",
    "passos": [
      "Na Física, calor não é uma forma de energia contida no corpo (isso é energia interna), mas sim energia em transferência devido a uma diferença de temperatura.",
      "Pela Segunda Lei da Termodinâmica, o fluxo espontâneo de calor ocorre sempre do corpo de maior temperatura para o corpo de menor temperatura."
    ],
    "alternativasErradas": {
      "A": "Incorreta: a energia cinética total das partículas compõe a energia interna do corpo, não o calor.",
      "B": "Incorreta: um corpo não armazena calor; a temperatura está ligada à energia cinética média de agitação das partículas.",
      "C": "Incorreta: a energia vibratória das partículas também faz parte da energia interna, não do calor.",
      "D": "Incorreta: temperatura não é 'quente' ou 'fria', mas sim maior/mais alta ou menor/mais baixa."
    }
  },
  "2024_p2_q33": {
    "status": "verificada",
    "ideiaChave": "Ordenando os 9 valores do mapa, a mediana é o 5º termo (688 km²), a média é a soma dividida por 9 (1.084,67 km²) e a amplitude total é máximo menos mínimo (3.862 − 8 = 3.854 km²).",
    "passos": [
      "Listando os 9 estados em ordem crescente de área desmatada (km²): 8 (AP), 21 (TO), 215 (MA), 617 (RR), 688 (AC), 1.245 (RO), 1.421 (AM), 1.685 (MT), 3.862 (PA).",
      "Analisando I (mediana): como há 9 dados, a mediana é o 5º valor ordenado, que é 688 km² (I é correta).",
      "Analisando II (média aritmética): soma = 8 + 21 + 215 + 617 + 688 + 1.245 + 1.421 + 1.685 + 3.862 = 9.762 km². Dividindo por 9: 9.762 / 9 = 1.084,666... ≈ 1.084,67 km² (II é correta).",
      "Analisando III (amplitude total): diferença entre o maior e o menor valor = 3.862 − 8 = 3.854 km², e não 3.862 km² (III é incorreta).",
      "Logo, estão corretas apenas I e II."
    ],
    "alternativasErradas": {
      "A": "Incorreta, pois omite II, que também está correta.",
      "B": "Incorreta, pois omite I, que também está correta.",
      "C": "Incorreta, pois III é falsa (confunde amplitude com valor máximo).",
      "E": "Incorreta, pois inclui III (falsa) e omite I (correta)."
    }
  },
  "2024_p2_q34": {
    "status": "verificada",
    "ideiaChave": "Somando diretamente os valores da tabela: AM + PA + MT superam 70%, AM + RO + AC ficam abaixo do Pará, e o Pará supera o dobro do segundo colocado (Mato Grosso).",
    "passos": [
      "Analisando I: somando as contribuições percentuais de Amazonas (14,56%), Pará (39,56%) e Mato Grosso (17,26%), obtemos 14,56 + 39,56 + 17,26 = 71,38%, que é maior que 70% (I é correta).",
      "Analisando II: somando as áreas de Amazonas (1.421), Rondônia (1.245) e Acre (688), obtemos 1.421 + 1.245 + 688 = 3.354 km², valor menor que o do Pará (3.862 km²) (II é incorreta).",
      "Analisando III: o segundo estado com maior desmatamento é Mato Grosso (1.685 km²), cujo dobro é 3.370 km². Como o Pará registrou 3.862 km² (> 3.370 km²), teve mais que o dobro de qualquer outro estado (III é correta).",
      "Portanto, estão corretas apenas I e III."
    ],
    "alternativasErradas": {
      "A": "Incorreta, pois omite III, que também é correta.",
      "B": "Incorreta, pois II é falsa (3.354 < 3.862).",
      "C": "Incorreta, pois omite I, que também é correta.",
      "E": "Incorreta, pois inclui II (falsa) e omite I (correta)."
    }
  },
  "2024_p2_q35": {
    "status": "verificada",
    "ideiaChave": "O efeito estufa é um fenômeno natural ligado ao ciclo do carbono: o aumento da concentração atmosférica de CO2 intensifica a retenção de calor (radiação infravermelha) na superfície terrestre.",
    "passos": [
      "Gases de efeito estufa, como o CO2 e o vapor d'água, absorvem parte da radiação infravermelha emitida pela superfície terrestre, mantendo o planeta aquecido.",
      "Ao elevar a concentração de CO2 na atmosfera (por exemplo, via desmatamento e queima de combustíveis fósseis), intensifica-se essa retenção de calor, elevando a temperatura média global."
    ],
    "alternativasErradas": {
      "A": "Incorreta: o efeito estufa é um fenômeno natural anterior à Revolução Industrial; a ação humana o intensificou, não o criou.",
      "C": "Incorreta: o gás hélio (gás nobre) não atua como gás de efeito estufa.",
      "D": "Incorreta: os gases de efeito estufa retêm radiação infravermelha emitida pela superfície terrestre, não radiação ultravioleta.",
      "E": "Incorreta: sem efeito estufa, a temperatura média da Terra cairia drasticamente (para cerca de −18 °C), com enormes variações térmicas entre dia e noite."
    }
  },
  "2024_p2_q36": {
    "status": "verificada",
    "ideiaChave": "Segundo o texto, os jogos indígenas são práticas lúdicas e cerimoniais específicas de cada etnia, sem foco na vitória a qualquer custo, visando socialização, cooperação, formação de guerreiros e vivências coletivas.",
    "passos": [
      "Analisando I: incorreta, pois o texto destaca que os jogos têm características específicas de cada etnia, com aprendizado específico e regras dinamicamente estabelecidas, e não 'uma mesma série de habilidades' igual em todas as etnias.",
      "Analisando II: incorreta, pois o texto afirma explicitamente que 'não existem necessariamente ganhadores/perdedores e nem requerem premiação, exceto prestígio', contrariando a ideia de 'vitória a qualquer custo'.",
      "Analisando III: correta, pois o texto afirma que os jogos visam 'a formação de guerreiros' e que a participação 'promove experiências que são incorporadas pelo grupo e pelo indivíduo'.",
      "Logo, apenas III está correta."
    ],
    "alternativasErradas": {
      "A": "Incorreta, pois I é falsa.",
      "C": "Incorreta, pois I e II são falsas.",
      "D": "Incorreta, pois inclui II, que contradiz o texto.",
      "E": "Incorreta, pois inclui I e II, que são falsas."
    }
  },
  "2024_p2_q37": {
    "status": "anulada",
    "aviso": "Esta questão foi oficialmente anulada pela UFSM. Por isso, não há alternativa correta definida."
  },
  "2024_p2_q38_espanhol": {
    "status": "verificada",
    "ideiaChave": "No texto, a bioeconomia é definida pela produção, uso, conservação e regeneração sustentável de recursos biológicos unindo preservação e desenvolvimento; já 'enfrentamento' e 'meios de combate' referem-se à insegurança alimentar, não à bioeconomia.",
    "passos": [
      "Analisando I (incorreta): o texto atribui o enfoque multidimensional e cooperativo (com empoderamento de mulheres, indígenas e afrodescendentes) ao enfrentamento da insegurança alimentar, e não ao 'enfrentamento' da bioeconomia.",
      "Analisando II (correta): Luiz Carlos Beduschi define a bioeconomia na Amazônia como a fusão entre desenvolvimento econômico e conservação ambiental, gerando emprego digno e segurança para povos indígenas, comunidades tradicionais e afrodescendentes.",
      "Analisando III (incorreta): novamente, a afirmativa fala em 'meios de combate' (expressão usada para combater a insegurança alimentar, não para combater a bioeconomia).",
      "Analisando IV (correta): reproduz diretamente a definição da FAO no primeiro parágrafo ('producción, utilización, conservación y regeneración de recursos biológicos' para soluções e economia sustentáveis).",
      "Portanto, estão corretas apenas II e IV."
    ],
    "alternativasErradas": {
      "A": "Incorreta, pois I e III trocam o referente 'insegurança alimentar' por 'bioeconomia'.",
      "B": "Incorreta, pois inclui I (falsa) e omite II (correta).",
      "C": "Incorreta, pois inclui III (falsa) e omite IV (correta).",
      "E": "Incorreta, pois inclui I, que é falsa."
    }
  },
  "2024_p2_q39_espanhol": {
    "status": "verificada",
    "ideiaChave": "Evitar que a bioeconomia seja 'vino viejo en botella nueva' significa garantir que a preservação da natureza seja um princípio real e estruturante das ações econômicas, e não apenas um rótulo novo para velhas práticas.",
    "passos": [
      "A expressão idiomática 'vino viejo en botella nueva' critica mudanças meramente superficiais, em que antigas práticas continuam intactas sob um nome novo.",
      "No parágrafo seguinte, o entrevistado explica exatamente o que pretende evitar: quer construir uma economia efetivamente baseada em princípios e valores que coloquem a conservação da natureza como 'passaporte para o futuro', e não como obstáculo ou mero adorno.",
      "Isso corresponde à alternativa B: a preservação da natureza deve ser um princípio essencial que orienta a economia, e não um aspecto figurativo."
    ],
    "alternativasErradas": {
      "A": "Incorreta: propõe justamente manter a economia tradicional na essência apenas com nova apresentação (o exato oposto do que o texto defende).",
      "C": "Incorreta: o texto afirma que é possível e necessário conciliar economia e conservação, não que a economia obstaculiza inevitavelmente a preservação.",
      "D": "Incorreta: o entrevistado não diz ser inviável vincular preservação e economia; ao contrário, propõe fundi-las na bioeconomia.",
      "E": "Incorreta: o texto não propõe eliminar a noção de economia nem dar apenas 'nova roupagem' a conceitos tradicionais."
    }
  },
  "2024_p2_q40_espanhol": {
    "status": "verificada",
    "ideiaChave": "Na charge, a floresta rejeita a proposta mercantil ('¿Nos sentamos a negociar?') afirmando que 'esto [a natureza/floresta] no es un negocio', opondo preservação à lógica comercial.",
    "passos": [
      "1ª afirmativa (F): embora 'negociar' e 'negocio' pertençam ao mesmo campo lexical, na charge eles são contrapostos criticamente para rejeitar — e não harmonizar — a submissão da natureza à visão econômica tradicional.",
      "2ª afirmativa (V): o pronome demonstrativo 'esto' remete diretamente à materialidade visual (imagética) da floresta/natureza representada na charge.",
      "3ª afirmativa (F): o alvo da crítica da charge é a postura empresarial mercantilista que trata a floresta como negócio, e não uma suposta 'intransigência' ambientalista frente à bioeconomia.",
      "A sequência correta é F – V – F."
    ],
    "alternativasErradas": {
      "A": "Incorreta, pois inverte todas as três afirmativas.",
      "B": "Incorreta, pois marca a 1ª como verdadeira e a 2ª como falsa.",
      "C": "Incorreta, pois marca a 3ª afirmativa como verdadeira.",
      "E": "Incorreta, pois marca a 2ª como falsa e a 3ª como verdadeira."
    }
  },
  "2024_p2_q38_ingles": {
    "status": "verificada",
    "ideiaChave": "O enunciado pede os 'motivos da importância' da Amazônia segundo o texto: ela abriga 10% das espécies conhecidas (não de toda a vida selvagem), a destruição rápida é uma ameaça (não um motivo de importância), e o mundo depende dela para recursos e para o combate à crise climática.",
    "passos": [
      "1ª afirmativa (F): o texto diz '10% of all the wildlife species we know about – and probably a lot that we don't know yet', ou seja, 10% das espécies conhecidas, e não de toda a vida selvagem existente no planeta.",
      "2ª afirmativa (F): embora o texto mencione a destruição rápida, isso constitui uma ameaça/problema enfrentado pela floresta, e não um 'motivo da importância' dela.",
      "3ª afirmativa (V): o texto afirma que pessoas no mundo todo e localmente dependem da floresta para alimento, água, madeira e medicamentos ('people around the world, as well as locally, depend on the rainforest. Not just for food, water, wood and medicines...').",
      "4ª afirmativa (V): o texto conclui que não é possível enfrentar a crise climática sem o papel vital da Amazônia ('We cannot tackle the climate crisis without the Amazon's vital life-sustaining role.').",
      "A sequência correta é F – F – V – V."
    ],
    "alternativasErradas": {
      "A": "Incorreta, pois marca a 4ª afirmativa como falsa.",
      "B": "Incorreta, pois inverte todas as quatro afirmativas.",
      "D": "Incorreta, pois marca a 2ª afirmativa como verdadeira (destruição rápida não é motivo de importância).",
      "E": "Incorreta, pois marca a 1ª e a 2ª como verdadeiras e a 3ª como falsa."
    }
  },
  "2024_p2_q39_ingles": {
    "status": "verificada",
    "ideiaChave": "Os três excertos retratam a devastação da Amazônia sem explicitar seus agentes (usando voz passiva e nominalizações) e empregam intensificadores/adjetivos que reforçam o tom de denúncia.",
    "passos": [
      "Analisando I: os três trechos tratam diretamente da destruição, desmatamento, queimadas e ameaças à Floresta Amazônica e terras protegidas (I é correta).",
      "Analisando II: em 'are being destroyed' (voz passiva sem agente), 'Deforestation and fires remain...' e 'face increasing threats', não se nomeiam explicitamente os autores/responsáveis por essas ações (II é correta).",
      "Analisando III: os termos 'huge' (enormes), 'so fast' (tão rápido), 'dangerously' (perigosamente) e 'increasing' (crescentes) intensificam a gravidade do cenário e acentuam o tom de alerta e denúncia (III é correta).",
      "Portanto, I, II e III estão corretas."
    ],
    "alternativasErradas": {
      "A": "Incorreta, pois II e III também estão corretas.",
      "B": "Incorreta, pois I e II também estão corretas.",
      "C": "Incorreta, pois III também está correta.",
      "D": "Incorreta, pois I também está correta."
    }
  },
  "2024_p2_q40_ingles": {
    "status": "verificada",
    "ideiaChave": "Em inglês, a forma direta de um comando é expressa pelo modo imperativo, iniciado diretamente pelo verbo em sua forma base ('Help...').",
    "passos": [
      "A frase 'It needs our help more than ever.' expressa uma necessidade que funciona indiretamente como apelo/comando.",
      "Para transformar esse apelo em um comando direto em inglês, utiliza-se o modo imperativo na forma afirmativa, iniciando pelo verbo sem sujeito explícito: 'Help the Amazon rainforest.'"
    ],
    "alternativasErradas": {
      "B": "Incorreta: 'Let's help...' expressa convite/sugestão inclusiva (1ª pessoa do plural), não comando direto.",
      "C": "Incorreta: 'Could you help...?' é um pedido polido/indireto em forma interrogativa.",
      "D": "Incorreta: 'We must help...' é uma frase declarativa expressando obrigação com verbo modal.",
      "E": "Incorreta: 'We should help...' é uma frase declarativa expressando conselho/recomendação com verbo modal."
    }
  },
  "2024_p3_q01": {
    "status": "verificada",
    "ideiaChave": "Na tirinha, os óculos simbolizam a cultura como uma lente historicamente construída por um grupo social — não um olhar 'natural' —, e limpar as lentes representa retirar preconceitos para reconhecer a diversidade de olhares.",
    "passos": [
      "1ª afirmativa (V): No quadrinho 1 ('A cultura é como uns óculos que usamos para enxergar o mundo'), a metáfora dos óculos compara a cultura a um filtro/lente que media nossa percepção da realidade.",
      "2ª afirmativa (F): No quadrinho 2 ('Muita gente acha que esse olhar é natural...'), o texto critica justamente a ilusão de naturalidade. Achar o olhar natural impede — e não permite — perceber os elementos culturais por trás dele.",
      "3ª afirmativa (V): No quadrinho 3, dentro das lentes dos óculos aparecem elementos constitutivos da cultura de um grupo social: valores, símbolos, normas e ideias.",
      "4ª afirmativa (V): No quadrinho 4, a imagem de uma pessoa limpando uma das lentes acompanha o enunciado sobre retirar os preconceitos e reconhecer a diversidade de olhares.",
      "Sequência correta: V – F – V – V (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Classifica erroneamente a 2ª afirmativa como verdadeira e a 3ª como falsa.",
      "B": "Classifica erroneamente a 3ª e a 4ª afirmativas como falsas.",
      "D": "Classifica erroneamente a 1ª afirmativa como falsa.",
      "E": "Inverte os valores da 1ª, 2ª e 4ª afirmativas."
    }
  },
  "2024_p3_q02": {
    "status": "verificada",
    "ideiaChave": "Na voz passiva sintética (verbo transitivo direto + partícula apassivadora 'se'), o verbo deve concordar em número e pessoa com o sujeito paciente.",
    "passos": [
      "Em 'uns óculos que usamos', o pronome relativo 'que' retoma o antecedente plural 'uns óculos'.",
      "Ao reescrever com a partícula apassivadora 'se', 'que' (referente a 'uns óculos') passa a funcionar como sujeito paciente plural.",
      "Pela norma-padrão, o verbo deve ir para o plural: 'uns óculos que se usam', e não 'que se usa'.",
      "Portanto, a reescrita da alternativa B está em desacordo com a norma-padrão."
    ],
    "alternativasErradas": {
      "A": "Está correta: 'o mundo' é sujeito paciente singular, concordando com 'enxergue'.",
      "C": "Está correta: 'esse olhar' é sujeito paciente singular, concordando com 'constrói-se'.",
      "D": "Está correta: 'os preconceitos' é sujeito paciente plural, concordando com 'retirem'.",
      "E": "Está correta: o núcleo do sujeito paciente é 'diversidade' (singular), concordando com 'reconheça'."
    }
  },
  "2024_p3_q03": {
    "status": "verificada",
    "ideiaChave": "A preservação e o reconhecimento da diversidade cultural brasileira abrangem tradições populares e indígenas, conhecimentos tradicionais ligados à natureza sustentável, a matriz africana e a defesa dos direitos humanos.",
    "passos": [
      "Afirmativa I (Correta): Valorizar tradições, artes, costumes e expressões populares e indígenas é essencial para preservar a pluralidade cultural do país.",
      "Afirmativa II (Correta): A sustentabilidade nas reservas naturais e a valorização do conhecimento tradicional sobre a natureza integram a proteção cultural e socioambiental.",
      "Afirmativa III (Correta): Reconhecer a influência africana, consolidar os direitos humanos e combater a discriminação são pilares fundamentais para afirmar a diversidade cultural brasileira.",
      "Logo, I, II e III estão corretas (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Ignora que as afirmativas II e III também são verdadeiras.",
      "B": "Ignora que as afirmativas I e III também são verdadeiras.",
      "C": "Exclui incorretamente a afirmativa II.",
      "D": "Exclui incorretamente a afirmativa I."
    }
  },
  "2024_p3_q04": {
    "status": "verificada",
    "ideiaChave": "Em 'Morte e Vida Severina', a condição 'severina' transcende os limites regionais do Nordeste e simboliza a desigualdade socioeconômica e a desnutrição presentes em todo o Brasil.",
    "passos": [
      "1ª afirmativa (F): O advérbio 'apenas' restringe indevidamente a expressão 'vida severina' ao Nordeste; a obra universaliza a condição de vulnerabilidade e miséria, presente em diversos 'brasis'.",
      "2ª afirmativa (V): Assim como a diversidade cultural se estende por todo o território, os problemas socioeconômicos e os 'severinos' existem em todas as regiões do país.",
      "3ª afirmativa (V): A metáfora 'sangue com pouca tinta' remete à anemia e à desnutrição, problemas que não se limitam à caatinga, atingindo populações vulneráveis em todo o Brasil.",
      "Sequência correta: F – V – V (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Classifica erroneamente a 1ª como verdadeira e a 3ª como falsa.",
      "B": "Classifica erroneamente a 1ª como verdadeira e a 2ª como falsa.",
      "C": "Classifica erroneamente a 3ª afirmativa como falsa.",
      "D": "Classifica erroneamente a 2ª afirmativa como falsa."
    }
  },
  "2024_p3_q05": {
    "status": "verificada",
    "ideiaChave": "A dificuldade de muitos brasileiros na autodeclaração de cor ou raça no censo decorre da intensa miscigenação e da diversidade étnica formadora do país.",
    "passos": [
      "O Brasil formou-se historicamente pelo encontro (muitas vezes assimétrico) de povos indígenas, africanos e europeus, além de fluxos migratórios posteriores.",
      "Essa intensa miscigenação gera grande variedade de fenótipos e identidades, fazendo com que muitos entrevistados tenham dúvida ao se enquadrar nas categorias do IBGE.",
      "Assim, a alternativa B explica corretamente a dificuldade mencionada no excerto."
    ],
    "alternativasErradas": {
      "A": "O racismo estrutural não foi superado no Brasil.",
      "C": "O preconceito e a discriminação herdados do período colonial não foram suplantados.",
      "D": "Os fluxos migratórios recentes não são a causa principal da complexidade histórica da autodeclaração racial brasileira.",
      "E": "A concentração populacional litorânea é um fator geográfico/demográfico, não a causa da dificuldade de identificação racial."
    }
  },
  "2024_p3_q06": {
    "status": "verificada",
    "ideiaChave": "O processo histórico brasileiro não resultou em homogeneidade cultural; ao contrário, produziu intensa pluralidade, sincretismo e diversidade linguística e religiosa.",
    "passos": [
      "A questão pede a característica que NÃO (EXCETO) foi legada pelo processo histórico de mestiçagem e violência colonial no Brasil.",
      "Apesar da imposição da língua portuguesa e do catolicismo romano, o Brasil nunca atingiu uma 'homogeneidade cultural': houve resistência, sincretismo religioso e incorporação de vocabulário e práticas indígenas e africanas.",
      "As demais alternativas descrevem corretamente legados históricos reais (diversidade cultural, mestiçagem genética, preconceito racial e desigualdade social entre brancos e não brancos).",
      "Logo, a exceção é a alternativa B."
    ],
    "alternativasErradas": {
      "A": "É um legado real: a mistura de matrizes gerou rica diversidade culinária, musical e regional.",
      "C": "É um legado real: a mestiçagem genética resultou de relações consensuais e violentas no período colonial.",
      "D": "É um legado real: o mito da superioridade branca perpetuou o preconceito contra negros e indígenas.",
      "E": "É um legado real: o passado escravista deixou profundas desigualdades socioeconômicas raciais."
    }
  },
  "2024_p3_q07": {
    "status": "verificada",
    "ideiaChave": "A figura mostra a anáfase I da meiose (separação de cromossomos homólogos recombinados), etapa inicial de uma divisão reducional que origina gametas haploides.",
    "passos": [
      "1ª afirmativa (V): Os gametas humanos são produzidos por meiose, divisão celular composta por duas etapas sucessivas: meiose I e meiose II.",
      "2ª afirmativa (V): Na figura, os cromossomos ainda são duplicados (com duas cromátides) e exibem segmentos trocados (crossing-over), sendo puxados para polos opostos — trata-se da separação de cromossomos homólogos na meiose I.",
      "3ª afirmativa (F): Na meiose II há separação das cromátides-irmãs, mas o resultado são células haploides (n), com metade do número de cromossomos das células somáticas diploides (2n).",
      "4ª afirmativa (V): O afastamento dos cromossomos em direção aos polos opostos da célula caracteriza a anáfase (especificamente anáfase I).",
      "Sequência correta: V – V – F – V (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Classifica erroneamente a 1ª como falsa e a 3ª como verdadeira.",
      "B": "Classifica erroneamente a 2ª e a 4ª como falsas e a 3ª como verdadeira.",
      "D": "Classifica erroneamente a 2ª como falsa e a 3ª como verdadeira.",
      "E": "Classifica erroneamente a 1ª e a 4ª como falsas."
    }
  },
  "2024_p3_q08": {
    "status": "verificada",
    "ideiaChave": "Mutações alteram a sequência de nucleotídeos do DNA (espontaneamente ou por agentes mutagênicos); a recombinação (crossing-over) ocorre na meiose I entre homólogos pareados; ambas geram variabilidade genética.",
    "passos": [
      "1º item (1 - Apenas mutação): A substituição de um par de nucleotídeos em um ponto específico do DNA define uma mutação gênica pontual.",
      "2º item (1 - Apenas mutação): Ocorre espontaneamente ao acaso ou por indução de agentes mutagênicos externos, como a radiação ultravioleta.",
      "3º item (2 - Apenas recombinação): O crossing-over (permuta) é um fenômeno típico da prófase I da meiose I.",
      "4º item (3 - Mutação e recombinação): Tanto mutações quanto recombinação produzem variabilidade genética sobre a qual atua a seleção natural.",
      "5º item (2 - Apenas recombinação): Ocorre na fase inicial da gametogênese (prófase I) e depende do pareamento (sinapse) dos cromossomos homólogos.",
      "Sequência correta: 1 – 1 – 2 – 3 – 2 (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Atribui erroneamente agentes mutagênicos à recombinação e restringe a produção de variabilidade apenas à mutação.",
      "B": "Associa agentes mutagênicos à recombinação e erra o 4º e o 5º itens.",
      "C": "Associa substituição de nucleotídeos também à recombinação e troca mutação por recombinação nos demais itens.",
      "E": "Inverte completamente os conceitos de mutação e recombinação."
    }
  },
  "2024_p3_q09": {
    "status": "verificada",
    "ideiaChave": "O enunciado delimita o período entre a segunda metade do século XIX e a Primeira República (até 1930), tornando anacrônica qualquer menção ao governo Vargas (1930–1945).",
    "passos": [
      "A questão pede a afirmativa que NÃO (EXCETO) corresponde às razões da imigração para o Brasil entre a segunda metade do século XIX e a Primeira República.",
      "O governo Vargas iniciou-se apenas em 1930 (após a Primeira República) e, além disso, adotou medidas restritivas à imigração (como a Lei de Cotas de 1934), não sendo razão das grandes levas imigratórias daquele período.",
      "As demais alternativas descrevem fatores reais de expulsão na Europa/Ásia e de atração/política de branqueamento no Brasil imperial e na Primeira República.",
      "Portanto, a exceção é a alternativa C."
    ],
    "alternativasErradas": {
      "A": "É verdadeira: muitos imigrantes eram camponeses sem terra ou trabalhadores deslocados pela industrialização europeia.",
      "B": "É verdadeira: propagandas, navios a vapor e crescimento demográfico impulsionaram a emigração em massa.",
      "D": "É verdadeira: a busca por melhores condições de vida motivava a travessia apesar das incertezas.",
      "E": "É verdadeira: as elites brasileiras marginalizaram a população negra pós-abolição e estimularam a imigração europeia sob ideais de branqueamento."
    }
  },
  "2024_p3_q10": {
    "status": "verificada",
    "ideiaChave": "A glicose de cadeia aberta é uma aldo-hexose com 4 carbonos quirais (C2 a C5), 4 carbonos secundários, grupos hidroxila em carbonos saturados (álcool) e um grupo aldeído (C1).",
    "passos": [
      "Afirmativa I (Correta): Os carbonos C2, C3, C4 e C5 estão ligados a quatro ligantes distintos, sendo carbonos quirais (assimétricos), o que confere isomeria óptica (enantiômeros).",
      "Afirmativa II (Correta): Os grupos –OH estão ligados diretamente a carbonos saturados (sp³), caracterizando a função álcool.",
      "Afirmativa III (Incorreta): Carbonos secundários são aqueles ligados a exatamente dois outros átomos de carbono. Na glicose aberta, há quatro carbonos secundários (C2, C3, C4 e C5), e não três.",
      "Afirmativa IV (Correta): A molécula apresenta a função aldeído (–CHO no C1) e a função álcool (grupos –OH nos demais carbonos).",
      "Estão corretas apenas I, II e IV (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Omite a afirmativa IV, que também é correta.",
      "B": "Inclui incorretamente a afirmativa III e omite II e IV.",
      "C": "Omite a afirmativa I, que também é correta.",
      "D": "Inclui incorretamente a afirmativa III e omite I e II."
    }
  },
  "2024_p3_q11": {
    "status": "verificada",
    "ideiaChave": "A tirosina é um aminoácido aromático que contém um grupo hidroxila ligado ao anel benzênico (fenol), um grupo carboxila (ácido carboxílico) e um grupo amino ligado a carbono saturado (amina).",
    "passos": [
      "Na parte inferior da fórmula estrutural, o grupo –OH está ligado diretamente ao anel benzênico: função fenol.",
      "No canto superior esquerdo, observa-se o grupo –COOH (C=O ligado a –OH): função ácido carboxílico.",
      "No canto superior direito, observa-se o grupo –NH₂ ligado a um carbono saturado (não carbonílico): função amina.",
      "Logo, as funções orgânicas presentes são fenol, ácido carboxílico e amina (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Erra ao identificar amida: o nitrogênio não está ligado diretamente à carbonila (C=O).",
      "B": "Erra ao identificar cetona e omitir o fenol.",
      "C": "Erra ao identificar éster e cetona, que não existem na estrutura.",
      "D": "Erra ao identificar cetona em vez de ácido carboxílico."
    }
  },
  "2024_p3_q12": {
    "status": "verificada",
    "ideiaChave": "Pela refração da luz ao passar da água (mais refringente) para o ar (menos refringente), o raio se afasta da normal, fazendo o peixe parecer mais raso (imagem em C) do que realmente está (posição real em D).",
    "passos": [
      "Afirmativa I (Incorreta): O peixe real está na posição mais funda (D). A posição C é a imagem aparente (virtual), formada pelo prolongamento retilíneo do raio refratado B-A.",
      "Afirmativa II (Correta): A luz refletida pelo peixe parte de D, atinge a superfície da água em B, refrata afastando-se da normal ao entrar no ar e alcança o olho do pescador em A (trajetória D-B-A).",
      "Afirmativa III (Incorreta): O olho humano não emite raios de luz para enxergar; ele recebe a luz refletida pelos objetos. A linha A-D indica apenas a direção em que o pescador aponta a flecha.",
      "Está correta apenas II (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Considera incorretamente que o peixe real está na posição aparente C.",
      "C": "Considera incorretamente que o olho emite raios de luz.",
      "D": "Considera incorretamente I e III como verdadeiras.",
      "E": "Inclui incorretamente a afirmativa III."
    }
  },
  "2024_p3_q13": {
    "status": "verificada",
    "ideiaChave": "Ao reduzir o comprimento do resistor ôhmico pela metade, sua resistência cai pela metade; mantendo-se a mesma tensão da tomada, a corrente elétrica e a potência dissipada dobram.",
    "passos": [
      "Pela 2ª Lei de Ohm (R = ρ·L/A), ao descartar metade do fio do resistor, o comprimento L cai para L/2, logo a nova resistência é R* = R/2.",
      "Como o ebulidor é ligado na mesma tomada, a diferença de potencial U permanece constante.",
      "Pela 1ª Lei de Ohm, a nova corrente é i* = U / R* = U / (R/2) = 2·(U/R) = 2i.",
      "A nova potência dissipada é P* = U² / R* = U² / (R/2) = 2·(U²/R) = 2P (ou P* = U·i* = U·2i = 2P).",
      "Portanto, i* = 2i e P* = 2P (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Inverte a relação de proporcionalidade: menor resistência sob mesma tensão aumenta a corrente e a potência, não diminui.",
      "B": "Erra a corrente ao reduzi-la pela metade.",
      "C": "Reduz erroneamente corrente e potência.",
      "E": "Acerta a corrente (2i), mas calcula erroneamente a potência como P/4."
    }
  },
  "2024_p3_q14": {
    "status": "verificada",
    "ideiaChave": "O volume de um tronco de cone reto é dado por V = (π·h/3)·(R² + R·r + r²), lembrando que a figura fornece os diâmetros das bases (40 cm e 30 cm), e não os raios.",
    "passos": [
      "Da figura, obtemos: diâmetro maior = 40 cm → raio maior R = 20 cm; diâmetro menor = 30 cm → raio menor r = 15 cm; altura h = 30 cm.",
      "Aplicando a fórmula do volume do tronco de cone: V = (π · h / 3) · (R² + R·r + r²).",
      "Calculamos o termo entre parênteses: R² + R·r + r² = 20² + 20·15 + 15² = 400 + 300 + 225 = 925.",
      "Substituindo π = 3,14 e h = 30: V = (3,14 · 30 / 3) · 925 = 31,4 · 925 = 29 045 cm³.",
      "Portanto, o volume da cesta é 29 045 cm³ (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Resulta de cálculo incorreto (por exemplo, usar fórmula de cilindro com raio médio ou omitir o termo R·r).",
      "C": "Corresponde a um valor aproximado de cilindro de raio 20 cm e altura 40 cm, sem aplicar a fórmula do tronco.",
      "D": "Resulta de esquecer a divisão por 3 na fórmula do tronco de cone (3 × 29 045 = 87 135).",
      "E": "Resulta de usar os diâmetros (40 e 30) no lugar dos raios (20 e 15), multiplicando o volume por 4 (4 × 29 045 = 116 180)."
    }
  },
  "2024_p3_q15": {
    "status": "verificada",
    "ideiaChave": "A exposição e as Ciências Sociais destacam a pluralidade de modos de ser indígena no mundo contemporâneo (na aldeia, na cidade, na universidade e em espaços de poder) e a importância de sua representatividade.",
    "passos": [
      "Tanto o cartaz quanto o texto enfatizam que existem múltiplas formas de ser e habitar o mundo como indígena (cidade, aldeia, universidade) e denunciam violações históricas de direitos.",
      "A criação do Ministério dos Povos Indígenas e a nomeação de uma mulher indígena para presidir a FUNAI ampliam a visibilidade, o reconhecimento e a representatividade indígena em espaços institucionais de poder, reforçando a pluralidade identitária.",
      "Logo, a alternativa A está correta."
    ],
    "alternativasErradas": {
      "B": "Contradiz o texto e a figura, que afirmam explicitamente que indígenas habitam a cidade, a aldeia e a universidade sem perder sua identidade.",
      "C": "A reserva de vagas é uma política de ação afirmativa voltada à reparação e inclusão, não uma violação de direitos.",
      "D": "O critério adotado pelo IBGE para classificação racial/indígena é a autodeclaração, não o local de nascimento ou a atividade econômica.",
      "E": "A demarcação de terras é um direito constitucional que protege territórios indígenas, sem restringir seu direito de ir e vir."
    }
  },
  "2024_p3_q16": {
    "status": "anulada",
    "aviso": "Esta questão foi oficialmente anulada pela UFSM. Por isso, não há alternativa correta definida."
  },
  "2024_p3_q17": {
    "status": "verificada",
    "ideiaChave": "As citações de Mário e Oswald de Andrade valorizam o primitivismo nativo e a miscigenação cultural brasileira da Primeira Geração Modernista; o poema 'Os Sapos' critica o Parnasianismo, não a Antropofagia.",
    "passos": [
      "Afirmativa I (Correta): A retomada da figura indígena ('tupi') pelos dois autores integra o Primitivismo Nativo, marca da primeira fase do Modernismo brasileiro.",
      "Afirmativa II (Correta): 'Um tupi tangendo um alaúde' e 'Tupi, or not tupi' fundem o elemento indígena a referências europeias (trovadorismo/Shakespeare), valorizando a miscigenação cultural.",
      "Afirmativa III (Incorreta): O poema 'Os Sapos', de Manuel Bandeira, recitado na Semana de Arte Moderna de 1922, satirizava o Parnasianismo; ele não popularizou a Antropofagia (movimento formulado por Oswald de Andrade em 1928).",
      "Estão corretas apenas I e II (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Omite a afirmativa II, que também está correta.",
      "B": "Omite a afirmativa I, que também está correta.",
      "C": "Considera incorretamente a afirmativa III como verdadeira.",
      "E": "Inclui incorretamente a afirmativa III e omite a I."
    }
  },
  "2024_p3_q18": {
    "status": "verificada",
    "ideiaChave": "Planificando a lateral do cilindro (largura 2πR = 20π cm e altura 15 cm), os 8 losangos amarelos ocupam exatamente metade da faixa central de 7 cm de altura, restando o restante da área lateral em azul.",
    "passos": [
      "O tambor é um cilindro de diâmetro 20 cm (raio R = 10 cm) e altura total h = 4 + 7 + 4 = 15 cm.",
      "A circunferência da base (largura da superfície lateral planificada) é C = 2πR = 20π cm.",
      "A área lateral total do tambor é A_total = C · h = 20π · 15 = 300π cm².",
      "A faixa central tem altura 7 cm e largura 20π cm, logo sua área é 7 · 20π = 140π cm². Como cada losango tem diagonal vertical 7 cm e diagonal horizontal (20π)/8 cm, a área dos 8 losangos amarelos é 8 · [7 · (20π/8) / 2] = 70π cm² (exatamente metade da faixa central).",
      "A área azul corresponde ao restante da lateral: A_azul = 300π − 70π = 230π cm².",
      "Portanto, as áreas amarelo e azul são 70π e 230π cm² (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Indica a área lateral total (300π) como se fosse a área azul, sem descontar os 70π dos losangos amarelos.",
      "C": "Usa a área inteira da faixa central (140π) como área amarela, esquecendo a divisão por 2 da área do losango.",
      "D": "Usa o diâmetro (20 cm) no lugar do raio na fórmula 2πR, dobrando todas as áreas.",
      "E": "Dobra a área total (600π) e ainda deixa de descontar a área amarela."
    }
  },
  "2024_p3_q19": {
    "status": "verificada",
    "ideiaChave": "No alto-falante, a corrente variável cria um campo magnético variável na bobina que interage com o ímã permanente, gerando uma força magnética que faz o cone vibrar e produzir ondas sonoras no ar.",
    "passos": [
      "Afirmativa I (Correta): O sinal elétrico (corrente variável) vindo do amplificador percorre a bobina e produz um campo magnético variável ao redor dela.",
      "Afirmativa II (Correta): Esse campo magnético variável interage com o campo magnético fixo do ímã permanente, gerando forças magnéticas de atração e repulsão.",
      "Afirmativa III (Incorreta): A interação dos dois campos magnéticos gera uma força mecânica (magnética) que movimenta a bobina e o cone — ela não gera diretamente ondas sonoras, e é a vibração do cone empurrando o ar que produz as ondas sonoras (não se trata de o cone 'amplificar' ondas já geradas pelos campos).",
      "Estão corretas apenas I e II (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Omite a afirmativa II, que é verdadeira.",
      "B": "Omite a afirmativa I, que é verdadeira.",
      "D": "Omite a afirmativa I e inclui incorretamente a III.",
      "E": "Inclui incorretamente a afirmativa III."
    }
  },
  "2024_p3_q20": {
    "status": "verificada",
    "ideiaChave": "A desidratação intramolecular do 2-metil-2-propanol é uma reação orgânica de eliminação, caracterizada pela saída de átomos ou grupos de átomos (H e OH, formando H₂O) de uma molécula, originando uma ligação pi.",
    "passos": [
      "Na reação mostrada, o 2-metil-2-propanol perde um grupo –OH de um carbono e um átomo de H de um carbono vizinho, eliminando uma molécula de água (H₂O) e formando o alceno isobutileno.",
      "Por definição, em toda reação orgânica de eliminação ocorre a saída de um átomo ou de um grupo de átomos de uma molécula, geralmente com formação de ligação insaturada (ligação pi).",
      "Logo, a alternativa C está correta."
    ],
    "alternativasErradas": {
      "A": "Erra ao afirmar que a parte eliminada forma sempre um composto orgânico; neste caso, forma-se água (H₂O), que é inorgânica.",
      "B": "Erra ao dizer que na desidratação perde-se uma molécula de álcool; perde-se uma molécula de água.",
      "D": "Erra ao dizer que se forma uma ligação sigma entre os carbonos; forma-se uma ligação pi (dupla ligação C=C).",
      "E": "Erra a função do catalisador: um catalisador aumenta a velocidade da reação (reduzindo a energia de ativação), e não a diminui."
    }
  },
  "2024_p3_q21": {
    "status": "verificada",
    "ideiaChave": "No modelo atômico de Bohr, os elétrons ocupam estados estacionários de energia quantizada e saltam de um estado a outro absorvendo ou emitindo radiação eletromagnética (fótons).",
    "passos": [
      "O calor das brasas fornece energia aos elétrons do sódio, promovendo-os a níveis de energia mais elevados (absorção).",
      "Ao retornarem a estados estacionários de menor energia, esses elétrons emitem fótons com energia igual à diferença entre os níveis, produzindo os lampejos de luz amarela característicos do sódio.",
      "Isso corresponde exatamente ao postulado de Bohr descrito na alternativa E."
    ],
    "alternativasErradas": {
      "A": "A energia do átomo muda justamente pela quantidade de energia do fóton emitido ou absorvido (ΔE = hf).",
      "B": "O conceito de orbitais pertence ao modelo quântico moderno (Schrödinger), não ao modelo de Bohr, que propôs órbitas circulares definidas.",
      "C": "Os elétrons mantêm-se ligados ao núcleo pela interação eletromagnética (força eletrostática), não pela interação nuclear fraca.",
      "D": "No modelo de Bohr, a energia do átomo é quantizada (só assume valores discretos), e não qualquer valor contínuo."
    }
  },
  "2024_p3_q22": {
    "status": "verificada",
    "ideiaChave": "Geoparques Mundiais da UNESCO são territórios de um ou mais municípios reconhecidos por seu patrimônio geológico, natural, científico e cultural, sem exigirem a construção de estruturas artificiais.",
    "passos": [
      "Afirmativa I (Correta): Geoparques abrangem territórios de um ou mais municípios (como a Quarta Colônia e Caçapava do Sul) que integram riqueza natural e diversidade cultural.",
      "Afirmativa II (Incorreta): O reconhecimento pela UNESCO baseia-se na relevância do patrimônio geológico e na gestão sustentável do território, não dependendo da construção de estruturas físicas artificiais.",
      "Afirmativa III (Correta): São áreas de importância integrada — geológica, paleontológica, arqueológica, histórica, científica, paisagística e cultural.",
      "Estão corretas apenas I e III (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Omite a afirmativa III, que também é correta.",
      "B": "Considera incorretamente a afirmativa II como verdadeira.",
      "D": "Inclui incorretamente a afirmativa II e omite a I.",
      "E": "Inclui incorretamente a afirmativa II."
    }
  },
  "2024_p3_q23": {
    "status": "verificada",
    "ideiaChave": "O patrimônio classifica-se em imaterial (intangível/expressões simbólicas), material (bens tangíveis/edificações), artístico (bens ligados à arte) e natural (riquezas da natureza).",
    "passos": [
      "1ª lacuna ('imaterial'): corresponde ao patrimônio intangível, formado por expressões simbólicas, saberes e práticas culturais.",
      "2ª lacuna ('material'): corresponde aos bens tangíveis, como museus, monumentos arquitetônicos (caso da Gare da Viação Férrea) e igrejas.",
      "3ª lacuna ('artístico'): reúne os bens relacionados às manifestações da arte.",
      "4ª lacuna ('natural'): reflete o conjunto de bens e paisagens da natureza intrínsecos de uma região.",
      "Sequência correta: imaterial – material – artístico – natural (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Troca todas as classificações de patrimônio entre si.",
      "B": "Confunde patrimônio material com natural e artístico com material.",
      "D": "Inverte material com imaterial e artístico com natural.",
      "E": "Inverte material com imaterial nas duas primeiras lacunas."
    }
  },
  "2024_p3_q24": {
    "status": "verificada",
    "ideiaChave": "Na leitura da tabela, é fundamental distinguir valores percentuais (%) de populações absolutas (obtidas multiplicando o percentual pela população total de 2010).",
    "passos": [
      "1ª afirmativa (F): Embora o Norte tenha o maior percentual de evangélicos em 2010 (28,5%), sua população absoluta de evangélicos (~4,52 milhões em 15,86 milhões) é muito menor que a do Sudeste (24,6% de 80,36 milhões ≈ 19,77 milhões).",
      "2ª afirmativa (V): Comparando 2000 e 2010 em todas as 5 regiões, houve aumento percentual em Evangélica, Outras e Sem religião (apenas Católica diminuiu em todas).",
      "3ª afirmativa (V): Em 2010, o Brasil tinha 190.755.799 habitantes e 8,0% sem religião: 190.755.799 × 0,08 = 15.260.464 pessoas (> 15 milhões).",
      "4ª afirmativa (V): Em 2010, o Sudeste tinha 59,5% de 80.364.410 ≈ 47,82 milhões de católicos, superando o Nordeste (72,2% de 53.081.950 ≈ 38,33 milhões) e todas as demais regiões.",
      "Sequência correta: F – V – V – V (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Confunde maior percentual com maior população absoluta na 1ª e na 4ª afirmativas.",
      "C": "Classifica erroneamente a 3ª afirmativa como falsa.",
      "D": "Classifica erroneamente a 1ª como verdadeira e a 2ª e 3ª como falsas.",
      "E": "Classifica erroneamente a 2ª e a 4ª afirmativas como falsas."
    }
  },
  "2024_p3_q25": {
    "status": "verificada",
    "ideiaChave": "O candomblé formou-se no Brasil reunindo divindades de diversos povos africanos, teve praticantes de diferentes origens étnico-raciais e sofreu histórica perseguição e intolerância religiosa.",
    "passos": [
      "1ª afirmativa (V): No Brasil, o candomblé articulou cultos a orixás, voduns e inquices oriundos de diferentes etnias africanas (iorubás, jejes, bantos, entre outros).",
      "2ª afirmativa (F): A presença de seguidores brancos evidencia justamente a circulação cultural e a miscigenação/interação étnica, e não que ela foi pouco significativa.",
      "3ª afirmativa (V): Historicamente, o candomblé agregou adeptos africanos, crioulos, pardos, mulatos e também brancos.",
      "4ª afirmativa (V): Religiões de matriz africana foram criminalizadas e perseguidas historicamente e ainda enfrentam intolerância religiosa.",
      "Sequência correta: V – F – V – V (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Inverte o valor lógico da 1ª, 2ª e 4ª afirmativas.",
      "C": "Classifica erroneamente a 3ª e a 4ª afirmativas como falsas.",
      "D": "Classifica erroneamente a 1ª afirmativa como falsa.",
      "E": "Classifica erroneamente a 2ª como verdadeira e a 3ª como falsa."
    }
  },
  "2024_p3_q26": {
    "status": "verificada",
    "ideiaChave": "A companhia aplica o valor necessário para o pagamento à vista (R$ 9.700,00) a juro simples de 0,7% ao mês por 5 meses e subtrai do montante final o valor pago a prazo (R$ 10.000,00).",
    "passos": [
      "Valor à vista com 3% de desconto: C = 10 000 × (1 − 0,03) = R$ 9 700,00.",
      "Aplicando R$ 9 700,00 a juro simples de 0,7% a.m. por 5 meses, a taxa acumulada é 5 × 0,7% = 3,5% (0,035).",
      "Juros rendidos: J = 9 700 × 0,035 = R$ 339,50.",
      "Montante ao final de 5 meses: M = 9 700,00 + 339,50 = R$ 10 039,50.",
      "Pagando os R$ 10 000,00 devidos, o lucro obtido é: 10 039,50 − 10 000,00 = R$ 39,50 (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Erro de cálculo ao estimar 0,35% de R$ 10 000,00.",
      "C": "Indica apenas os juros totais (R$ 339,50), sem descontar a diferença de R$ 300,00 que deixou de ser economizada no pagamento à vista.",
      "D": "Calcula 3,5% sobre R$ 10 000,00 (R$ 350,00) em vez de aplicar o valor à vista (R$ 9 700,00) e sem descontar os R$ 300,00.",
      "E": "Soma erroneamente valores de juros e desconto."
    }
  },
  "2024_p3_q27": {
    "status": "verificada",
    "ideiaChave": "A Arte Conceitual (anos 1960–1970) propôs a desmaterialização da obra e a primazia da ideia, distanciando-se da abstração geométrica formalista de Piet Mondrian e Ivan Serpa.",
    "passos": [
      "A questão pede a afirmativa INCORRETA sobre a arte conceitual.",
      "Piet Mondrian (Neoplasticismo, início do século XX) e Ivan Serpa (Concretismo brasileiro, anos 1950) são referências do formalismo e da abstração geométrica voltada à forma visual do objeto artístico — vertente distinta e anterior à desmaterialização proposta pela arte conceitual.",
      "As demais alternativas descrevem corretamente a arte conceitual: raízes em Duchamp/Dadaísmo, uso de novos meios (fotografia, vídeo, performance), engajamento político na ditadura brasileira e pioneirismo de Hélio Oiticica.",
      "Portanto, a incorreta é a alternativa A."
    ],
    "alternativasErradas": {
      "B": "É correta: os ready-mades de Duchamp e o Dadaísmo são precursores diretos da arte conceitual.",
      "C": "É correta: a arte conceitual incorporou fotografia, xérox, vídeo, textos e performance como meios expressivos.",
      "D": "É correta: no Brasil dos anos 1960–1970, a arte conceitual teve forte caráter político e crítico à ditadura militar.",
      "E": "É correta: Hélio Oiticica rompeu com o suporte tradicional em obras participativas como os Parangolés."
    }
  },
  "2024_p3_q28": {
    "status": "verificada",
    "ideiaChave": "O Discóbolo de Miron inaugura a representação do movimento na escultura grega clássica — característica retomada séculos depois pelo Futurismo — e expressa a busca pela performance esportiva entre os helenos.",
    "passos": [
      "1ª lacuna ('movimento'): Miron capturou o instante de máxima tensão corporal antes do lançamento do disco, marcando a busca pelo movimento na escultura clássica grega.",
      "2ª lacuna ('futurismo'): Movimento de vanguarda do início do século XX que tinha como marca central a representação do dinamismo, da velocidade e do movimento nas artes plásticas.",
      "3ª lacuna ('performance esportiva'): A definição dada no texto ('alcançar o maior resultado possível por meio do próprio esforço') corresponde à busca pela performance esportiva.",
      "4ª lacuna ('helenos'): Nome pelo qual eram conhecidos os gregos antigos, criadores dos Jogos Olímpicos e do ideal atlético retratado na estátua.",
      "Sequência correta: movimento – futurismo – performance esportiva – helenos (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Erra o movimento artístico (impressionismo foca na luz/cor, não no dinamismo escultórico) e o povo (egípcios em vez de helenos).",
      "B": "Erra equilíbrio, dadaísmo, glória eterna e romanos.",
      "D": "Erra ao usar 'equilíbrio' e 'glória eterna' (que não corresponde à definição de resultado máximo pelo próprio esforço).",
      "E": "Erra ao citar dadaísmo e romanos."
    }
  },
  "2024_p3_q29": {
    "status": "verificada",
    "ideiaChave": "O mascote Cauê (um sol) dos Jogos Pan-Americanos do Rio 2007 foi escolhido para evocar a imagem de um Brasil tropical, associada ao calor, à alegria e à hospitalidade.",
    "passos": [
      "O texto explica que a eleição do sol chamado Cauê 'invocou um país tropical, alinhando-se a uma determinada representação sobre o que é o Brasil', destacando natureza, clima, hospitalidade e mestiçagem.",
      "A alternativa D sintetiza diretamente essa representação simbólica associada ao mascote sol no contexto dos Jogos Pan-Americanos do Rio 2007.",
      "Logo, a alternativa D é a correta."
    ],
    "alternativasErradas": {
      "A": "O mascote representou uma imagem cultural/tropical do Brasil, não um papel geopolítico sobre a América do Sul.",
      "B": "O texto não trata da idealização histórica dos Jogos Pan-Americanos como integração de ex-colônias, mas sim da construção da identidade brasileira na edição de 2007.",
      "C": "O símbolo do país tropical foi usado para representar o Brasil como um todo, sem fazer ressalvas climáticas aos estados do Sul.",
      "E": "O nome indígena do mascote não significava que os indígenas sejam os 'únicos representantes' do Brasil; o texto menciona explicitamente a mestiçagem."
    }
  },
  "2024_p3_q30": {
    "status": "verificada",
    "ideiaChave": "Segundo Sueli Carneiro, o epistemicídio desqualifica e silencia os saberes e a racionalidade de grupos subjugados, sendo combatido — e não reforçado — por políticas de inclusão educacional como as cotas.",
    "passos": [
      "1ª afirmativa (F): A reserva de vagas (cotas) em instituições federais amplia o acesso de pretos, pardos, indígenas e pessoas com deficiência à educação superior, combatendo o epistemicídio em vez de contribuir para sua continuação.",
      "2ª afirmativa (V): O texto define o epistemicídio como a anulação, deslegitimação e bloqueio da circulação dos saberes produzidos por grupos oprimidos.",
      "3ª afirmativa (V): O trecho final aponta que o epistemicídio opera tanto pela negação da racionalidade do Outro quanto pela 'assimilação cultural que lhe é imposta' por grupos dominantes.",
      "Sequência correta: F – V – V (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Classifica erroneamente a 1ª como verdadeira e a 2ª como falsa.",
      "C": "Inverte os valores das três afirmativas.",
      "D": "Classifica erroneamente a 1ª como verdadeira e a 3ª como falsa.",
      "E": "Classifica erroneamente a 3ª afirmativa como falsa."
    }
  },
  "2024_p3_q31": {
    "status": "verificada",
    "ideiaChave": "No ciclo das Grandes Navegações (séculos XV–XVI), a expansão ibérica apoiou-se em Estados monárquicos centralizados, na lógica mercantilista e no cristianismo, resultando em extermínios deliberados ou não de povos não europeus.",
    "passos": [
      "Afirmativa I (Incorreta): A uniformização por padrões da moda e forma de vida urbana refere-se à globalização contemporânea, e não ao ciclo das navegações dos séculos XV–XVI aludido por Krenak.",
      "Afirmativa II (Correta): A precoce centralização monárquica em Portugal e na Espanha foi condição decisiva para o financiamento e a organização da expansão marítima ibérica.",
      "Afirmativa III (Correta): Desde o século XV, o contato colonial resultou tanto em violências e extermínios deliberados quanto no desaparecimento de povos por doenças e desestruturação cultural.",
      "Afirmativa IV (Correta): O projeto expansionista moderno articulava a lógica econômica mercantilista com a justificativa religiosa cristã (catequese/evangelização).",
      "Estão corretas apenas II, III e IV (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Considera incorretamente a afirmativa I como única verdadeira.",
      "B": "Inclui incorretamente I e omite II e IV.",
      "C": "Omite a afirmativa III, diretamente ligada ao texto de Krenak.",
      "E": "Inclui incorretamente a afirmativa I."
    }
  },
  "2024_p3_q32": {
    "status": "verificada",
    "ideiaChave": "Em um pentágono regular inscrito na circunferência, cada lado subtende um arco de 72°; usando ângulos inscritos (metade do arco) e a igualdade das diagonais, determinamos os ângulos e o triângulo isósceles.",
    "passos": [
      "Como o pentágono ABCDE é regular e inscrito, a circunferência fica dividida em 5 arcos iguais de 360° / 5 = 72° cada (AB = BC = CD = DE = EA = 72°).",
      "Afirmativa I (Incorreta): O ângulo interno BÂE é um ângulo inscrito que enxerga o arco BCDE (3 × 72° = 216°). Logo, BÂE = 216° / 2 = 108°, e não 72°.",
      "Afirmativa II (Correta): Os segmentos AC e AD são diagonais de um pentágono regular, portanto têm o mesmo comprimento (AC = AD). Assim, o triângulo ACD é isósceles.",
      "Afirmativa III (Correta): Os pontos F e J pertencem às diagonais AC e AD, respectivamente, de modo que FÂJ = CÂD. Como CÂD é ângulo inscrito que enxerga o arco CD (72°), temos FÂJ = 72° / 2 = 36°.",
      "Estão corretas apenas II e III (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Considera incorretamente o ângulo interno do pentágono regular como 72° (que na verdade é o ângulo central/externo).",
      "B": "Omite a afirmativa II, que também é correta.",
      "C": "Inclui incorretamente a afirmativa I e omite a III.",
      "E": "Inclui incorretamente a afirmativa I."
    }
  },
  "2024_p3_q33": {
    "status": "verificada",
    "ideiaChave": "DNA e RNA são polímeros de nucleotídeos (base nitrogenada + pentose + fosfato); o DNA duplica-se de modo semiconservativo antes da divisão celular, e o RNA é sintetizado por transcrição a partir de uma fita molde de DNA.",
    "passos": [
      "Afirmativa I (Correta): Tanto o DNA quanto o RNA são compostos por unidades chamadas nucleotídeos, cada qual contendo um grupo fosfato, uma pentose (desoxirribose ou ribose) e uma base nitrogenada.",
      "Afirmativa II (Correta): Na fase S da interfase (antes da divisão celular), o DNA passa por replicação semiconservativa, gerando duas moléculas-filhas cada uma com uma fita original e uma recém-sintetizada.",
      "Afirmativa III (Correta): Na transcrição, uma das fitas do DNA atua como molde para a enzima RNA polimerase sintetizar uma fita complementar de RNA.",
      "Logo, I, II e III estão corretas (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Omite as afirmativas II e III, que também são verdadeiras.",
      "B": "Omite as afirmativas I e III, que também são verdadeiras.",
      "C": "Omite a afirmativa III, que também é verdadeira.",
      "D": "Omite a afirmativa I, que também é verdadeira."
    }
  },
  "2024_p3_q34": {
    "status": "verificada",
    "ideiaChave": "Pais fenotipicamente normais com filhos afetados indicam herança autossômica recessiva: os pais (avós na geração I) são heterozigotos (Aa) e os descendentes afetados (II-1, II-2, III-1 e III-2) são homozigotos recessivos (aa).",
    "passos": [
      "Na geração I, os casais I-1 × I-2 e I-3 × I-4 não apresentam a característica, mas têm filhos afetados (II-1 e II-2). Isso caracteriza herança autossômica recessiva (1ª lacuna).",
      "Para manifestarem a característica recessiva, II-1 e II-2 precisam ser homozigotos recessivos (aa). Do cruzamento aa × aa, todos os filhos (III-1 e III-2) são obrigatoriamente homozigotos recessivos (aa) (2ª lacuna).",
      "Como os avós de III-1 e III-2 (I-1, I-2, I-3 e I-4) não apresentam a característica mas transmitiram o alelo 'a' aos filhos afetados, todos eles são heterozigotos (Aa) (3ª lacuna).",
      "Sequência correta: recessiva – homozigotos recessivos – heterozigotos (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Na herança dominante, pais sem a característica (aa × aa) não poderiam ter filhos afetados.",
      "B": "Classifica incorretamente a herança como dominante.",
      "C": "Erra o genótipo de III-1 e III-2: por manifestarem a característica recessiva, são homozigotos recessivos (aa), não heterozigotos.",
      "D": "Erra os genótipos de III-1, III-2 e dos avós (homozigotos dominantes AA não transmitem o alelo recessivo)."
    }
  },
  "2024_p3_q35": {
    "status": "verificada",
    "ideiaChave": "A resenha usa a citação de Umberto Eco para enquadrar o 'Dicionário dos Antis' no espírito da época, articula argumentos complementares com 'por um lado / por outro lado' e cita José Eduardo Franco para contrastar a obra com a cultura positiva escolar.",
    "passos": [
      "1ª afirmativa (F): O título apenas informa que o livro apresenta o Brasil como 'o país do contra', sem prenunciar a questão da 'percepção do Outro' (que só é desenvolvida no corpo do texto).",
      "2ª afirmativa (V): Na linha 1, Jorge Barcellos cita Umberto Eco ('as listas mudaram ao longo do tempo e expressaram o espírito de sua época') justamente para contextualizar o ponto de vista com que analisa a obra.",
      "3ª afirmativa (F): Os operadores 'por um lado' (ℓ. 5) e 'por outro lado' (ℓ. 8) introduzem aspectos complementares/somativos sobre o livro e o Brasil, não conclusões opostas.",
      "4ª afirmativa (V): Ao citar José Eduardo Franco (ℓs. 26–33), o resenhista traz uma voz externa para mostrar que o dicionário propõe uma visão diametralmente oposta à 'cultura positiva' ensinada na escola.",
      "Sequência correta: F – V – F – V (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Classifica erroneamente a 2ª como falsa e a 3ª como verdadeira.",
      "B": "Classifica erroneamente a 1ª como verdadeira e a 4ª como falsa.",
      "C": "Classifica erroneamente a 1ª e a 3ª como verdadeiras e a 4ª como falsa.",
      "E": "Classifica erroneamente a 1ª como verdadeira e a 2ª como falsa."
    }
  },
  "2024_p3_q36": {
    "status": "verificada",
    "ideiaChave": "A resenha articula verbos de dizer ('Escreve', 'chamar') para introduzir vozes e nomeações e verbos de processos mentais/consciência ('aprender', 'percebemos') para sustentar sua argumentação.",
    "passos": [
      "Na alternativa A, 'Escreve' (ℓ. 26) e 'chamar' (ℓ. 28) funcionam como verbos de dizer (dicendi / nomeação), enquanto 'aprender' (ℓ. 27) e 'percebemos' (ℓ. 37) expressam processos cognitivos/da consciência humana, compondo a estratégia argumentativa da resenha.",
      "As demais alternativas apresentam incorreções semânticas, sintáticas ou pragmáticas claras.",
      "Logo, a alternativa A é a correta."
    ],
    "alternativasErradas": {
      "B": "'diversa' (ℓ. 50) expressa pluralidade/variedade, não noção de oposição.",
      "C": "O sujeito de 'É' é a oração subordinada substantiva subjetiva inteira: 'que a ideia de ser \"do contra\" seja tão presente tanto no Brasil quanto em Portugal', e não apenas 'ser do contra'.",
      "D": "A pergunta retórica não serve para 'silenciar o leitor', mas para engajá-lo e levá-lo à reflexão.",
      "E": "Os três grupos 'de quem' estão coordenados referindo-se ao olhar do adversário, e não retomando respectivamente 'figuras', 'olhar' e 'adversário'."
    }
  },
  "2024_p3_q37": {
    "status": "verificada",
    "ideiaChave": "Os itens avaliativos 'menor', 'de fôlego' e 'viagem pelas correntes, etnias, religiões e instituições' qualificam diretamente a obra 'Dicionário dos Antis: a Cultura Brasileira em Negativo' (e seus referentes 'versão brasileira', 'edição', 'Este dicionário').",
    "passos": [
      "'menor' (ℓ. 22): qualifica 'a versão brasileira' do Dicionário dos Antis.",
      "'de fôlego' (ℓ. 25): qualifica 'uma edição', referente à mesma obra.",
      "'viagem pelas correntes, etnias, religiões e instituições' (ℓs. 30-31): caracteriza a proposta de 'Este dicionário'.",
      "Todos os três itens da alternativa A referem-se diretamente à obra resenhada."
    ],
    "alternativasErradas": {
      "B": "'positiva' refere-se à cultura, 'afirmativa' à visão da história e 'inquietante' ao cenário brasileiro.",
      "C": "'estereótipos' refere-se às reduções criadas sobre o Outro, e 'curioso' qualifica a presença da ideia de ser 'do contra'.",
      "D": "'do contra' e 'presente' referem-se à ideia, e 'sectário' à capacidade humana.",
      "E": "'constitutivo' e 'integrante' referem-se ao 'negativo', e 'complexa' refere-se à 'realidade'."
    }
  },
  "2024_p3_q38_espanhol": {
    "status": "verificada",
    "ideiaChave": "O artigo 216 da Constituição Federal de 1988, citado no texto em espanhol, define o patrimônio cultural brasileiro como bens materiais e imateriais vinculados à identidade, ação e memória dos grupos sociais.",
    "passos": [
      "Nas linhas 53–57, o texto cita literalmente: 'Art. 216. El patrimonio cultural brasileño está constituido por bienes de naturaleza material e inmaterial... que hacen referencia a la identidad, acción, memoria de los diferentes grupos que forman la sociedad brasileña'.",
      "Traduzindo e preenchendo as lacunas: art. 216 – patrimônio cultural brasileiro – aos bens materiais e imateriais – identidade, ação e memória.",
      "Portanto, a alternativa B preenche corretamente todas as lacunas."
    ],
    "alternativasErradas": {
      "A": "O art. 215 trata do exercício dos direitos culturais e proteção às manifestações, e 'Estado' não se encaixa na última lacuna.",
      "C": "O Sistema Nacional de Cultura é definido no art. 216-A, não no art. 216.",
      "D": "Mistura o conceito de patrimônio cultural com disposições do art. 215.",
      "E": "Mistura o Plano Nacional de Cultura (art. 215, § 3º) com a fixação de datas comemorativas (art. 215, § 2º)."
    }
  },
  "2024_p3_q39_espanhol": {
    "status": "verificada",
    "ideiaChave": "O texto apresenta a formação histórica como fundamental para a diversidade brasileira, cita marcos legais nacionais e internacionais e destaca o papel da diversidade para o desenvolvimento sustentável e o diálogo intercultural.",
    "passos": [
      "1ª afirmativa (F): Logo na linha 1 ('Brasil, por su formación histórica, tiene la diversidad como marca de su sociedad'), a formação histórica é tratada como processo central, não secundário.",
      "2ª afirmativa (F): Além da Constituição Brasileira de 1988, o texto elenca diversos marcos internacionais (Declaração Universal dos Direitos Humanos, UNESCO, Declaração de Friburgo, MONDIACULT).",
      "3ª afirmativa (V): Nas linhas 98–102, afirma-se que a diversidade cultural é um fator essencial para a humanidade, nutrindo capacidades e valores humanos e impulsionando o desenvolvimento sustentável.",
      "4ª afirmativa (V): Nas linhas 121–126, destaca-se a ampliação do diálogo intercultural a favor da diversidade global e do pleno exercício dos direitos culturais.",
      "Sequência correta: F – F – V – V (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Inverte completamente os valores das quatro afirmativas.",
      "B": "Classifica erroneamente a 1ª afirmativa como verdadeira.",
      "C": "Classifica erroneamente a 2ª como verdadeira e a 4ª como falsa.",
      "D": "Classifica erroneamente a 2ª como verdadeira e a 3ª como falsa."
    }
  },
  "2024_p3_q40_espanhol": {
    "status": "verificada",
    "ideiaChave": "Em espanhol, 'al fin y al cabo' é um marcador reformulador conclusivo/recapitulativo ('afinal de contas / em suma') que introduz o argumento de maior força argumentativa, diferindo de 'en efecto' (confirmação).",
    "passos": [
      "Afirmativa I (Correta): 'Al fin y al cabo' (ℓ. 126) retoma os argumentos anteriores para introduzir uma síntese conclusiva sobre o respeito à diversidade cultural.",
      "Afirmativa II (Incorreta): 'En efecto' equivale a 'com efeito / de fato' (marcador de confirmação/ratificação de algo já dito), não possuindo o mesmo valor conclusivo/recapitulativo de 'al fin y al cabo'.",
      "Afirmativa III (Correta): Como marcador recapitulativo conclusivo, o enunciado introduzido por 'al fin y al cabo' concentra maior força argumentativa, apresentando a razão decisiva do texto.",
      "Estão corretas apenas I e III (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Omite a afirmativa III, que também é correta.",
      "B": "Considera incorretamente 'en efecto' como sinônimo argumentativo de 'al fin y al cabo'.",
      "C": "Inclui incorretamente a afirmativa II e omite a III.",
      "E": "Inclui incorretamente a afirmativa II e omite a I."
    }
  },
  "2024_p3_q38_ingles": {
    "status": "verificada",
    "ideiaChave": "O verbo modal 'can be' ('pode ser') em 'Its cultural diversity can be a central issue for the development of projects in the country' indica possibilidade e apresenta uma sugestão de tema para projetos no Brasil.",
    "passos": [
      "O segmento traduz-se como: 'Sua diversidade cultural pode ser um tema central para o desenvolvimento de projetos no país'.",
      "O uso do modal 'can be' projeta uma possibilidade/sugestão para o desenvolvimento de projetos futuros ou em andamento, e não um relato de fatos passados nem uma crítica.",
      "Portanto, o propósito é apresentar uma sugestão de temática para o desenvolvimento de projetos no Brasil (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "O trecho não sintetiza a importância geral, mas aponta uma possibilidade concreta de tema para projetos.",
      "B": "Não relata temáticas que já vêm ocorrendo de forma recorrente, mas sugere o que 'pode ser' central.",
      "D": "Não há tom crítico nem menção à ausência de diversidade cultural em projetos.",
      "E": "O segmento citado não configura um alerta, e a menção a povos indígenas e afrodescendentes vem apenas na continuação da frase."
    }
  },
  "2024_p3_q39_ingles": {
    "status": "verificada",
    "ideiaChave": "Compreensão de texto em inglês (UNESCO): papel das línguas na preservação cultural e importância do conhecimento indígena para o meio ambiente e a biodiversidade.",
    "passos": [
      "I (F): O texto afirma que o conhecimento indígena é essencial para alcançar os Objetivos de Desenvolvimento Sustentável (ℓ. 07–09), mas a banca considerou que afirmar genericamente que 'a sustentabilidade mundial depende das culturas indígenas' extrapola o texto.",
      "II (V): O texto destaca que filosofia, valores e modos de pensar se refletem nas línguas e que o desaparecimento das línguas indígenas ameaça diretamente essas comunidades e seu patrimônio (ℓ. 11–13, 18–21).",
      "III (V): O texto declara explicitamente que as culturas indígenas possuem um rico conhecimento essencial para preservar o meio ambiente e a biodiversidade mundial (ℓ. 07–10).",
      "Estão corretas apenas II e III (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Considera verdadeira apenas a afirmativa I, descartada pela banca, e omite II e III.",
      "B": "Omite a afirmativa correta II sobre a preservação das línguas.",
      "C": "Inclui a afirmativa I (considerada extrapolação) e omite III.",
      "E": "Inclui a afirmativa I, que a banca não validou."
    },
    "aviso": "Ponto de atenção: a afirmativa I pode gerar dúvida porque o texto utiliza o adjetivo 'essential' (essencial) em relação aos Objetivos de Desenvolvimento Sustentável; ainda assim, a banca considerou a formulação 'depende das culturas indígenas' como extrapolação e manteve o gabarito D."
  },
  "2024_p3_q40_ingles": {
    "status": "verificada",
    "ideiaChave": "A charge ironiza o executivo que se gaba de tratar 'todos exatamente igual' ('treat everyone the same'), evidenciando que o verdadeiro multiculturalismo exige reconhecer e respeitar as diferenças de cada grupo cultural.",
    "passos": [
      "O texto define multiculturalismo como um sistema que reconhece e valoriza as diferenças socioculturais ('acknowledges and values their socio-cultural differences') em um ambiente inclusivo.",
      "Na charge, o representante da empresa 'Global' afirma que não haverá problemas porque ali 'tratam todos da mesma forma' ('we treat everyone the same!'), ao que os visitantes asiáticos reagem ironicamente: 'acho que acabamos de encontrar nosso primeiro problema'.",
      "A crítica mostra que homogeneizar o tratamento apaga diferenças culturais; o agir multicultural exige flexibilidade e sensibilidade às particularidades de cada grupo (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Os visitantes não buscam privilégios, mas respeito às suas diferenças culturais.",
      "B": "A charge critica justamente a falsa ideia de que tratar todos de forma idêntica equivale à inclusão multicultural.",
      "D": "Tratar todos de maneira uniforme ignora as diferenças culturais que o multiculturalismo valoriza.",
      "E": "Pelo contrário, tratar todos igualmente é problematizado como um erro por desconsiderar as particularidades de cada cultura."
    }
  },
  "2025_p1_q01": {
    "status": "verificada",
    "ideiaChave": "O dualismo cartesiano separa mente (substância imaterial) e corpo (substância material) como entidades independentes, visão que contrasta com a ciência contemporânea, que demonstra interação bidirecional entre saúde mental e física.",
    "passos": [
      "(V) A ciência atual evidencia uma via bidirecional entre mente e corpo (como estresse psicológico alterando cortisol e imunidade), o que não sustenta a separação estrita proposta por Descartes.",
      "(F) O dualismo cartesiano não fundamenta a integração contemporânea entre saúde mental e física; pelo contrário, trata corpo e mente como substâncias separadas.",
      "(F) Para Descartes, pensamento e consciência pertencem à substância imaterial (mente), e não são produtos de processos físicos cerebrais.",
      "Sequência correta: V – F – F (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Erra ao classificar a segunda afirmativa como verdadeira, pois o dualismo cartesiano separa corpo e mente em vez de fundamentar sua integração.",
      "B": "Erra ao classificar a terceira afirmativa como verdadeira; Descartes atribui a consciência a uma substância imaterial, não a processos físicos.",
      "C": "Inverte as duas primeiras afirmativas, atribuindo suporte contemporâneo ao dualismo cartesiano.",
      "D": "Erra ao negar a primeira afirmativa e aceitar a terceira, confundindo dualismo cartesiano com materialismo."
    }
  },
  "2025_p1_q02": {
    "status": "verificada",
    "ideiaChave": "Aplicação de frações (1/2 para necessidade de pedir ajuda; 1/3 para sintomas emocionais/avaliação clínica) sobre os dados populacionais da tabela (em milhares).",
    "passos": [
      "Soma dos adolescentes (10 a 14 anos) na Região Sudeste: 2 732 + 964 + 246 + 1 263 = 5 205 mil.",
      "Estimativa de necessidade de avaliação clínica (1 em cada 3): 5 205 mil ÷ 3 = 1 735 mil.",
      "O valor exato corresponde à alternativa B."
    ],
    "alternativasErradas": {
      "A": "No Rio de Janeiro, 1/2 de 964 mil é 482 mil (e não 480 mil); além disso, o dado refere-se a quem sentiu necessidade de pedir ajuda.",
      "C": "Em São Paulo, 1 milhão 366 mil equivale a 1/2 de 2 732 mil (necessidade de pedir ajuda), enquanto sintomas emocionais correspondem a 1/3 (≈ 910,7 mil).",
      "D": "No Rio Grande do Sul, 1/2 de 630 mil é 315 mil, e não 310 mil.",
      "E": "Na Região Sul, o total é 630 + 465 + 737 = 1 832 mil; 1/3 desse valor é ≈ 610,7 mil, e não 600 mil."
    }
  },
  "2025_p1_q03": {
    "status": "verificada",
    "ideiaChave": "Identificação do propósito comunicativo e do público-alvo exatamente delimitado em um texto informativo (notícia sobre a pesquisa Covitel 2023).",
    "passos": [
      "O título e o corpo do texto apresentam os resultados da segunda edição do estudo Covitel (2023) sobre fatores de risco e hábitos de saúde.",
      "O texto delimita especificamente a faixa etária de 18 a 24 anos, referindo-se apenas a 'jovens brasileiros', sem mencionar 'adolescentes'.",
      "Portanto, o objetivo central é apresentar dados sobre a saúde dos jovens brasileiros até 2023 (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Inclui 'adolescentes', público não tratado no texto, e reduz o texto informativo a um alerta.",
      "B": "Inclui 'adolescentes' e atribui ao texto um caráter reflexivo/prescritivo voltado aos jovens, quando ele é essencialmente expositivo.",
      "C": "Inclui 'adolescentes' e toma como objetivo central as falas das autoridades, que no texto são apenas comentários de apoio aos dados.",
      "E": "Apesar de mencionar a exposição dos resultados da pesquisa, erra ao acrescentar 'e adolescentes', termo ausente no texto."
    }
  },
  "2025_p1_q04": {
    "status": "verificada",
    "ideiaChave": "Reconhecimento do valor semântico de conectivos e operadores argumentativos (adição, finalidade e causa) no contexto textual.",
    "passos": [
      "Em 'Além disso, são as pessoas que menos consomem...' (ℓ. 08), 'Além disso' acrescenta uma nova informação (adição).",
      "Em '...dar visibilidade a essa pauta para que possamos nos comunicar...' (ℓ. 10), 'para que' introduz o objetivo da ação (finalidade).",
      "Em '...porque esses agravos de saúde têm sido uma das maiores causas de mortalidade...' (ℓ. 10), 'porque' apresenta o motivo/razão (causa).",
      "Logo, a alternativa correta é E."
    ],
    "alternativasErradas": {
      "A": "O termo 'para' na linha 15 ('assessor para Relações Internacionais') especifica o cargo, não introduz voz externa (que só ocorre com 'Para' na linha 22).",
      "B": "O verbo 'destacou' (ℓ. 05) tem como sujeito 'A pesquisa', que não é um ser consciente.",
      "C": "O verbo 'possamos' (ℓ. 10) expressa possibilidade/capacidade em oração final, e não necessidade.",
      "D": "Na linha 16 ('entender o cenário, o que impacta esses hábitos...'), 'o que' equivale a 'aquilo que' (os fatores que impactam), não retomando 'cenário'."
    }
  },
  "2025_p1_q05": {
    "status": "verificada",
    "ideiaChave": "Propriedades periódicas e distribuição eletrônica de cátions: ao perder elétrons da camada de valência, o cátion reduz seu raio em relação ao átomo neutro.",
    "passos": [
      "O sódio neutro (Na, Z = 11) tem configuração 1s² 2s² 2p⁶ 3s¹ (3 camadas eletrônicas).",
      "Ao formar o cátion Na⁺ (10 elétrons), perde o elétron do subnível 3s¹, ficando com 1s² 2s² 2p⁶ (2 camadas eletrônicas).",
      "Com uma camada a menos e maior atração nuclear por elétron restante, o raio do íon Na⁺ é menor que o do átomo neutro Na (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Espécies isoeletrônicas possuem o mesmo número total de elétrons; Na⁺ tem 10 elétrons e K⁺ tem 18 elétrons.",
      "B": "1s² 2s² 2p⁶ 3s² corresponde a 12 elétrons (como o átomo de Mg), e não aos 10 elétrons de Na⁺.",
      "D": "O potássio neutro (Z = 19) termina em 4s¹, mas o íon K⁺ perde esse elétron; seu nível mais energético passa a ser o 3º (3p⁶).",
      "E": "Isótopos têm o mesmo número atômico (Z); K⁺ (Z = 19) e Ar (Z = 18) têm o mesmo número de elétrons (18), sendo isoeletrônicos, não isótopos."
    }
  },
  "2025_p1_q06": {
    "status": "verificada",
    "ideiaChave": "Síntese proteica (tradução): proteínas são polímeros de aminoácidos sintetizados pelos ribossomos a partir da leitura dos códons do RNA mensageiro (RNAm).",
    "passos": [
      "(F) Proteínas são sintetizadas pelos ribossomos; lisossomos atuam na digestão intracelular.",
      "(F) Proteínas são formadas por aminoácidos ligados por ligações peptídicas; nucleotídeos são os monômeros dos ácidos nucleicos (DNA e RNA).",
      "(V) Na tradução, cada códon (trinca de bases) do RNAm especifica a ordem dos aminoácidos incorporados à proteína.",
      "Sequência correta: F – F – V (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Erra em todas as afirmativas, atribuindo síntese aos lisossomos e composição por nucleotídeos.",
      "B": "Erra ao considerar os lisossomos responsáveis pela síntese proteica e ao negar a relação com os códons do RNAm.",
      "C": "Erra ao afirmar que proteínas são formadas por nucleotídeos e ao negar o papel dos códons do RNAm.",
      "E": "Erra ao classificar a segunda afirmativa como verdadeira, confundindo aminoácidos com nucleotídeos."
    }
  },
  "2025_p1_q07": {
    "status": "verificada",
    "ideiaChave": "Leitura e comparação de percentuais em gráfico de barras empilhadas, associando frações comuns (2/3 ≈ 66,7%; 1/4 = 25%) aos dados apresentados.",
    "passos": [
      "I (F): No consumo 'não em binge', homens representam 15% e mulheres 20%; logo, mulheres consumiram percentualmente mais.",
      "II (V): No consumo 'em binge', homens atingem 21% e mulheres 12%, diferença expressiva (quase o dobro).",
      "III (V): O percentual de adolescentes que não beberam no último ano (abstinentes) é de 66% no total (64% homens e 68% mulheres), valor correspondente a aproximadamente 2/3 (66,7%).",
      "IV (F): Entre as mulheres, 12% beberam em binge, muito abaixo de 1/4 (25%).",
      "Estão corretas apenas II e III (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "A afirmativa I é falsa, pois 15% (homens) é menor que 20% (mulheres) no consumo fora de binge.",
      "B": "Inclui a afirmativa I, que contradiz os dados do gráfico, e omite a III.",
      "C": "Tanto I quanto IV são falsas (mulheres em binge = 12%, não 25%).",
      "E": "Inclui a afirmativa IV, incorreta porque 12% está longe de corresponder a um quarto (25%)."
    }
  },
  "2025_p1_q08": {
    "status": "verificada",
    "ideiaChave": "Propriedades físico-químicas da água: ligações de hidrogênio formam um retículo cristalino hexagonal ordenado no gelo, enquanto no estado líquido são mais desorganizadas.",
    "passos": [
      "I (F): Para uma substância pura (água), durante o congelamento (mudança de estado físico) a temperatura permanece constante (0 °C a 1 atm) até a solidificação completa.",
      "II (F): A água tem geometria angular, mas justamente por isso a resultante dos vetores de momento de dipolo elétrico é diferente de zero (molécula polar).",
      "III (F): Alotropia refere-se a substâncias simples diferentes de um mesmo elemento (ex.: O₂ e O₃); a água é substância composta, e gelo e vapor são apenas estados físicos distintos.",
      "IV (V): No gelo, cada molécula de água forma ligações de hidrogênio em arranjo tetraédrico ordenado, originando estruturas hexagonais abertas; no líquido, o arranjo é mais desorganizado.",
      "Está correta apenas IV (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "I e II são incorretas (temperatura constante na mudança de estado e resultante dipolar não nula).",
      "C": "Inclui a afirmativa II, que erra ao afirmar que a soma dos momentos da água angular é nula.",
      "D": "Reúne justamente as três afirmativas falsas (I, II e III).",
      "E": "Inclui as afirmativas falsas I e III."
    }
  },
  "2025_p1_q09": {
    "status": "verificada",
    "ideiaChave": "Trabalho de forças conservativas, potência média, queda livre e rendimento energético (η = E_útil / E_total).",
    "passos": [
      "I (F): A força peso é conservativa, logo ΔE_p = m·g·Δh depende apenas da altura vertical, sendo idêntica pela escada ou pelo elevador.",
      "II (F): A potência média é P_m = ΔE / Δt; para o mesmo deslocamento, aumentar Δt diminui a potência média.",
      "III (F): Em queda livre, v = √(2gh). Após 1 andar (h), v₁ = √(2gh); após 2 andares (2h), v₂ = √(4gh) = √2·v₁. Logo v₁ = v₂ / √2 (≈ 0,71 v₂), e não metade de v₂.",
      "IV (V): Com rendimento η = 0,4, a energia total despendida é E_total = E_útil / 0,4 = 2,5·E_útil. Em um sistema conservativo (η = 1), essa mesma energia permitiria um deslocamento vertical 2,5 vezes maior.",
      "Está correta apenas IV (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "I e III são falsas (ΔE_p independe da trajetória e v cresce com √h, não linearmente com h).",
      "C": "II e III são falsas (potência é inversamente proporcional ao tempo e queda livre segue v = √(2gh)).",
      "D": "Inclui a afirmativa II, que inverte a relação entre potência média e intervalo de tempo.",
      "E": "Reúne as três afirmativas falsas (I, II e III)."
    }
  },
  "2025_p1_q10": {
    "status": "verificada",
    "ideiaChave": "Terceira Lei de Newton (ação e reação): forças do par atuam sempre em corpos diferentes, têm mesma natureza e nunca se equilibram entre si.",
    "passos": [
      "(V) Pela 3ª Lei de Newton, ao empurrar a parede com as mãos, o estudante recebe da parede uma força de reação de mesma intensidade, mesma direção e sentido oposto.",
      "(F) A força das mãos na parede (atua na parede) e a força da parede nas mãos (atua no estudante) formam um par ação e reação em corpos distintos, portanto não se equilibram. O equilíbrio horizontal do estudante ocorre entre a força da parede e o atrito estático do piso nos pés.",
      "(F) Peso e normal atuam no mesmo corpo (estudante) e têm naturezas distintas (gravitacional vs. contato), não formando par ação e reação.",
      "Sequência correta: V – F – F (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Erra ao classificar peso e normal como par ação e reação na terceira afirmativa.",
      "C": "Erra na primeira (nega a 3ª Lei de Newton) e na terceira (confunde equilíbrio vertical com ação e reação).",
      "D": "Erra na segunda afirmativa, pois forças de ação e reação atuam em corpos distintos e não se anulam.",
      "E": "Inverte as duas primeiras afirmativas, negando a 3ª Lei de Newton e afirmando que ação e reação se equilibram."
    }
  },
  "2025_p1_q11": {
    "status": "verificada",
    "ideiaChave": "Cálculo de variação absoluta a partir de percentuais aplicados a populações diferentes.",
    "passos": [
      "Em 2009: 30% de 195 milhões = 0,30 × 195 = 58,5 milhões de pessoas não sedentárias.",
      "Em 2022: 37% de 203 milhões = 0,37 × 203 = 75,11 milhões de pessoas não sedentárias.",
      "Aumento absoluto: 75,11 − 58,5 = 16,61 milhões ≈ 17 milhões (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Valor muito abaixo do aumento real de 16,61 milhões.",
      "B": "Confunde o aumento de 7 pontos percentuais (37% − 30%) com 7 milhões de pessoas.",
      "C": "Subestima o crescimento ao não calcular corretamente 37% de 203 milhões e 30% de 195 milhões.",
      "E": "Superestima o aumento absoluto em cerca de 5 milhões."
    }
  },
  "2025_p1_q12": {
    "status": "verificada",
    "ideiaChave": "Interpretação de recomendações de atividade física (frequência × duração) e compreensão dos benefícios fisiológicos do exercício regular.",
    "passos": [
      "(V) O texto recomenda de 3 a 5 sessões semanais com duração de 30 a 60 minutos cada; o mínimo semanal é 3 × 30 = 90 minutos.",
      "(V) Manter a intensidade controlada (50% a 80% da frequência cardíaca máxima) em esportes individuais ou coletivos promove benefícios à saúde cardiovascular.",
      "(F) A prática regular de atividades físicas melhora a mobilidade e preserva ou aumenta a massa muscular e a funcionalidade fisiológica, não causando sua redução.",
      "Sequência correta: V – V – F (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Erra ao negar o benefício cardiovascular (2ª) e aceitar a redução de funcionalidade/massa muscular (3ª).",
      "C": "Erra ao considerar verdadeira a 3ª afirmativa, que associa exercício regular à perda de funcionalidade.",
      "D": "Erra em todas as afirmativas, inclusive no cálculo simples de 3 × 30 = 90 minutos semanais.",
      "E": "Erra ao considerar falsa a 1ª afirmativa sobre o mínimo de 90 minutos semanais."
    }
  },
  "2025_p1_q13": {
    "status": "verificada",
    "ideiaChave": "Coordenadas do vértice de uma função quadrática N(x) = −ax² + bx + c passando pela origem.",
    "passos": [
      "Como quem não comparece recebe nota 0, temos N(0) = 0 ⇒ c = 0. Logo, N(x) = −ax² + bx.",
      "O valor máximo ocorre no vértice da parábola: x₀ = −b / (2·(−a)) = b / (2a) ⇒ b = 2a·x₀.",
      "Substituindo x = x₀ e b = 2a·x₀ na condição N(x₀) = 10: −a·x₀² + (2a·x₀)·x₀ = 10 ⇒ a·x₀² = 10.",
      "Isolando x₀ (com x₀ > 0 e a > 0): x₀² = 10 / a ⇒ x₀ = √(10 / a) (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Esquece de extrair a raiz quadrada ao resolver x₀² = 10/a.",
      "B": "Extrai a raiz apenas do numerador (√10 / a), deixando o denominador 'a' fora do radical.",
      "C": "Mantém o denominador fora do radical e ainda o eleva ao quadrado (√10 / a²).",
      "E": "Eleva 10 ao quadrado em vez de extrair a raiz quadrada de 10/a."
    }
  },
  "2025_p1_q14": {
    "status": "verificada",
    "ideiaChave": "Transmissão de movimento circular uniforme (MCU): polias ligadas por correia têm mesma velocidade tangencial (f₁·D₁ = f₂·D₂); polias coaxiais têm mesma frequência.",
    "passos": [
      "Frequência da coroa em hertz: f_coroa = 40 rpm = 40/60 Hz = 2/3 Hz.",
      "Coroa (D = 20 cm) e catraca (D = 10 cm) ligadas por correia: f_coroa · D_coroa = f_catraca · D_catraca ⇒ (2/3)·20 = f_catraca·10 ⇒ f_catraca = 4/3 Hz.",
      "Catraca e roda são coaxiais (mesmo eixo), logo f_roda = f_catraca = 4/3 Hz.",
      "Velocidade do ciclista = velocidade tangencial da roda (D_roda = 60 cm = 0,6 m): v = π · D_roda · f_roda = π · 0,6 · (4/3) = 0,8π = (4/5)π m/s (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Resulta de erro de conversão de unidades (cm para m ou rpm para Hz), gerando valor 10 vezes maior.",
      "C": "Inverte a fração 4/5 para 5/4.",
      "D": "Resulta de usar o diâmetro sem dividir por 2 na fórmula 2πRf ou de erro de fator 20 nas unidades.",
      "E": "Equivale ao dobro da resposta correta, erro típico ao usar D_roda no lugar de R_roda na fórmula v = 2πRf."
    }
  },
  "2025_p1_q15": {
    "status": "verificada",
    "ideiaChave": "Fórmula do montante em juros compostos: M = C · (1 + i)ⁿ.",
    "passos": [
      "Do valor à vista (C = R$ 1 000,00) para 1 mês depois (M₁ = R$ 1 100,00), a taxa mensal é i = (1 100 − 1 000) / 1 000 = 0,10 (10% ao mês).",
      "Para n = 4 meses: M₄ = 1 000 · (1 + 0,10)⁴ = 1 000 · (1,1)⁴.",
      "Calculando (1,1)⁴ = 1,21 × 1,21 = 1,4641 ⇒ M₄ = R$ 1 464,10.",
      "Descontando os centavos: R$ 1 464,00 (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Corresponde ao cálculo por juros simples: 1 000 + 4 × 100 = R$ 1 400,00.",
      "B": "Erro de cálculo na potência (1,1)⁴.",
      "D": "Erro de cálculo por excesso sobre o valor de R$ 1 464,00.",
      "E": "Superestima o montante composto após 4 meses a 10% a.m."
    }
  },
  "2025_p1_q16": {
    "status": "verificada",
    "ideiaChave": "Equilíbrio sem deslizamento em plano inclinado: ausência de escorregamento implica atrito estático, cuja condição mínima é μ_e ≥ tg θ.",
    "passos": [
      "Como o paciente corre na esteira sem escorregar, não há deslizamento relativo entre o calçado e a lona; portanto, o atrito é estático.",
      "Para não escorregar para baixo no plano inclinado de θ = 30°, a força de atrito estático deve satisfazer f_at ≥ P_x = m·g·sen 30°.",
      "Como f_at ≤ μ_e·N e N = P_y = m·g·cos 30°, temos: μ_e·m·g·cos 30° ≥ m·g·sen 30° ⇒ μ_e ≥ sen 30° / cos 30° = (1/2) / (√3/2) = 1/√3 = √3/3.",
      "Logo, o atrito é estático e o valor mínimo de μ_e é √3/3 (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Erra ao classificar o atrito como cinético (não há escorregamento) e ao inverter a razão para cos 30° / sen 30° = √3.",
      "B": "Erra ao classificar como atrito cinético e ao chamar √3/3 de valor máximo em vez de mínimo.",
      "D": "Acerta o tipo de atrito (estático) e o valor (√3/3), mas erra ao afirmar que é o valor máximo em vez de mínimo.",
      "E": "Acerta que é estático e mínimo, mas inverte a razão trigonométrica (obtendo cotg 30° = √3 em vez de tg 30° = √3/3)."
    }
  },
  "2025_p1_q17": {
    "status": "verificada",
    "ideiaChave": "Racismo ambiental designa a exposição desproporcional de populações negras, pardas, indígenas e de baixa renda a riscos ambientais, desastres e falta de saneamento.",
    "passos": [
      "O enunciado destaca disparidades socioespaciais que empurram pessoas de menor renda, pretas e pardas para áreas de maior vulnerabilidade ambiental (como nas enchentes de 2024 no RS).",
      "Esse conceito socioambiental é definido exatamente como racismo ambiental (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Racismo estrutural é um conceito mais amplo sobre a reprodução histórica do racismo nas instituições, sem especificar a dimensão socioespacial e de vulnerabilidade ambiental descrita.",
      "C": "Determinismo geográfico é uma corrente antiga da Geografia que afirmava que o meio físico determina o desenvolvimento das sociedades.",
      "D": "Determinismo ambiental é sinônimo do determinismo geográfico, não tratando de desigualdades étnico-raciais na ocupação de áreas de risco.",
      "E": "Possibilismo geográfico (Vidal de La Blache) defende que a natureza oferece possibilidades que os grupos humanos transformam, não descrevendo vulnerabilidade racial."
    }
  },
  "2025_p1_q18": {
    "status": "verificada",
    "ideiaChave": "Polissemia da palavra 'paciente' (substantivo = atendido por médico vs. adjetivo = quem tem paciência), relação de causa/consequência e valor semântico de expressões temporais.",
    "passos": [
      "(V) No quadro 1, o adulto pergunta se ele é 'o paciente' (quem aguarda consulta), e Armandinho responde 'Costumo ser...' tomando a palavra como adjetivo (ter paciência).",
      "(F) No quadro 2 ('Mas foram duas horas esperando, no calor e sem gibi...'), o menino apresenta as causas/motivos de ter perdido a paciência, e não as consequências.",
      "(F) 'Faz tempo' indica tempo decorrido ('há muito tempo'), enquanto 'a tempo' significa 'antes do prazo / oportunamente', alterando completamente o sentido.",
      "Sequência correta: V – F – F (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Inverte as duas primeiras afirmativas, negando o jogo polissêmico e confundindo causa com consequência.",
      "C": "Erra em todas as afirmativas, aceitando inclusive a troca incorreta de 'faz tempo' por 'a tempo'.",
      "D": "Erra ao considerar verdadeiras a 2ª (causa vs. consequência) e a 3ª ('faz tempo' ≠ 'a tempo').",
      "E": "Erra na 1ª e na 3ª afirmativas, aceitando 'a tempo' como equivalente a 'faz tempo'."
    }
  },
  "2025_p1_q19": {
    "status": "verificada",
    "ideiaChave": "Semântica lexical, valor exemplificativo de 'como', morfologia (prefixo des-) e valor adverbial de modo.",
    "passos": [
      "I (V): 'Se pauta em' tem o sentido de 'se orienta por' ou 'se baseia em'.",
      "II (V): Em 'princípios como a desinstitucionalização, o cuidado em liberdade e os direitos humanos', 'como' introduz exemplos, delimitando um subconjunto de princípios.",
      "III (F): Em 'desinstitucionalização', o prefixo 'des-' indica negação, separação ou ação contrária (retirar da institucionalização), não repetição (que seria 're-').",
      "IV (F): 'Em liberdade' expressa o modo/condição em que o cuidado é prestado, e não uma finalidade.",
      "Estão corretas apenas I e II (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Omite a afirmativa I, que está correta.",
      "B": "A afirmativa III é falsa, pois 'des-' expressa ação contrária/negação, não repetição.",
      "D": "Inclui a afirmativa IV, que confunde modo/condição com finalidade.",
      "E": "Reúne justamente as duas afirmativas falsas (III e IV)."
    }
  },
  "2025_p1_q20": {
    "status": "verificada",
    "ideiaChave": "Relação indivíduo-sociedade na Sociologia: os condicionantes estruturais (Durkheim, Bourdieu) moldam práticas individuais e a própria definição social de saúde e doença (Boltanski).",
    "passos": [
      "I (F): As sentenças 1 e 2 são conectadas; a abordagem sociológica de Bourdieu destaca justamente a influência da estrutura social sobre as práticas individuais, rejeitando a autonomia absoluta.",
      "II (V): Émile Durkheim foi um dos fundadores da Sociologia ao demonstrar, por meio dos fatos sociais (exteriores e coercitivos), como o meio social condiciona os indivíduos.",
      "III (F): O dito popular sobre ingerir bebida alcoólica ('cachacinha') não se alinha às recomendações médicas majoritárias de vida saudável listadas na sentença 1.",
      "IV (V): As sentenças 2 e 3 se complementam ao mostrar que tanto as práticas de saúde quanto os conceitos de saúde e doença são construções sociais que medeiam nossa relação com o corpo.",
      "Estão corretas apenas II e IV (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "A afirmativa I contraria a perspectiva sociológica apresentada na sentença 2.",
      "B": "Inclui a afirmativa I, que nega o papel dos condicionantes sociais.",
      "C": "Inclui a afirmativa III, que associa consumo de álcool às recomendações médicas de saúde.",
      "E": "Inclui as afirmativas falsas I e III e omite a IV."
    }
  },
  "2025_p1_q21": {
    "status": "verificada",
    "ideiaChave": "Vertentes da poesia barroca de Gregório de Matos: a poesia satírica caracteriza-se pela crítica mordaz aos costumes, à corrupção moral e social da Bahia colonial.",
    "passos": [
      "O excerto do romance de Ana Miranda retrata a indignação de Gregório de Matos com a decadência moral e a criminalidade na Bahia.",
      "Na alternativa B ('Numa cidade onde falta / Verdade, honra, vergonha'), o poeta critica explicitamente a desonra e a corrupção da sociedade baiana — traço típico de sua poesia satírica.",
      "Logo, a alternativa correta é B."
    ],
    "alternativasErradas": {
      "A": "Trata-se de poesia lírica/amorosa, enaltecendo a beleza de Maria com metáforas luminosas.",
      "C": "Trata-se de poesia sacra/religiosa, em que o eu lírico pede perdão a Deus pelos pecados.",
      "D": "Trata-se de poesia lírica/amorosa marcada pelo jogo de palavras cultista com o nome Angélica.",
      "E": "Trata-se de poesia sacra/religiosa dirigida a Cristo crucificado."
    }
  },
  "2025_p1_q22": {
    "status": "verificada",
    "ideiaChave": "Impactos socioambientais na saúde humana: contaminação por mercúrio no garimpo, dispersão atmosférica de fumaça de queimadas e poluição hídrica por agrotóxicos.",
    "passos": [
      "(V) O garimpo ilegal em terras yanomamis libera mercúrio nos rios, bioacumulando-se em peixes e envenenando as populações indígenas.",
      "(V) Queimadas na Amazônia e no Cerrado emitem material particulado fino que se dispersa pela circulação atmosférica, agravando doenças respiratórias e cardiovasculares.",
      "(V) O uso excessivo de agrotóxicos promove lixiviação e escoamento para rios e aquíferos, comprometendo a qualidade da água consumida.",
      "Sequência correta: V – V – V (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Erra ao negar os impactos das queimadas na atmosfera e dos agrotóxicos nos recursos hídricos.",
      "C": "Erra ao negar que partículas de queimadas se dispersam na atmosfera prejudicando a saúde.",
      "D": "Erra ao negar a contaminação por mercúrio no território yanomami e a poluição por agrotóxicos.",
      "E": "Erra ao negar a contaminação por mercúrio decorrente da mineração ilegal em terras yanomamis."
    }
  },
  "2025_p1_q23": {
    "status": "verificada",
    "ideiaChave": "Balanceamento de equações e reações de oxirredução: quem aumenta o NOX sofre oxidação (agente redutor); quem diminui o NOX sofre redução (agente oxidante).",
    "passos": [
      "Cálculo do NOX: no NaClO, Cl = +1; no NaCl, Cl = −1 (redução, Δ = 2 e⁻). No H₂S, S = −2; no SO₂, S = +4 (oxidação, Δ = 6 e⁻).",
      "Balanceamento: são necessários 3 NaClO para cada 1 H₂S ⇒ 3 NaClO + 1 H₂S → 1 SO₂ + 3 NaCl + 1 H₂O. Coeficientes: v=3, w=1, x=1, y=3, z=1.",
      "(F) A 1ª afirmativa traz y = 1 em vez de y = 3.",
      "(F) O enxofre passa de −2 para +4, portanto é oxidado, não reduzido.",
      "(V) Como o S em H₂S oxida-se, o H₂S é agente redutor; como o Cl em NaClO reduz-se, o NaClO é agente oxidante.",
      "Sequência correta: F – F – V (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Erra ao validar o balanceamento com y = 1 (deixaria Na e Cl desbalanceados).",
      "B": "Erra em todas as afirmativas (balanceamento incorreto, oxidação trocada por redução e agentes invertidos).",
      "D": "Erra ao afirmar que o enxofre é reduzido e ao negar os papéis de agente redutor e oxidante.",
      "E": "Erra ao classificar a 2ª afirmativa como verdadeira, pois o enxofre sofre oxidação (−2 → +4)."
    }
  },
  "2025_p1_q24": {
    "status": "verificada",
    "ideiaChave": "Transgenia é a técnica biotecnológica de transferir um ou mais genes de uma espécie para o genoma de outra espécie.",
    "passos": [
      "Organismos transgênicos recebem material genético (genes) oriundo de outra espécie por meio da tecnologia do DNA recombinante.",
      "Isso corresponde exatamente à alternativa D."
    ],
    "alternativasErradas": {
      "A": "Produção de indivíduos geneticamente iguais define clonagem, não transgenia.",
      "B": "Indução de mutações define mutagênese, não transferência de genes entre espécies.",
      "C": "Substância capaz de causar mutações é um agente mutagênico.",
      "E": "A transgenia introduz genes de interesse, não transforma um gene em outro para originar nova espécie."
    }
  },
  "2025_p1_q25": {
    "status": "verificada",
    "ideiaChave": "Zonas climáticas da Terra e ecologia vetorial: o mosquito Aedes aegypti prolifera-se o ano todo em áreas quentes e úmidas, típicas da zona intertropical.",
    "passos": [
      "O enunciado destaca que a propagação do Aedes aegypti depende de calor e chuvas abundantes.",
      "A zona Intertropical (entre os trópicos de Câncer e Capricórnio) mantém temperaturas elevadas e umidade/chuvas ao longo de todo o ano, favorecendo a circulação contínua do vetor (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Regiões polares possuem temperaturas extremamente baixas, inviáveis para o mosquito.",
      "B": "Regiões temperadas de altitude têm temperaturas amenas a frias, especialmente no inverno.",
      "C": "Regiões subtropicais apresentam estações bem definidas com invernos frios que reduzem a proliferação do mosquito.",
      "D": "Regiões de alta montanha apresentam baixas temperaturas devido à altitude elevada."
    }
  },
  "2025_p1_q26": {
    "status": "verificada",
    "ideiaChave": "Interpretação de gráfico epidemiológico (barras + linha com eixo duplo) e biologia de bactérias (seres procariontes).",
    "passos": [
      "I (F): Em 2016–2018 os óbitos foram 270, 271 e 286; houve números menores em 2020 (195), 2021 (182), 2023 (258) e 2024 (8, parcial).",
      "II (F): A letalidade (eixo direito, de 0% a 20%) foi de 8,9% em 2011 e 7,1% em 2014, muito distante de 100%.",
      "III (V): Em 2022 foram registrados 3 144 casos confirmados, superando os anos anteriores 2020 (1 890) e 2021 (1 804).",
      "IV (V): A leptospirose é causada por bactérias do gênero Leptospira, organismos unicelulares de célula procariótica.",
      "Estão corretas apenas III e IV (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "A afirmativa I é falsa: 2020, 2021, 2023 e 2024 tiveram menos óbitos que 2016–2018.",
      "B": "A afirmativa II é falsa: a letalidade oscilou entre 6,5% e 10,5%, nunca próxima de 100%.",
      "C": "Omite a afirmativa IV, que está correta.",
      "D": "Inclui a afirmativa falsa I e omite a III."
    }
  },
  "2025_p1_q27": {
    "status": "verificada",
    "ideiaChave": "Cartografia temática: mapas de símbolos proporcionais (implementação pontual com variável visual tamanho) visualizam a distribuição espacial de fenômenos quantitativos.",
    "passos": [
      "I (V): O mapa emprega símbolos pontuais proporcionais (cruzes de diferentes tamanhos), permitindo identificar genericamente os estados com maior número de óbitos.",
      "II (F): A maior concentração populacional e de óbitos está na região Sudeste (grandes cruzes em SP, RJ e MG), não na região Sul.",
      "III (V): Trata-se de um mapa temático quantitativo voltado à visualização espacial da mortalidade por COVID-19.",
      "IV (F): A variável visual usada para expressar quantidade é o tamanho (não a forma), e o mapa agrega dados sem precisar a localização exata de cada óbito individual.",
      "Estão corretas apenas I e III (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Omite a afirmativa I, que descreve corretamente a implementação pontual.",
      "C": "Reúne justamente as duas afirmativas falsas (II e IV).",
      "D": "Inclui a afirmativa II, que troca Sudeste por Sul.",
      "E": "Inclui as afirmativas falsas II e IV e omite a III."
    }
  },
  "2025_p1_q28": {
    "status": "verificada",
    "ideiaChave": "Valorização e legitimidade dos saberes tradicionais indígenas e afro-brasileiros, reconhecidos inclusive por políticas públicas de saúde como a RENISUS.",
    "passos": [
      "(V) As práticas medicinais indígenas e afro-brasileiras baseiam-se na experiência empírica acumulada e em tradições ancestrais.",
      "(F) Os órgãos estatais não descartam esses saberes; o próprio texto cita que a carqueja integra a RENISUS (Relação Nacional de Plantas de Interesse do SUS).",
      "(V) Embora distintos do método científico moderno, os saberes tradicionais são reconhecidos como legítimos e complementares.",
      "Sequência correta: V – F – V (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Erra ao classificar a 2ª afirmativa como verdadeira, contrariando a citação da RENISUS/SUS no texto.",
      "C": "Erra na 2ª (descarte estatal) e na 3ª (nega a legitimidade dos saberes tradicionais).",
      "D": "Erra ao negar que os saberes tradicionais têm base empírica e ancestral.",
      "E": "Erra em todas as afirmativas."
    }
  },
  "2025_p1_q29": {
    "status": "verificada",
    "ideiaChave": "Sociedade e medicina no Egito Antigo: a mumificação articulava hierarquia social, religiosidade e conhecimentos anatômicos e farmacológicos.",
    "passos": [
      "I (V): A prática sistemática de embalsamamento e manipulação de órgãos promoveu avançado conhecimento anatômico e práticas médicas, incluindo procedimentos cranianos.",
      "II (F): A religiosidade permeava também a medicina e a farmacologia egípcias, sem constituir exceção.",
      "III (V): O próprio relato de Heródoto ('Tal a maneira mais luxuosa de embalsamar os mortos') confirma que o processo variava conforme o poder econômico e o status social.",
      "IV (V): A cura no Egito combinava procedimentos empíricos/práticos com rituais, amuletos e fórmulas mágicas.",
      "Estão corretas apenas I, III e IV (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Omite as afirmativas corretas III e IV.",
      "B": "Inclui a afirmativa falsa II (que exclui a medicina da influência religiosa) e omite I e III.",
      "C": "Omite a afirmativa correta I.",
      "D": "Inclui a afirmativa falsa II e omite a IV."
    }
  },
  "2025_p1_q30": {
    "status": "verificada",
    "ideiaChave": "Leitura atenta do eu lírico e da métrica no Arcadismo (Marília de Dirceu, Parte II, Lira IV): Dirceu fala de seus próprios cabelos embranquecidos e usa versos decassílabos e hexassílabos.",
    "passos": [
      "(F) Na 1ª estrofe ('Já, já me vai, Marília, branquejando / Louro cabelo... E pouco já me resta'), o eu lírico lamenta o envelhecimento do seu próprio cabelo, não admira o de Marília.",
      "(V) Na 2ª estrofe, Dirceu dirige-se a Marília refletindo sobre o caráter passageiro da doença ('logo que a doença faz seu termo'), preparando a imagem da amada como saúde e recuperação nas estrofes seguintes.",
      "(F) Os versos não são redondilhas maiores (7 sílabas), mas sim decassílabos (10 sílabas) alternados com um hexassílabo (6 sílabas) no encerramento de cada estrofe, e o tom não é de otimismo pleno.",
      "Sequência correta: F – V – F (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Erra ao classificar os versos como redondilhas maiores e ao negar a 2ª afirmativa.",
      "C": "Erra na 1ª afirmativa ao confundir os cabelos de Dirceu com os de Marília.",
      "D": "Inverte as duas primeiras afirmativas.",
      "E": "Erra na 1ª (cabelos de Dirceu) e na 3ª (métrica decassílaba/hexassílaba, não redondilha maior)."
    }
  },
  "2025_p1_q31": {
    "status": "verificada",
    "ideiaChave": "Nacionalismo musical brasileiro do século XX (Villa-Lobos e Camargo Guarnieri): incorporação de temas folclóricos, populares, indígenas e da natureza brasileira.",
    "passos": [
      "(V) O movimento nacionalista musical inspirou-se diretamente em melodias, ritmos e danças folclóricas e populares brasileiras.",
      "(F) Embora Camargo Guarnieri integre o movimento nacionalista do século XX, Francisco Manuel da Silva (1795–1865) pertence ao século XIX (período imperial/romântico), não ao movimento nacionalista modernista.",
      "(V) Em Choros nº 10 ('Rasga o Coração'), Villa-Lobos evoca os cantos de pássaros amazônicos e motivos indígenas como inspiração musical.",
      "Sequência correta: V – F – V (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Erra ao incluir Francisco Manuel da Silva (século XIX) no movimento musical nacionalista do século XX.",
      "B": "Erra ao negar a inspiração amazônica e indígena presente em Choros nº 10.",
      "D": "Erra na 1ª (nega a inspiração folclórica) e na 2ª (inclui Francisco Manuel da Silva).",
      "E": "Erra ao classificar a 1ª afirmativa como falsa."
    }
  },
  "2025_p1_q32": {
    "status": "verificada",
    "ideiaChave": "Características técnicas e históricas do ballet clássico: trabalho nas pontas dos pés, rotação externa coxo-femural (en dehors), leveza e atuação de grandes bailarinas como Ana Botafogo.",
    "passos": [
      "O enunciado destaca elementos definidores do ballet clássico: equilíbrio sobre as pontas dos pés, rotação externa coxo-femural (en dehors), giros, saltos, poses, leveza e a referência a Ana Botafogo no Theatro Municipal do Rio de Janeiro.",
      "Portanto, trata-se do ballet clássico (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "O ballet de corte surgiu nos séculos XV–XVI (Renascimento) em salões nobres, sem a técnica profissional de pontas dos pés.",
      "C": "A dança moderna surgiu no fim do século XIX/início do XX justamente em ruptura com o rigor acadêmico e o uso de sapatilhas de ponta do ballet clássico.",
      "D": "O ballet neoclássico desenvolveu-se no século XX (como com Balanchine), sendo posterior à origem descrita no texto.",
      "E": "A dança contemporânea (segunda metade do século XX) rompe com a codificação rígida de poses e en dehors."
    }
  },
  "2025_p1_q33": {
    "status": "verificada",
    "ideiaChave": "Contraste entre a medicina árabe-muçulmana medieval (racional e científica, representada pelo Cânone de Medicina de Avicena) e a visão teocêntrica europeia diante das epidemias (flagelantes na Peste Negra).",
    "passos": [
      "A primeira imagem (1353) mostra flagelantes europeus buscando aplacar a ira divina durante a Peste Negra — reflexo do teocentrismo cristão.",
      "A segunda imagem (século X) retrata cuidados corporais e higiênicos no Cânone de Medicina de Avicena — evidência do avançado desenvolvimento científico no mundo islâmico medieval.",
      "Esse contraste histórico está sintetizado corretamente na alternativa E."
    ],
    "alternativasErradas": {
      "A": "Os árabes traduziram obras gregas para o árabe (não para o latim), e as universidades europeias surgiram a partir dos séculos XI–XII, não entre os séculos V e VIII.",
      "B": "A queda demográfica foi consequência da Peste Negra do século XIV, não sua causa (antes da peste houve crescimento demográfico e urbano).",
      "C": "Após a queda do Império Romano e a ruralização da Alta Idade Média, as termas romanas entraram em decadência no Ocidente europeu.",
      "D": "Pelo contrário, o resgate do saber clássico impulsionou a medicina islâmica a um patamar muito mais desenvolvido que o europeu medieval."
    }
  },
  "2025_p1_q34": {
    "status": "verificada",
    "ideiaChave": "Propriedade periódica da energia de ionização: ao longo de um mesmo período da Tabela Periódica (2º período: Li, C, O), a 1ª energia de ionização aumenta da esquerda para a direita.",
    "passos": [
      "Os elementos Li (Z = 3), C (Z = 6) e O (Z = 8) pertencem todos ao 2º período da Tabela Periódica.",
      "Da esquerda para a direita no mesmo período, aumenta a carga nuclear efetiva e diminui o raio atômico, tornando mais difícil retirar o primeiro elétron.",
      "Portanto, EI₁(Li) < EI₁(C) < EI₁(O), confirmando a alternativa E."
    ],
    "alternativasErradas": {
      "A": "Na₂CO₃ + Li₂SO₄ → Li₂CO₃ + Na₂SO₄ é uma reação de dupla troca (permutação), não de deslocamento (simples troca).",
      "B": "O Li₂CO₃ tem solubilidade moderada em água (≈ 13 g/L) e dissocia-se em íons Li⁺ e CO₃²⁻, conferindo condutividade elétrica à solução.",
      "C": "O carbono pertence à família do carbono (grupo 14), não aos halogênios (grupo 17).",
      "D": "O Li₂CO₃ é um sal formado por cátions Li⁺ e ânions CO₃²⁻ unidos por ligação iônica; portanto, é um composto iônico, não molecular."
    }
  },
  "2025_p1_q35": {
    "status": "verificada",
    "ideiaChave": "Práticas de cura e atuação da Inquisição na América Hispânica colonial (século XVIII): saberes botânicos e rituais indígenas e africanos eram perseguidos como feitiçaria e heresia.",
    "passos": [
      "O texto relata a presença de 'curandeiros e mestres em feitiçaria' perseguidos pela Inquisição (1 300 condenados e 7 queimados), enquanto o médico apela para 'confie em Deus'.",
      "Na América Colonial, a Igreja Católica e o Tribunal do Santo Ofício frequentemente enquadravam práticas terapêuticas indígenas e africanas (incluindo o uso de ervas e rituais) como heresia ou feitiçaria.",
      "Logo, a alternativa correta é B."
    ],
    "alternativasErradas": {
      "A": "A escassez de apenas três médicos formados diante da multidão de barbeiros e curandeiros evidencia justamente a precariedade, não o zelo metropolitano com saúde pública.",
      "C": "O próprio trecho contradiz essa afirmação ao citar a condenação de curandeiros e feiticeiros pela Inquisição.",
      "D": "No século XVIII, médicos formados ainda aplicavam a teoria humoral (cataplasmas cáusticas, sanguessugas), muito próxima dos barbeiros sangradores; a epidemiologia moderna só se consolidou no século XIX.",
      "E": "A vacina antirrábica foi desenvolvida por Louis Pasteur apenas em 1885 (século XIX), não existindo no período colonial."
    }
  },
  "2025_p1_q36": {
    "status": "verificada",
    "ideiaChave": "Elementos figurados do sangue: leucócitos (glóbulos brancos) são células nucleadas de forma esférica na circulação, responsáveis pela defesa imunológica.",
    "passos": [
      "(V) Na corrente sanguínea, os leucócitos apresentam formato aproximadamente esférico (diferentemente das hemácias, que são bicôncavas).",
      "(F) A coagulação sanguínea é realizada pelas plaquetas (trombócitos), não pelos leucócitos.",
      "(F) O transporte de gás oxigênio é função das hemácias (eritrócitos), por meio da hemoglobina.",
      "Sequência correta: V – F – F (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Erra ao atribuir aos leucócitos o transporte de oxigênio (função das hemácias).",
      "B": "Erra ao atribuir aos leucócitos a coagulação do sangue (função das plaquetas).",
      "C": "Erra ao negar a forma esférica dos leucócitos e ao atribuir-lhes o transporte de oxigênio.",
      "D": "Erra na 1ª e na 2ª afirmativas, atribuindo coagulação aos leucócitos."
    }
  },
  "2025_p1_q37": {
    "status": "verificada",
    "ideiaChave": "Linearização de função exponencial por meio do logaritmo natural: $y = \\ln(a \\cdot e^{-bt}) = \\ln(a) - b \\cdot t$ gera uma função afim (reta) decrescente.",
    "passos": [
      "Aplicando logaritmo natural em $C = a \\cdot e^{-bt}$: $$y = \\ln(C) = \\ln(a \\cdot e^{-bt})$$",
      "Pelas propriedades dos logaritmos: $$y = \\ln(a) + \\ln(e^{-bt}) = \\ln(a) - b \\cdot t$$",
      "Como $a$ e $b$ são constantes positivas, $-b < 0$; logo, $y(t) = -b \\cdot t + \\ln(a)$ tem gráfico em linha reta decrescente (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Representa a curva exponencial decrescente de $C$ em função de $t$, e não de $y = \\ln(C)$.",
      "B": "Mostra uma curva com concavidade para baixo, incompatível com uma função afim linear.",
      "D": "Representa uma curva exponencial crescente.",
      "E": "Representa uma reta crescente, o que exigiria coeficiente angular positivo ($+b$ em vez de $-b$)."
    }
  },
  "2025_p1_q38_espanhol": {
    "status": "verificada",
    "ideiaChave": "Compreensão de texto jornalístico científico em espanhol: impacto independente da genética e do estilo de vida, medicina participativa e os quatro pilares da combinação ótima de hábitos.",
    "passos": [
      "I (F): O texto afirma exatamente o contrário: genética e estilo de vida têm impacto independente ('tienen un impacto independiente', ℓ. 17–18).",
      "II (V): Os estudos fornecem aos médicos uma via de acesso a uma medicina mais participativa, encorajando o paciente a cuidar da própria saúde (ℓ. 45–48).",
      "III (F): A compensação não é irrisória; o estilo de vida saudável reduz o risco genético em cerca de 62% e prolonga a vida em aproximadamente 5,22 anos.",
      "IV (V): A combinação ótima reúne quatro fatores: não fumar (ausência de tabagismo), atividade física regular (ausência de sedentarismo), sono adequado e dieta saudável (ℓ. 62–64).",
      "Estão corretas apenas II e IV (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Inclui a afirmativa falsa I (o texto enfatiza impacto independente, não vínculo íntimo).",
      "B": "Reúne justamente as duas afirmativas falsas (I e III).",
      "C": "Inclui a afirmativa falsa III, que minimiza a compensação de 62% como 'irrisória'.",
      "E": "Inclui as afirmativas falsas I e III e omite a II."
    }
  },
  "2025_p1_q39_espanhol": {
    "status": "verificada",
    "ideiaChave": "Análise discursiva e gramatical em espanhol: leitura comparativa de dados percentuais, sentido de expressões idiomáticas ('tomar las riendas') e perífrase verbal impessoal de obrigação ('hay que + infinitivo').",
    "passos": [
      "(F) No parágrafo 3, os efeitos não são equitativos: alta predisposição genética eleva o risco de morte prematura em 21%, enquanto um estilo de vida insano eleva o risco em 78%.",
      "(V) 'Alentar' (encorajar) e 'tomar las riendas' (assumir o controle/as rédeas) reforçam o protagonismo e o empoderamento do paciente na medicina participativa.",
      "(V) A perífrase 'Hay que empezar' (haber que + infinitivo) expressa obrigação de caráter impessoal e generalizado, sem determinar um sujeito específico.",
      "Sequência correta: F – V – V (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Erra ao considerar equitativos os percentuais de 21% e 78% e ao negar o sentido de protagonismo na 2ª afirmativa.",
      "C": "Erra ao classificar a 2ª afirmativa como falsa, ignorando o valor de 'alentar' e 'tomar las riendas'.",
      "D": "Erra na 1ª (21% ≠ 78%) e na 3ª (nega o caráter impessoal de 'hay que + infinitivo').",
      "E": "Erra ao negar o valor de obrigação impessoal da perífrase 'hay que empezar'."
    }
  },
  "2025_p1_q40_espanhol": {
    "status": "verificada",
    "ideiaChave": "Leitura multimodal de infográfico em espanhol ('7 Tipos de límites para Aumentar el Bienestar'): integração sistêmica de diferentes dimensões (mental, emocional, física, tempo, conversacional, material e interna).",
    "passos": [
      "O infográfico organiza 7 áreas complementares em formato circular com setas interligadas ao redor da figura central, expressando uma visão sistêmica do bem-estar.",
      "Cada limite incentiva reconhecer demandas internas e estabelecer fronteiras saudáveis em aspectos práticos e relacionais (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Reduz os limites a 'questões transcendentais' e associa obrigatoriamente a meditação a tendências religiosas, ignorando áreas práticas como material, física e tempo.",
      "B": "Os itens 1 ('Saber...') e 6 ('Decidir...') iniciam com verbos no infinitivo, e não apenas no imperativo e indicativo.",
      "D": "As sugestões propõem atitudes ativas (aprender a dizer 'não', ser assertivo, decidir, salvaguardar espaços), não passivas.",
      "E": "Diversos limites envolvem diretamente a relação com outras pessoas (dizer 'não', privacidade, assertividade conversacional e evitar pessoas estressantes)."
    }
  },
  "2025_p1_q38_ingles": {
    "status": "verificada",
    "ideiaChave": "Leitura estrutural de infográfico concêntrico em inglês ('Healthy Places, Healthy People'), organizado do conceito geral no centro para detalhamentos específicos na borda.",
    "passos": [
      "I (V): O círculo central ('Healthy Places, Healthy People') associa diretamente ambientes saudáveis à saúde da população.",
      "II (V): O anel intermediário apresenta 3 características principais: 'Connected places', 'Welcoming places' e 'Responsible places'.",
      "III (V): O anel externo traz 9 qualidades (3 por categoria) que promovem a saúde.",
      "IV (V): Do centro para a margem, a informação progride do geral para o detalhado.",
      "Todas as afirmativas estão corretas (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Omite II, III e IV, todas comprovadas pela organização concêntrica do infográfico.",
      "B": "Omite II e IV, igualmente corretas.",
      "C": "Omite I e III, que correspondem diretamente ao núcleo e aos nove setores externos.",
      "D": "Omite I, embora o círculo central estabeleça exatamente a relação entre lugares e pessoas saudáveis."
    }
  },
  "2025_p1_q39_ingles": {
    "status": "verificada",
    "ideiaChave": "Compreensão detalhada das três categorias do infográfico: 'Connected places' (mobilidade e acesso), 'Welcoming places' (segurança, inclusão e acolhimento) e 'Responsible places' (sustentabilidade e produção local).",
    "passos": [
      "(F) 'Connected places' refere-se a transporte público acessível, acesso a serviços/espaços abertos e deslocamento ativo (a pé, bicicleta, skate), sem mencionar conexão gratuita ou virtual.",
      "(V) 'Welcoming places' engloba segurança dia e noite ('Safe at all times'), inclusão ('Respectful and inclusive') e locais vibrantes onde as pessoas querem estar.",
      "(V) 'Responsible places' inclui opções de alimentos e bebidas frescos cultivados localmente ('Locally grown, fresh food and drink options').",
      "Sequência correta: F – V – V (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Erra na 1ª afirmativa ao atribuir 'conexão gratuita e virtual' ao setor 'Connected places'.",
      "B": "Erra ao negar a 3ª afirmativa sobre alimentos e bebidas produzidos localmente.",
      "D": "Erra ao negar a 2ª afirmativa sobre segurança, inclusão e acolhimento em 'Welcoming places'.",
      "E": "Inverte todas as três afirmativas."
    }
  },
  "2025_p1_q40_ingles": {
    "status": "verificada",
    "ideiaChave": "Formação de palavras em inglês (derivação sufixal para formar adjetivos): sufixos '-y', '-able/-ible' e '-ive'.",
    "passos": [
      "Testando a ordem dos sufixos ('-y', '-able/-ible', '-ive') na alternativa B:",
      "Need + -y → needy (necessitado/carente).",
      "Move + -able → movable/moveable (móvel).",
      "Create + -ive → creative (criativo).",
      "Logo, a alternativa correta é B."
    ],
    "alternativasErradas": {
      "A": "'Local' já é adjetivo e 'place'/'people' não formam adjetivos com '-able' e '-ive'.",
      "C": "'Climate' forma 'climatic' (não 'climaty').",
      "D": "'Current' não recebe '-y' e 'ease' forma 'easy' (não 'easeable').",
      "E": "'Convenience' forma 'convenient' (não com '-y') e 'food' não forma adjetivo com '-able'."
    }
  },
  "2025_p2_q01": {
    "status": "verificada",
    "ideiaChave": "Comparação de sentidos contextuais: nos dois fragmentos, o adjetivo 'verde' é empregado como estratégia de valorização e posicionamento de mercado/marca.",
    "passos": [
      "No Fragmento A, o adjetivo 'verde' surge em uma 'nova dinâmica de mercado' como identificador positivo de sustentabilidade em processos e produtos.",
      "No Fragmento B, 'verde' é citado como adjetivo usado em um 'esforço de marca urbana' para atrair pessoas, empresas, recursos e projetos.",
      "Em ambos os textos, portanto, 'verde' insere-se em um contexto de marketing que agrega valor positivo (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Em B, 'verde' também integra uma categorização (cidade verde, sustentável e inteligente).",
      "C": "A ideia de identificador/selo aparece explicitamente em A, não apenas em B.",
      "D": "Em A, 'verde' não tem sentido depreciativo; a punição do mercado recai sobre indústrias ambientalmente nocivas.",
      "E": "O Fragmento B diferencia explicitamente cidade verde de cidade sustentável, mostrando que não são sinônimos."
    }
  },
  "2025_p2_q02": {
    "status": "verificada",
    "ideiaChave": "Balanceamento estequiométrico e oxirredução na obtenção do alumínio: 2 Al₂O₃(s) + 3 C(s) → 4 Al(s) + 3 CO₂(g).",
    "passos": [
      "Equação balanceada: 2 Al₂O₃(s) + 3 C(s) → 4 Al(s) + 3 CO₂(g).",
      "I (V): O coeficiente estequiométrico do carbono (C) é 3.",
      "II (V): O carbono vai de NOX 0 (em C sólido, substância simples) para NOX +4 (em CO₂, onde cada O vale −2).",
      "III (V): Pela proporção molar, 2 mols de Al₂O₃ produzem 3 mols de CO₂.",
      "IV (F): Para 2 mols de Al₂O₃ são produzidos 4 mols de Al (e não 8 mols).",
      "Estão corretas apenas I, II e III (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Omite as afirmativas corretas II e III.",
      "B": "Omite a afirmativa correta II sobre a variação do NOX do carbono (0 → +4).",
      "C": "Inclui a afirmativa falsa IV (são 4 mols de Al, não 8) e omite I e III.",
      "E": "Inclui a afirmativa falsa IV e omite a I."
    }
  },
  "2025_p2_q03": {
    "status": "verificada",
    "ideiaChave": "Classificação e propriedades das dispersões químicas: soluções verdadeiras (< 1 nm), coloides (1 a 1 000 nm) e suspensões (> 1 000 nm).",
    "passos": [
      "I (V): Partículas coloidais são separadas por técnicas específicas como diálise, ultrafiltração e ultracentrifugação.",
      "II (V): Soluções verdadeiras são homogêneas, têm partículas < 1 nm e não sedimentam (ex.: álcool hidratado e água com sal).",
      "III (V): Suspensões são misturas heterogêneas com partículas > 1 000 nm, visíveis a olho nu ou em microscópio comum (ex.: água com areia e dispersões grosseiras como o granito).",
      "IV (V): Coloides não sedimentam espontaneamente nem ficam retidos em filtro comum (ex.: maionese, fumaça e gelatina).",
      "Todas as afirmativas estão corretas (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Omite as afirmativas corretas II, III e IV.",
      "B": "Omite as afirmativas corretas III e IV.",
      "C": "Omite as afirmativas corretas I e II.",
      "D": "Omite a afirmativa correta I sobre separação de coloides."
    }
  },
  "2025_p2_q04": {
    "status": "verificada",
    "ideiaChave": "Classificação de fontes de energia renováveis e limpas: a energia eólica (ventos) e a solar (radiação solar) são os exemplos mais emblemáticos de fontes renováveis e limpas.",
    "passos": [
      "A energia nuclear (presente em B e E) utiliza urânio, um recurso mineral finito, sendo portanto não renovável.",
      "A alternativa C apresenta 'eólica e solar', duas fontes renováveis e amplamente associadas à geração limpa na transição energética atual.",
      "Gabarito oficial: alternativa C."
    ],
    "alternativasErradas": {
      "A": "Embora eólica e geotérmica sejam fontes renováveis, o gabarito oficial da UFSM selecionou exclusivamente a alternativa C.",
      "B": "A energia nuclear é não renovável.",
      "D": "Embora geotérmica e hídrica sejam fontes renováveis, o gabarito oficial da UFSM selecionou exclusivamente a alternativa C.",
      "E": "A energia nuclear é não renovável."
    },
    "aviso": "Ressalva importante: há ambiguidade no enunciado, pois as fontes geotérmica e hídrica (presentes nas alternativas A e D) também são classificadas como renováveis. Apesar disso, a UFSM manteve exclusivamente a alternativa C no gabarito oficial."
  },
  "2025_p2_q05": {
    "status": "verificada",
    "ideiaChave": "Pressão hidrostática exercida por uma coluna líquida: P = ρ · g · h (aproximadamente 1 atm a cada 10 m de profundidade de água).",
    "passos": [
      "Dados: densidade da água ρ = 10³ kg/m³, g ≈ 10 m/s², profundidade máxima h = 170 m e 1 atm ≈ 10⁵ N/m².",
      "Cálculo da pressão devida apenas à coluna de água: P = 10³ × 10 × 170 = 1,7 × 10⁶ N/m².",
      "Convertendo para atm: P = (1,7 × 10⁶) / 10⁵ = 17 atm (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Corresponde à profundidade média de 20 m (2 atm), e não à de maior profundidade (170 m).",
      "B": "Subestima a pressão hidrostática a 170 m.",
      "D": "Confunde a profundidade média (20 m) com a pressão em atm.",
      "E": "Esquece de dividir a profundidade (170 m) por 10 m/atm."
    }
  },
  "2025_p2_q06": {
    "status": "verificada",
    "ideiaChave": "Rendimento máximo de uma máquina térmica reversível (Ciclo de Carnot): η = 1 − (T_f / T_q), com temperaturas obrigatoriamente em Kelvin (K).",
    "passos": [
      "Conversão das temperaturas para Kelvin: T_q = 127 + 273 = 400 K; T_f = 27 + 273 = 300 K.",
      "Cálculo do rendimento de Carnot: η = 1 − (300 / 400) = 1 − 0,75 = 0,25.",
      "Em porcentagem: 0,25 × 100% = 25% (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Rendimento de 100% viola a 2ª Lei da Termodinâmica (exigiria T_f = 0 K).",
      "B": "Resulta de aplicar a fórmula diretamente em graus Celsius sem converter para Kelvin: 1 − 27/127 ≈ 79%.",
      "C": "Corresponde à razão T_f / T_q = 300/400 = 75%, esquecendo de subtrair de 1.",
      "E": "Corresponde à razão em Celsius 27/127 ≈ 21%."
    }
  },
  "2025_p2_q07": {
    "status": "verificada",
    "ideiaChave": "Estequiometria de reações consecutivas com rendimento percentual e volume molar gasoso nas CNTP (22,4 L/mol).",
    "passos": [
      "Somando as três etapas consecutivas, a proporção global é 1 mol de UO₃(s) → 1 mol de UF₆(g).",
      "Massa molar de UO₃: M = 238 + 3×16 = 286 g/mol.",
      "Número de mols de UO₃ em 2,86 kg (2 860 g): n = 2 860 / 286 = 10 mols.",
      "Com rendimento final de 10%, obtém-se n(UF₆) = 10 × 0,10 = 1 mol de UF₆ gasoso.",
      "Nas CNTP, 1 mol de gás ocupa 22,4 litros (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "286 g corresponde a 10% da massa inicial de UO₃, e não à massa de UF₆ (que seria 352 g).",
      "C": "Confunde a massa molar do UF₆ (352 g/mol) com volume em litros.",
      "D": "Confunde a massa inicial em gramas (2 860 g) com volume em litros.",
      "E": "Corresponde à massa teórica de 10 mols de UF₆ (rendimento de 100%), desconsiderando o rendimento de 10%."
    }
  },
  "2025_p2_q08": {
    "status": "verificada",
    "ideiaChave": "Análise semântica de aposto explicativo: identificação de valores de pioneirismo ('o primeiro'), mobilidade ('itinerante') e delimitação espacial ('do Brasil').",
    "passos": [
      "I (V): 'o primeiro' atribui caráter pioneiro ao CineSolar.",
      "II (V): 'cinema itinerante' indica que o projeto se desloca por diferentes localidades.",
      "III (F): 'movido a energia solar' especifica a fonte de energia, não generaliza o conceito.",
      "IV (F): 'do Brasil' delimita o pioneirismo ao território brasileiro, sem afirmar exclusividade mundial.",
      "Estão corretas apenas I e II (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Inclui a afirmativa falsa III ('movido a energia solar' especifica, não generaliza).",
      "C": "Reúne justamente as duas afirmativas falsas (III e IV).",
      "D": "Inclui a afirmativa falsa IV, que extrapola 'do Brasil' para exclusividade mundial.",
      "E": "Inclui as afirmativas falsas III e IV e omite a I."
    }
  },
  "2025_p2_q09": {
    "status": "verificada",
    "ideiaChave": "Leitura multimodal (imagem + texto verbal): contraste entre o público retratado na fotografia e a ampliação expressa pela metonímia 'todas as idades'.",
    "passos": [
      "Na fotografia do cartaz, a plateia exibida é composta majoritariamente por crianças e jovens.",
      "Na legenda da postagem (ℓ. 13), o texto amplia esse público usando a metonímia 'encanta todas as idades' (ou seja, pessoas de todas as faixas etárias).",
      "Portanto, a alternativa correta é C."
    ],
    "alternativasErradas": {
      "A": "'Cachoeirinha terá' e 'Cachoeirinha será palco' expressam processos relacionais/de estado, não dois processos de ação.",
      "B": "A postagem adota registro formal/padrão de divulgação cultural, não linguagem informal.",
      "D": "Os verbos 'traz' e 'promete' reforçam — e não contrastam com — o protagonismo do CineSolar.",
      "E": "O texto informa que o local é uma escola municipal (EMEB Portugal), mas não permite deduzir que um agente público patrocina as sessões."
    }
  },
  "2025_p2_q10": {
    "status": "verificada",
    "ideiaChave": "Leis da Termodinâmica: Lei Zero (igualdade de temperatura, não de energia interna), convenção de sinal do trabalho em ΔU = Q − W e aumento de entropia em processos irreversíveis.",
    "passos": [
      "(F) Pela Lei Zero, dois sistemas em equilíbrio térmico têm a mesma temperatura, mas não necessariamente a mesma energia interna (que depende também da massa/mols e da natureza do sistema).",
      "(V) Na convenção ΔU = Q − W, o trabalho realizado pelo gás na expansão é positivo (W > 0); logo, na compressão (trabalho realizado sobre o gás), tem-se W < 0.",
      "(V) Pela 2ª Lei da Termodinâmica, em um sistema isolado que sofre um processo irreversível, a entropia aumenta (S_final > S_inicial).",
      "Sequência correta: F – V – V (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Erra ao classificar a 2ª afirmativa como falsa, invertendo o sinal do trabalho na compressão.",
      "B": "Erra ao negar a 3ª afirmativa, que enuncia corretamente o aumento de entropia em processos irreversíveis.",
      "D": "Erra na 1ª (confunde temperatura com energia interna) e na 3ª afirmativa.",
      "E": "Erra na 1ª e na 2ª afirmativas."
    }
  },
  "2025_p2_q11": {
    "status": "verificada",
    "ideiaChave": "Equilíbrio químico do sistema CO₂ / HCO₃⁻ / CO₃²⁻ em função do pH na biodigestão anaeróbia (leitura de diagrama de especiação).",
    "passos": [
      "I (V): Conforme o texto-base da Embrapa adotado pela banca, variações acentuadas na queda de pH elevam a fração molecular de CO₂ no meio reacional.",
      "II (V): Ao elevar o pH, o equilíbrio CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻ desloca-se no sentido de formação de ácido carbônico e liberação de íons H⁺ para tamponar o meio.",
      "III (V): Pelo gráfico, em pH 4 quase 100% está na forma de CO₂ livre, e em pH 13 quase 100% está na forma de íon carbonato (CO₃²⁻).",
      "IV (V): A linha tracejada no gráfico mostra o ponto de equilíbrio (50%/50%) entre CO₂ e HCO₃⁻ situado entre pH 6 e 7.",
      "Segundo o gabarito oficial, todas as afirmativas (I, II, III e IV) estão corretas (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Considera apenas II, omitindo III e IV (diretamente visíveis no gráfico) e I.",
      "B": "Omite III e IV, confirmadas diretamente pelo diagrama de especiação.",
      "C": "Omite as afirmativas I e II, validadas pela banca.",
      "D": "Omite a afirmativa II, validada pela banca."
    },
    "aviso": "Ressalva físico-química: a afirmativa I é tecnicamente discutível, pois em pH muito baixo o CO₂ molecular livre tende a escapar para a fase gasosa em vez de permanecer dissolvido em maior quantidade no meio líquido. Ainda assim, a banca considerou todas as afirmativas corretas (gabarito E)."
  },
  "2025_p2_q12": {
    "status": "verificada",
    "ideiaChave": "Probabilidade em espaço amostral equiprovável: P(E) = casos favoráveis / total de casos (n = 400 animais: 240 vacas, 100 bezerros e 60 touros).",
    "passos": [
      "I (V): Não ser bezerro = 400 − 100 = 300 ⇒ P = 300/400 = 3/4.",
      "II (F): Ser bezerro ou touro = 100 + 60 = 160 ⇒ P = 160/400 = 2/5 (e não 1/5).",
      "III (V): Ser vaca ou touro = 240 + 60 = 300 ⇒ P = 300/400 = 3/4.",
      "IV (V): Não ser touro = 400 − 60 = 340 ⇒ P = 340/400 = 17/20.",
      "Estão corretas apenas I, III e IV (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Omite as afirmativas corretas III e IV.",
      "B": "A afirmativa II é falsa, pois 160/400 equivale a 2/5, não a 1/5.",
      "C": "Omite a afirmativa correta I.",
      "E": "Inclui a afirmativa falsa II."
    }
  },
  "2025_p2_q13": {
    "status": "verificada",
    "ideiaChave": "Economia colonial americana (sistema de plantation): monocultura de exportação, tráfico transatlântico de africanos escravizados e impactos demográficos e ambientais.",
    "passos": [
      "(V) A agricultura colonial voltada à exportação (plantation) baseou-se em grandes monoculturas, reduzindo a biodiversidade vegetal nativa.",
      "(V) O tráfico negreiro constituiu uma migração forçada que, junto à colonização europeia, contribuiu para a circulação de patógenos que dizimaram populações indígenas.",
      "(F) A América não era 'desabitada' antes dos europeus, e o trabalho escravizado destinou-se prioritariamente às grandes lavouras e à mineração rural, não para fundar as principais cidades em áreas vazias.",
      "Sequência correta: V – V – F (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Erra ao negar o impacto da monocultura exportadora sobre a biodiversidade vegetal.",
      "C": "Erra ao negar a 2ª afirmativa sobre a migração forçada e a disseminação de doenças.",
      "D": "Erra na 1ª e na 3ª afirmativas, aceitando a ideia de 'regiões desabitadas'.",
      "E": "Inverte a 2ª e a 3ª afirmativas."
    }
  },
  "2025_p2_q14": {
    "status": "verificada",
    "ideiaChave": "Adubação verde: cultivo de plantas (especialmente leguminosas) para incorporação ao solo, promovendo fixação de nitrogênio, aumento de matéria orgânica e melhoria física, química e biológica.",
    "passos": [
      "I (V): Melhora a estrutura física (agregação, retenção de água) e química (disponibilidade de nutrientes) do solo.",
      "II (V): Estimula a microbiota e a fauna edáfica, aumentando a diversidade biológica.",
      "III (V): Leguminosas associadas a bactérias fixadoras incorporam nitrogênio ao solo.",
      "IV (F): A adubação verde aumenta — e não reduz — o teor de matéria orgânica do solo.",
      "Estão corretas apenas I, II e III (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Inclui a afirmativa falsa IV e omite II e III.",
      "B": "Omite a afirmativa correta I.",
      "C": "Inclui a afirmativa falsa IV e omite I e II.",
      "E": "Inclui a afirmativa falsa IV e omite a III."
    }
  },
  "2025_p2_q15": {
    "status": "verificada",
    "ideiaChave": "Nutrição mineral vegetal: macronutrientes (C, H, O, N, P, K, Ca, Mg, S) vs. micronutrientes (Fe, Cl, Mn, Zn, Cu, B, Mo, Ni), e papel do magnésio na clorofila.",
    "passos": [
      "I (F): Micronutrientes são elementos minerais absorvidos do solo pela raiz, não produzidos na fotossíntese.",
      "II (V): Nitrogênio (N), hidrogênio (H) e carbono (C) são macronutrientes.",
      "III (F): O fósforo (P) é um macronutriente primário (NPK), não micronutriente.",
      "IV (V): O magnésio (Mg) compõe o núcleo da molécula de clorofila; sua deficiência causa clorose (amarelecimento foliar).",
      "Estão corretas apenas II e IV (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Omite a afirmativa correta IV sobre o papel do magnésio na clorofila.",
      "B": "Reúne justamente as duas afirmativas falsas (I e III).",
      "D": "Inclui as afirmativas falsas I e III e omite a II.",
      "E": "Considera verdadeiras I (fotossíntese produzindo minerais) e III (fósforo como micronutriente)."
    }
  },
  "2025_p2_q16": {
    "status": "verificada",
    "ideiaChave": "Cálculo proporcional de áreas de triângulos: dois triângulos retângulos isósceles de hipotenusa L (área T = L²/4 cada) e um triângulo equilátero de lado L (área L²√3/4 = T√3).",
    "passos": [
      "O triângulo retângulo isósceles à direita (ângulos de 45°) tem hipotenusa L, catetos L/√2 e área T = (1/2)·(L/√2)² = L²/4.",
      "O triângulo retângulo isósceles à esquerda é congruente ao da direita, possuindo a mesma área T.",
      "O triângulo central em cinza tem os três lados iguais a L (equilátero), logo sua área é A_eq = (L²√3)/4 = T√3.",
      "Como a área T produz 30 kg, a produção total na área cinza (T + T + T√3) é: 30 + 30 + 30·√3.",
      "Usando √3 ≈ 1,7 (pois 1,7² ≈ 3): 60 + 30 × 1,7 = 60 + 51 = 111 kg (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Equivale a considerar os três triângulos com a mesma área T (3 × 30 = 90 kg), ignorando o fator √3.",
      "B": "Erro de cálculo na área do triângulo equilátero.",
      "C": "Erro de aproximação ou de soma das áreas parciais.",
      "E": "Superestima a área do triângulo equilátero como se valesse 2T (4 × 30 = 120 kg)."
    }
  },
  "2025_p2_q17": {
    "status": "verificada",
    "ideiaChave": "Interpretação de tirinha: relação de oposição ('ir de encontro a'), simultaneidade ('enquanto') e articulação entre dimensões econômica, ambiental e cultural da agrofloresta.",
    "passos": [
      "I (V): 'Ir de encontro a' significa opor-se; o 1º quadro mostra que a agrofloresta produz alimentos sem desmatar, contrariando a visão tradicional.",
      "II (F): O conectivo 'ENQUANTO' no 2º quadro indica simultaneidade entre produção e proteção, e não alternância.",
      "III (F): 'Agroflorestas' é um termo composto de sentido literal (integração entre agricultura e floresta), não linguagem figurada.",
      "IV (V): Os três quadros articulam dimensão econômica (produção de alimentos o ano todo), ambiental (proteção do solo, água e biodiversidade) e cultural (saberes indígenas ancestrais).",
      "Estão corretas apenas I e IV (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "A afirmativa III é falsa, pois 'agroflorestas' não é linguagem figurada.",
      "B": "Omite a afirmativa correta I.",
      "C": "Inclui a afirmativa falsa II, que troca simultaneidade por alternância.",
      "E": "Reúne justamente as duas afirmativas falsas (II e III)."
    }
  },
  "2025_p2_q18": {
    "status": "verificada",
    "ideiaChave": "Leitura multimodal: a fala ('há muitas e muitas gerações') e a caracterização indígena do personagem no 3º quadro evidenciam o caráter tradicional das agroflorestas.",
    "passos": [
      "No 3º quadro, uma criança indígena rebate a ideia de que a agrofloresta seria 'novidade', afirmando que ela existe 'há muitas e muitas gerações'.",
      "A transmissão intergeracional de práticas ancestrais de povos originários caracteriza um saber tradicional (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "'Etário' refere-se à idade das pessoas, não à ancestralidade de uma prática cultural.",
      "B": "'Intrageracional' significa dentro de uma mesma geração, contrariando 'muitas e muitas gerações' (intergeracional).",
      "C": "'Regional' restringe geograficamente o conceito sem traduzir a ideia de continuidade geracional.",
      "D": "'Inovador' contradiz diretamente a fala do 3º quadro ('Para muitos, é novidade... mas elas existem há muitas gerações')."
    }
  },
  "2025_p2_q19": {
    "status": "verificada",
    "ideiaChave": "Progressão aritmética modelada por função linear A_n = 50 + n·r: expressar h em função de N usando as duas condições dadas.",
    "passos": [
      "No ano N: A_N = 50 + N·r = 80 ⇒ N·r = 30 ⇒ r = 30 / N.",
      "Em h anos após N (ou seja, no ano N + h): A_{N+h} = 50 + (N + h)·r = 120 ⇒ N·r + h·r = 70.",
      "Substituindo N·r = 30: 30 + h·r = 70 ⇒ h·r = 40.",
      "Substituindo r = 30 / N: h · (30 / N) = 40 ⇒ h = (4/3)·N ≈ 1,333·N.",
      "Verificando os intervalos: 5/4 = 1,25 e 3/2 = 1,50, logo (5/4)N ≤ h < (3/2)N (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Intervalo [1·N, 1,25·N) é menor que 1,333·N.",
      "C": "Intervalo [1,5·N, 1,75·N) está acima de 1,333·N.",
      "D": "Intervalo [1,75·N, 2·N) está acima de 1,333·N.",
      "E": "Intervalo [2·N, 2,25·N) está muito acima de 1,333·N."
    }
  },
  "2025_p2_q20": {
    "status": "verificada",
    "ideiaChave": "Análise combinatória — combinação simples C(n, p) = n! / [p!(n − p)!], pois a ordem de escolha dos 6 produtos não altera a oferta.",
    "passos": [
      "Escolher 6 produtos distintos dentre 10 disponíveis sem importar a ordem: C(10, 6) = C(10, 4).",
      "C(10, 4) = (10 × 9 × 8 × 7) / (4 × 3 × 2 × 1) = 5 040 / 24 = 210 ofertas (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Resulta de multiplicar simplesmente 10 × 6 = 60.",
      "C": "Corresponde a 6! = 720 (permutação de 6 elementos).",
      "D": "Corresponde ao arranjo A(10, 4) = 5 040, que considera a ordem dos elementos.",
      "E": "Corresponde a 10⁶ = 1 000 000 (escolha com repetição e com ordem)."
    }
  },
  "2025_p2_q21": {
    "status": "verificada",
    "ideiaChave": "Características gerais das bactérias (Domínio Bacteria): seres procariontes, unicelulares, de nutrição variada (autotrófica ou heterotrófica) e reprodução assexuada (bipartição).",
    "passos": [
      "(F) Bactérias são organismos procariontes, porém unicelulares (e não multicelulares).",
      "(V) Quanto à nutrição, existem bactérias autotróficas (fotossintetizantes ou quimiossintetizantes) e heterotróficas.",
      "(V) Reproduzem-se assexuadamente, sobretudo por divisão binária (bipartição).",
      "Sequência correta: F – V – V (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Erra em todas as afirmativas, aceitando bactérias como multicelulares.",
      "B": "Erra na 1ª (multicelulares) e na 3ª (nega reprodução assexuada).",
      "D": "Erra ao classificar bactérias como multicelulares na 1ª e negar a diversidade nutricional na 2ª.",
      "E": "Erra ao negar que bactérias podem ser autotróficas ou heterotróficas."
    }
  },
  "2025_p2_q22": {
    "status": "verificada",
    "ideiaChave": "Sociologia do trabalho e economia solidária: cooperativas de catadores baseiam-se no associativismo e na cooperação frente às insuficiências do Mercado (incorporação) e do Estado (proteção).",
    "passos": [
      "A imagem da ANCAT mostra trabalhadoras uniformizadas em trabalho coletivo organizado: 'associativismo' e 'cooperação'.",
      "As exigências crescentes dificultam o acesso ao mercado de trabalho 'formal'.",
      "Na última frase, 'respectivamente, à incorporação e à proteção' exige a ordem 'Mercado' (incorporação produtiva) e 'Estado' (proteção social).",
      "Sequência correta: associativismo – cooperação – formal – Mercado – Estado (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Troca associativismo/cooperação por individualismo/competição e formal por informal.",
      "C": "Inverte 'Estado' e 'Mercado' em relação a 'incorporação e proteção, respectivamente'.",
      "D": "Traz 'individualismo', 'informal' e inverte 'Estado' e 'Mercado'.",
      "E": "Usa 'competição' em vez de 'cooperação'."
    }
  },
  "2025_p2_q23": {
    "status": "verificada",
    "ideiaChave": "Análise de função trigonométrica T(x) = 15 + 10·cos(π·(x/20 − 99)) no intervalo [1990, 2020]: máximo T = 25 (quando cos = 1) e mínimo T = 5 (quando cos = −1).",
    "passos": [
      "Para x = 1990: π(1990/20 − 99) = 0,5π ⇒ cos(0,5π) = 0 ⇒ T(1990) = 15. Como o máximo é 25, houve anos melhores que 1990 → I (V).",
      "Para x = 2000: π(2000/20 − 99) = π ⇒ cos(π) = −1 ⇒ T(2000) = 15 − 10 = 5 (valor mínimo absoluto) → II (V).",
      "Para x = 2010: π(2010/20 − 99) = 1,5π ⇒ cos(1,5π) = 0 ⇒ T(2010) = 15. Como T(2000) = 5 < 15, houve anos piores que 2010 → III (V).",
      "Para x = 2020: π(2020/20 − 99) = 2π ⇒ cos(2π) = 1 ⇒ T(2020) = 15 + 10 = 25 (valor máximo absoluto). Logo, não houve anos melhores que 2020 → IV (F).",
      "Estão corretas apenas I, II e III (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Omite as afirmativas corretas II e III.",
      "B": "Omite as afirmativas corretas I e III.",
      "C": "Inclui a afirmativa falsa IV (2020 atingiu o máximo T = 25) e omite I e II.",
      "E": "Inclui a afirmativa falsa IV."
    }
  },
  "2025_p2_q24": {
    "status": "verificada",
    "ideiaChave": "Experiência Democrática no Brasil (1945–1964): ampliação da participação eleitoral e popular acompanhada de intensa polarização, crises políticas, manobras institucionais e conspirações.",
    "passos": [
      "Entre 1945 e 1964, o Brasil viveu eleições diretas, comícios e mobilização popular em torno de projetos para reduzir desigualdades.",
      "Simultaneamente, o período foi marcado por forte instabilidade: campanhas de difamação (crise de 1954), manobras institucionais (parlamentarismo de 1961) e conspirações que culminaram no golpe de 1964.",
      "Isso está descrito com precisão na alternativa E."
    ],
    "alternativasErradas": {
      "A": "Os partidos (como UDN, PTB e PSD) divergiram profundamente sobre política econômica, e não havia consenso sobre preservação de biomas.",
      "B": "A criação da Petrobras (1953) associou-se ao nacionalismo energético e ao avanço do rodoviarismo, não à ampliação ferroviária.",
      "C": "Não foi implementado um amplo projeto de reforma agrária nem de demarcação de terras indígenas nesse período.",
      "D": "Os grupos populares tiveram intensa participação em greves e manifestações públicas, não se ausentaram da política."
    }
  },
  "2025_p2_q25": {
    "status": "verificada",
    "ideiaChave": "Impactos socioambientais da Revolução Industrial: expansão da mineração e queima de carvão mineral, urbanização acelerada sem planejamento ambiental e intensificação da exploração de recursos naturais.",
    "passos": [
      "I (V): A máquina a vapor impulsionou fortemente a mineração e a queima de carvão mineral (combustível fóssil).",
      "II (F): O trabalho fabril assalariado inicial caracterizou-se por salários baixíssimos, longas jornadas e exploração infantil, não promovendo desenvolvimento social amplo.",
      "III (V): O êxodo rural gerou rápida concentração populacional em cidades industriais insalubres, sem preocupação com impactos ambientais.",
      "IV (F): A industrialização aumentou — e não eliminou — a dependência humana em relação aos recursos naturais.",
      "Estão corretas apenas I e III (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Omite a afirmativa correta III sobre a urbanização sem controle ambiental.",
      "C": "Inclui a afirmativa falsa II e omite a I.",
      "D": "Inclui a afirmativa falsa IV (independência dos recursos naturais).",
      "E": "Inclui as afirmativas falsas II e IV e omite a III."
    }
  },
  "2025_p2_q26": {
    "status": "verificada",
    "ideiaChave": "Agravamento do efeito estufa: retenção excessiva de radiação térmica irradiada pela superfície terrestre devido ao acúmulo de gases como o CO₂ na atmosfera.",
    "passos": [
      "O aumento de gases de efeito estufa (especialmente dióxido de carbono proveniente de combustíveis fósseis) intensifica o bloqueio/retenção do calor irradiado pela Terra.",
      "Essa definição corresponde exatamente à alternativa A."
    ],
    "alternativasErradas": {
      "B": "Define chuva ácida.",
      "C": "Define a camada de ozônio (O₃).",
      "D": "Define massas de ar.",
      "E": "Define ventos (circulação atmosférica)."
    }
  },
  "2025_p2_q27": {
    "status": "verificada",
    "ideiaChave": "Ondas eletromagnéticas (c = λ·f) e ressonância: menor comprimento de onda implica maior frequência; absorção em frequências próprias caracteriza ressonância.",
    "passos": [
      "(F) Como c = λ·f, a frequência é inversamente proporcional ao comprimento de onda. A radiação solar (λ ≈ 5×10⁻⁷ m) tem comprimento de onda menor — e portanto frequência MAIOR — que a emitida pela Terra (λ ≈ 1×10⁻⁵ m).",
      "(V) A absorção de radiação cuja frequência coincide com uma frequência própria (natural) de vibração da molécula denomina-se ressonância.",
      "(V) Frequência, comprimento de onda e amplitude são grandezas características de qualquer onda (mecânica ou eletromagnética).",
      "Sequência correta: F – V – V (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Erra ao negar que a absorção em frequência própria é o fenômeno da ressonância.",
      "C": "Erra na 1ª afirmativa, invertendo a relação inversa entre frequência e comprimento de onda.",
      "D": "Erra na 1ª e na 3ª afirmativas.",
      "E": "Inverte todas as três afirmativas."
    }
  },
  "2025_p2_q28": {
    "status": "verificada",
    "ideiaChave": "Refugiados climáticos e atuação humanitária da ACNUR: redução de vulnerabilidades, capacitação para resiliência comunitária e proteção internacional frente a eventos extremos.",
    "passos": [
      "I (V): Reduzir a vulnerabilidade das populações aos riscos ambientais das mudanças climáticas é objetivo central do fundo.",
      "II (V): Capacitar comunidades para preparação, resistência e recuperação traduz o conceito de resiliência climática.",
      "III (V): Proteger pessoas deslocadas à força por eventos climáticos extremos é a missão explícita da ACNUR no texto.",
      "IV (F): 'Conflitos aduaneiros' dizem respeito a alfândega e comércio internacional de mercadorias, sem relação com o fundo humanitário da ACNUR.",
      "Estão corretas apenas I, II e III (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Omite as afirmativas corretas II e III.",
      "B": "Omite as afirmativas corretas I e III.",
      "C": "Inclui a afirmativa falsa IV (conflitos aduaneiros) e omite I e II.",
      "E": "Inclui a afirmativa falsa IV."
    }
  },
  "2025_p2_q29": {
    "status": "verificada",
    "ideiaChave": "Ética ambiental e justiça climática: a crise climática exige tanto adaptação às desigualdades socioeconômicas quanto responsabilidade moral intergeracional e transformações políticas/culturais.",
    "passos": [
      "(V) O 1º parágrafo destaca que setores vulneráveis em países em desenvolvimento (agricultura, indústria) dificultam políticas duras imediatas, exigindo equilíbrio com as realidades econômicas e sociais.",
      "(F) O 2º parágrafo afirma expressamente que a resposta exige 'não apenas avanços e inovações tecnológicas, mas também importantes transformações políticas e socioculturais' — e não a técnica em detrimento do social/político.",
      "(V) O 3º parágrafo fundamenta a responsabilidade moral intergeracional: proteger as gerações futuras mesmo mediante sacrifícios econômicos no presente.",
      "Sequência correta: V – F – V (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Erra na 2ª (reduz o problema à técnica) e na 3ª (nega a responsabilidade intergeracional).",
      "C": "Inverte todas as três afirmativas.",
      "D": "Erra ao negar a 1ª afirmativa sobre os obstáculos econômicos nos países em desenvolvimento.",
      "E": "Erra na 1ª e na 2ª afirmativas."
    }
  },
  "2025_p2_q30": {
    "status": "verificada",
    "ideiaChave": "Desenvolvimento sustentável e contradições socioambientais: os modos de vida dos povos originários demonstram relação sustentável com a natureza, mas sofrem pressão de setores predatórios.",
    "passos": [
      "O texto expõe o dilema entre reduzir desigualdades e evitar o colapso ambiental causado pelo modelo de consumo e desperdício.",
      "Nesse contexto, sociedades tradicionais (como povos originários americanos) mantêm relação harmoniosa com os ecossistemas, enfrentando opressão de frentes de exploração desenfreada (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Não há consenso pleno nem cumprimento imediato e integral dos tratados climáticos internacionais.",
      "C": "O desenvolvimento sustentável busca transformar cidades e sistemas produtivos, não retornar à vida rural pré-industrial.",
      "D": "O desperdício concentrado em minorias não significa que as necessidades básicas mundiais estejam atendidas nem justifica degradação.",
      "E": "Países mais ricos são historicamente os maiores emissores e ainda apresentam desigualdades internas e resistência a metas ambientais."
    }
  },
  "2025_p2_q31": {
    "status": "verificada",
    "ideiaChave": "Correntes do pensamento ambientalista: preservacionismo (proteção integral/natureza intocada), conservacionismo (uso racional dos recursos) e desenvolvimento socioambiental (novo padrão econômico-ecológico).",
    "passos": [
      "(V) O preservacionismo defende manter ecossistemas naturais praticamente intocados pela ação humana.",
      "(V) O conservacionismo propõe o manejo e o uso racional/sustentável dos recursos naturais.",
      "(V) O desenvolvimento socioambiental busca conciliar crescimento econômico e proteção ambiental mediante um novo padrão global de desenvolvimento.",
      "Sequência correta: V – V – V (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Erra ao negar a proposta do desenvolvimento socioambiental na 3ª afirmativa.",
      "B": "Erra ao negar a definição correta de conservacionismo na 2ª afirmativa.",
      "C": "Erra na 1ª (preservacionismo) e na 3ª afirmativa.",
      "E": "Erra na 1ª e na 2ª afirmativas."
    }
  },
  "2025_p2_q32": {
    "status": "verificada",
    "ideiaChave": "Arte Contemporânea e patrimônio cultural: ações performáticas de ativistas sobre obras consagradas (Picasso e Van Gogh) têm forte impacto político/crítico, mas não constituem obras de Arte Contemporânea.",
    "passos": [
      "As duas imagens mostram atos de protesto/vandalismo sobre obras históricas (Guernica, de Picasso, e Girassóis, de Van Gogh).",
      "Embora possuam forte caráter performático, midiático e crítico, essas ações de sabotagem contra o patrimônio não devem ser classificadas como obras de Arte Contemporânea (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "A pichação de Guernica (1974) não foi feita por ativistas climáticos nem tratava de 'queimadas espanholas na guerra do Vietnã'.",
      "B": "Guernica é uma pintura cubista modernista sobre o bombardeio na Guerra Civil Espanhola, não uma performance sobre o mercado de arte.",
      "C": "Os ativistas do 'Just Stop Oil' protestavam contra combustíveis fósseis, não contra 'óleo de oliva e sopa de tomate', e as ações não são obras de Arte Contemporânea.",
      "D": "Arremessar tinta ou alimentos sobre quadros em museus não constitui 'preservação do patrimônio cultural'."
    }
  },
  "2025_p2_q33": {
    "status": "verificada",
    "ideiaChave": "Primeira geração do Romantismo brasileiro (nacionalista/indianista): exaltação ufanista da natureza e construção da identidade nacional, exemplificada por Gonçalves Dias ('Canção do Exílio').",
    "passos": [
      "Os versos da alternativa C ('Nosso céu tem mais estrelas, / Nossas várzeas têm mais flores, / Nossos bosques têm mais vida, / Nossa vida mais amores') pertencem à 'Canção do Exílio', de Gonçalves Dias.",
      "O poema sintetiza os ideais da 1ª geração romântica: exaltação da fauna, da flora e da pátria brasileira (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Versos de Álvares de Azevedo (2ª geração / ultrarromantismo: atmosfera noturna e melancólica).",
      "B": "Versos de 'O Navio Negreiro', de Castro Alves (3ª geração / condoreirismo abolicionista).",
      "D": "Lírica amorosa voltada ao sofrimento sentimental, sem o projeto nacionalista de exaltação da natureza.",
      "E": "Versos de 'Cântico do Calvário', de Fagundes Varela (elegia da 2ª geração romântica)."
    }
  },
  "2025_p2_q34": {
    "status": "verificada",
    "ideiaChave": "Benefícios psicossociais, ecológicos e fisiológicos da prática de atividades físicas ao ar livre em ambientes arborizados.",
    "passos": [
      "(F) A prática de atividade física ao ar livre não causa 'deficit ecológico'; pelo contrário, fortalece o vínculo saudável com a natureza.",
      "(V) Habitar e usufruir de espaços abertos e arborizados estimula o cuidado e a consciência ambiental.",
      "(V) Atividades ao ar livre (trilha, caminhada, arvorismo) melhoram a aptidão física e reduzem o risco de doenças crônicas.",
      "Sequência correta: F – V – V (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Erra na 1ª (atribui deficit ecológico) e na 2ª (nega a consciência ambiental).",
      "C": "Erra ao negar os benefícios físicos e preventivos na 3ª afirmativa.",
      "D": "Erra ao negar a promoção de consciência ambiental na 2ª afirmativa.",
      "E": "Erra na 1ª e na 3ª afirmativas."
    }
  },
  "2025_p2_q35": {
    "status": "verificada",
    "ideiaChave": "Anatomia do sistema respiratório humano: vias aéreas e pulmões (brônquios, bronquíolos e alvéolos), revestimento pulmonar pela pleura e papel muscular do diafragma.",
    "passos": [
      "(V) O sistema respiratório inclui cavidades nasais, boca, faringe, laringe, traqueia, brônquios, bronquíolos e alvéolos, sendo os três últimos constituintes dos pulmões.",
      "(F) A membrana que reveste os pulmões é a pleura; o diafragma é um músculo responsável pelos movimentos respiratórios.",
      "(F) A pleura reveste os pulmões e a cavidade torácica, não reveste a traqueia.",
      "Sequência correta: V – F – F (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Erra na 3ª afirmativa ao afirmar que a pleura reveste a traqueia.",
      "B": "Erra na 2ª afirmativa ao confundir pleura (membrana) com diafragma (músculo).",
      "D": "Inverte todas as três afirmativas.",
      "E": "Erra na 1ª e na 3ª afirmativas."
    }
  },
  "2025_p2_q36": {
    "status": "verificada",
    "ideiaChave": "Ironia e análise psicológica em Machado de Assis ('Memórias Póstumas de Brás Cubas'): sob o disfarce da filantropia, prevalece a vaidade e o desejo de fama ('sede de nomeada', 'amor da glória').",
    "passos": [
      "Brás Cubas confessa explicitamente que o que mais o influenciou foi 'o gosto de ver impressas nos jornais, mostradores, folhetos, esquinas, e enfim nas caixinhas do remédio, estas três palavras: Emplasto Brás Cubas'.",
      "Ele arremata chamando essa motivação de 'paixão do arruído, do cartaz', 'sede de nomeada' e 'amor da glória' — ou seja, vaidade de ter seu nome difundido publicamente (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "O emplasto era 'anti-hipocondríaco', não para curar a pneumonia que vitimou o narrador.",
      "C": "A filantropia era apenas a 'face virada para o público'; sua motivação principal confessada era a vaidade.",
      "D": "O texto não menciona que a ideia original pertencesse a outra pessoa.",
      "E": "Brás Cubas não teve filhos/descendentes (como ironiza no famoso fechamento do romance) nem menciona legado familiar no trecho."
    }
  },
  "2025_p2_q37": {
    "status": "verificada",
    "ideiaChave": "Teatro Musical como linguagem artística híbrida: exige integração simultânea de interpretação teatral, canto, dança e preparo físico.",
    "passos": [
      "(V) Como espetáculo que combina diálogos falados, canções e dança, exige bom trabalho de interpretação teatral além de outros atributos.",
      "(F) Apenas uma boa voz declamada não é suficiente, pois o gênero exige também canto, dança e atuação.",
      "(F) Apenas cantar afinado não basta, visto que o intérprete precisa atuar dramaticamente e executar movimentação/dança.",
      "Sequência correta: V – F – F (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Erra na 3ª afirmativa ao considerar que apenas cantar afinado bastaria.",
      "B": "Inverte as duas primeiras afirmativas.",
      "C": "Erra na 1ª e na 3ª afirmativas.",
      "D": "Erra na 2ª afirmativa ao considerar suficiente apenas a voz declamada."
    }
  },
  "2025_p2_q38_espanhol": {
    "status": "verificada",
    "ideiaChave": "Compreensão de texto argumentativo em espanhol ('Cinco lecciones desde Latinoamérica'): articulação entre participação comunitária, soluções locais e enfrentamento sistêmico das crises.",
    "passos": [
      "(V) As cinco lições combinam socialização de aprendizados (lição 5), liderança e trabalho cooperativo (lições 1 e 3) e foco climático contextualizado e sistêmico (lições 2 e 4).",
      "(F) Nem todas as propostas centram-se explicitamente em um grupo minoritário específico (apenas Recife destaca a capacitação de mulheres; as demais envolvem comunidades e setores civis amplos).",
      "(V) O parágrafo final (ℓ. 113–118) afirma que integrar ação climática com participação e capacitação comunitária permite enfrentar integralmente as crises ecológica, econômica e social.",
      "Sequência correta: V – F – V (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Erra ao negar a 3ª afirmativa, expressa diretamente na conclusão do texto.",
      "B": "Erra na 1ª e na 2ª afirmativas.",
      "C": "Erra na 2ª (generaliza indevidamente o recorte de Recife para todos os laboratórios) e na 3ª.",
      "D": "Inverte todas as três afirmativas."
    }
  },
  "2025_p2_q39_espanhol": {
    "status": "verificada",
    "ideiaChave": "Identificação da tese central no 1º parágrafo do texto em espanhol: a América Latina oferece lições valiosas por sua capacidade de adaptação e inovação de base.",
    "passos": [
      "Na introdução (ℓ. 06–09), o texto sintetiza a tese: 'América Latina ofrece lecciones valiosas debido a su experiencia en adaptarse a condiciones urbanas complejas y su capacidad para innovar con soluciones de base'.",
      "As duas noções centrais que articulam os laboratórios urbanos são, portanto, adaptação e inovação (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "'Desafio' é o problema enfrentado, não a noção que caracteriza o modelo de solução.",
      "C": "Reduz o foco à política institucional, ignorando a inovação comunitária de base.",
      "D": "Nem todos os laboratórios tratam especificamente de minorias.",
      "E": "São termos genéricos do tema, sem expressar os mecanismos centrais defendidos na tese."
    }
  },
  "2025_p2_q40_espanhol": {
    "status": "verificada",
    "ideiaChave": "Relação intertextual entre a ilustração 'En la era del consumo, reparar es un acto de rebeldía' e os princípios dos 3Rs nos Laboratórios Urbanos latino-americanos.",
    "passos": [
      "I (F): O texto descreve o Laboratório de Naucalpan como espaço de diálogo institucional e sensibilização sobre infraestrutura verde e manejo de resíduos sólidos, sem foco direto no ato de restaurar objetos.",
      "II (V): O Laboratório de Recife (cooperativa Artesãs do Pilar) trabalha com materiais reciclados e produção artesanal, articulando diretamente reutilização, reciclagem e combate ao hiperconsumo.",
      "III (V): A banca associou o Laboratório de León à dimensão coletiva de aprendizagem, interação e expressão criativa na divulgação de práticas sustentáveis.",
      "IV (F): No Bairro 20 (Buenos Aires), o foco é reurbanização e soluções baseadas na natureza, não a reciclagem como problema central.",
      "Estão corretas apenas II e III (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Inclui I (Naucalpan) e omite III (León), divergindo do gabarito oficial.",
      "B": "Inclui I e omite II, que tem relação direta com reciclagem e artesanato em Recife.",
      "D": "Inclui a afirmativa falsa IV (Buenos Aires).",
      "E": "Inclui as afirmativas I e IV e omite II."
    },
    "aviso": "Ponto de atenção: a associação da ilustração ao Laboratório de León (afirmativa III) é interpretativa, pois o texto-base destaca León principalmente pela documentação e comunicação com fotos e drones, enquanto Naucalpan (I) menciona explicitamente o manejo de resíduos sólidos."
  },
  "2025_p2_q38_ingles": {
    "status": "verificada",
    "ideiaChave": "Distinção entre dados numéricos que descrevem problemas ambientais e dados que descrevem soluções sustentáveis em texto em inglês.",
    "passos": [
      "I (F): 'degrade in only 240 days' descreve a eficiência de uma solução (bioplástico de semente de abacate), não um problema a ser enfrentado.",
      "II (V): Consumo de 1 milhão de sacolas plásticas por minuto no mundo é um problema ambiental.",
      "III (V): Sacola de polietileno levar até 500 anos para se degradar é um problema ambiental.",
      "IV (V): O setor de construções responder por 39% das emissões de CO₂ ligadas à energia é um problema a ser enfrentado.",
      "Estão corretas apenas II, III e IV (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Omite os dados problemáticos presentes em III e IV.",
      "B": "Inclui I (que é solução, não problema) e omite II e IV.",
      "C": "Inclui I (solução) e omite II e III.",
      "E": "Inclui I, confundindo o tempo rápido de biodegradação da solução com um problema."
    }
  },
  "2025_p2_q39_ingles": {
    "status": "verificada",
    "ideiaChave": "Compreensão específica de três inovações latino-americanas descritas em inglês: Biofase (semente de abacate), Solubag (calcário) e La Casa Uruguaya (automação residencial).",
    "passos": [
      "(V) A Biofase não usa culturas alimentares como milho ou mandioca (ℓ. 10–11: 'does not use crops suitable for human consumption – such as corn or cassava').",
      "(F) A Solubag usa calcário ('limestone') em vez de derivados de petróleo (ℓ. 22: 'uses limestone instead of oil by-products'), e não óleo reciclado.",
      "(V) 'La Casa Uruguaya' notifica os moradores sobre mau uso/desperdício de energia (ℓ. 40: 'notifies inhabitants of energy misuses').",
      "Sequência correta: V – F – V (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Erra ao negar a 3ª afirmativa sobre a notificação de desperdício de energia.",
      "C": "Erra ao negar a 1ª afirmativa sobre não utilizar milho ou mandioca.",
      "D": "Inverte todas as três afirmativas.",
      "E": "Erra na 2ª afirmativa ao trocar calcário ('limestone') por óleo reciclado."
    }
  },
  "2025_p2_q40_ingles": {
    "status": "verificada",
    "ideiaChave": "Coesão referencial anafórica em inglês: pronomes e sintagmas demonstrativos que retomam elementos já mencionados anteriormente no texto.",
    "passos": [
      "'This young Mexican chemical engineer' (ℓ. 02) retoma 'Scott Munguía' (ℓ. 02).",
      "'they' (ℓ. 19) retoma 'Roberto Astete and Cristian Olivares' (ℓ. 18).",
      "'these variables' (ℓ. 29) retoma 'ventilation, temperature and light' (ℓ. 28).",
      "Todos os três retomam referentes anteriores (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "'you' (ℓ. 12) tem valor genérico/impessoal, não retoma segmento anterior.",
      "B": "'many people' (ℓ. 12) introduz referente novo, não é anafórico.",
      "C": "'we' (ℓ. 13) e 'a group of students' (ℓ. 32) não retomam informações anteriores.",
      "D": "'plastic bags' (ℓ. 16) e 'our' (ℓ. 28) não funcionam como retomada de termos anteriores."
    }
  },
  "2025_p3_q01": {
    "status": "verificada",
    "ideiaChave": "Impactos das tecnologias digitais e da Inteligência Artificial no cotidiano e no trabalho: personalização, conectividade global (desterritorialização) e transformação das rotinas.",
    "passos": [
      "I (V): O infográfico 'Chaves repaginado' ilustra como aplicativos e gadgets personalizam e otimizam rotinas variadas.",
      "II (V): O texto 'Um dia em 2112' mostra lentes eletrônicas com tradução instantânea aproximando profissionais de diferentes países.",
      "III (F): Essas tecnologias promovem a desterritorialização (trabalho remoto e teleconferências globais), e não a territorialização dos sistemas produtivos.",
      "IV (V): Ambos os textos evidenciam a crescente presença da tecnologia na rotina pessoal e no trabalho.",
      "Estão corretas apenas I, II e IV (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Omite as afirmativas corretas II e IV.",
      "B": "Inclui a afirmativa falsa III (territorialização em vez de desterritorialização).",
      "C": "Inclui a afirmativa falsa III e omite I e IV.",
      "E": "Inclui a afirmativa falsa III e omite I."
    }
  },
  "2025_p3_q02": {
    "status": "verificada",
    "ideiaChave": "Cálculo de área composta: área do retângulo cinza menos a área dos 11 círculos pretos (nós da rede neural).",
    "passos": [
      "Contagem de nós (círculos) nas 5 camadas: 2 + 3 + 3 + 2 + 1 = 11 nós.",
      "Cada nó tem diâmetro d = 1 cm (raio r = 0,5 cm). Área de 1 nó = π·r² = 3,14 × 0,25 = 0,785 cm².",
      "Área total dos 11 nós = 11 × 0,785 = 8,635 cm².",
      "Largura do retângulo = 5 diâmetros (5 × 1 cm) + 4 espaçamentos horizontais (4 × 1,5 cm) = 5 + 6 = 11 cm.",
      "Altura do retângulo (3 nós de 1 cm + 2 espaços verticais de 1 cm conforme proporção da figura) = 5 cm ⇒ Área do retângulo = 11 × 5 = 55 cm².",
      "Área cinza = 55 − 8,635 = 46,365 cm² (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Corresponde a descontar 12 nós em vez de 11 (55 − 12×0,785 = 45,580).",
      "C": "Erro de cálculo no desconto da área circular.",
      "D": "Corresponde a descontar 10 nós em vez de 11 (55 − 10×0,785 = 47,150).",
      "E": "Desconta apenas a área de 1 nó (55 − 0,785 = 54,215)."
    }
  },
  "2025_p3_q03": {
    "status": "verificada",
    "ideiaChave": "Leis de Kirchhoff e conservação de carga em circuitos elétricos: soma das ddp em malha fechada é zero, conservação de corrente nos nós e corrente constante através de um resistor.",
    "passos": [
      "(V) Pela 2ª Lei de Kirchhoff (Lei das Malhas), a soma algébrica das diferenças de potencial ao longo de qualquer malha fechada é zero.",
      "(F) Pela 1ª Lei de Kirchhoff (Lei dos Nós), a soma de todas as correntes que chegam ao nó iguala a soma de todas as que saem — não se igualam individualmente dois fios quaisquer.",
      "(F) Pela conservação da carga elétrica, a intensidade da corrente que entra em um resistor é igual à que sai; o resistor dissipa energia (reduz potencial), não 'consome' corrente.",
      "Sequência correta: V – F – F (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Inverte a 1ª (nega a Lei das Malhas) e a 3ª afirmativa.",
      "C": "Inverte todas as três afirmativas.",
      "D": "Erra na 1ª e na 2ª afirmativas.",
      "E": "Erra ao validar as afirmativas falsas 2ª e 3ª."
    }
  },
  "2025_p3_q04": {
    "status": "verificada",
    "ideiaChave": "Mecanismos evolutivos: tipos de seleção natural (estabilizadora, direcional e disruptiva) e seleção sexual (escolha de parceiros).",
    "passos": [
      "I (V): Define corretamente seleção estabilizadora (fenótipos médios), direcional (um extremo específico) e disruptiva (ambos os extremos divergentes).",
      "II (V): A seleção natural decorre das pressões seletivas do meio (alimento, predadores, doenças) sobre sobrevivência e reprodução.",
      "III (F): A seleção estabilizadora reduz a variabilidade nos extremos; quem promove diversificação fenotípica é a seleção disruptiva.",
      "IV (V): Na seleção sexual (intersexual), indivíduos de um sexo (em geral fêmeas) preferem parceiros com certas características.",
      "Estão corretas apenas I, II e IV (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Omite as afirmativas corretas II e IV.",
      "B": "Inclui a afirmativa falsa III e omite I e IV.",
      "C": "Inclui a afirmativa falsa III e omite I e II.",
      "E": "Inclui a afirmativa falsa III, confundindo seleção estabilizadora com disruptiva."
    }
  },
  "2025_p3_q05": {
    "status": "verificada",
    "ideiaChave": "Reconhecimento de funções orgânicas (amina, álcool, fenol, ácido carboxílico) e contagem de ligações pi (π) e sigma (σ) em fórmulas estruturais.",
    "passos": [
      "Analisando a adrenalina na figura: há um anel benzênico com 3 ligações duplas (3 ligações π) e dois grupos –OH ligados diretamente ao anel (função fenol).",
      "Na cadeia lateral da adrenalina há um grupo –OH ligado a carbono saturado (função álcool) e um grupo –NH–CH₃ (função amina secundária).",
      "Portanto, a alternativa correta é D."
    ],
    "alternativasErradas": {
      "A": "A adrenalina não possui a função ácido carboxílico (–COOH).",
      "B": "O GABA (C₄H₉NO₂, 16 átomos em cadeia aberta) possui 15 ligações sigma, não 12.",
      "C": "O glutamato (C₅H₉NO₄, 19 átomos em cadeia aberta) possui 18 ligações sigma, não 12.",
      "E": "Nenhuma das três estruturas apresenta carbono com hibridização sp (tripla ligação ou duas duplas no mesmo carbono)."
    }
  },
  "2025_p3_q06": {
    "status": "verificada",
    "ideiaChave": "Isomeria geométrica E/Z em ácidos graxos insaturados: comparação da posição relativa dos grupos de maior prioridade nas ligações duplas C3=C4 e C5=C6.",
    "passos": [
      "I (V): As estruturas A e B diferem apenas na geometria das ligações duplas (diastereoisômeros geométricos), apresentando propriedades físicas, químicas e biológicas distintas.",
      "II (F): O composto possui duas ligações duplas C=C (dieno), sendo portanto insaturado, e não saturado.",
      "III (V): Na Estrutura A, a dupla C3=C4 tem a cadeia principal em lados opostos (3E) e a dupla C5=C6 tem os ligantes principais do mesmo lado (5Z) ⇒ ácido (3E,5Z)-3,5-tetradecadienoico.",
      "IV (F): Na Estrutura B, ambas as duplas C3=C4 e C5=C6 estão em configuração cis (3Z,5Z), e não (3Z,5E).",
      "Estão corretas apenas I e III (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Omite a afirmativa correta III sobre a nomenclatura da estrutura A.",
      "C": "Reúne justamente as duas afirmativas falsas (II e IV).",
      "D": "Inclui a afirmativa falsa IV e omite a I.",
      "E": "Inclui a afirmativa falsa II, que chama um dieno de 'saturado'."
    }
  },
  "2025_p3_q07": {
    "status": "verificada",
    "ideiaChave": "Força magnética sobre carga em movimento (F = q·v × B): aplicar a regra da mão direita para v × B e inverter o sentido porque o elétron tem carga negativa (q < 0).",
    "passos": [
      "Entre os polos do ímã, o campo magnético B aponta do polo Norte (embaixo) para o polo Sul (em cima), ou seja, no sentido +y.",
      "O elétron entra com velocidade v no sentido +x.",
      "Pela regra da mão direita no referencial destro da figura, v × B aponta no sentido +z (saindo da página).",
      "Como a carga do elétron é negativa (q < 0), o sentido da força magnética inverte-se: paralela ao eixo z e contrária ao sentido desse eixo (−z) (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "A força magnética é sempre perpendicular à velocidade v (não pode ser paralela ao eixo x).",
      "B": "Esquece de inverter o sentido de v × B para a carga negativa do elétron.",
      "D": "A força magnética é sempre perpendicular ao campo B (não pode ser paralela ao eixo y).",
      "E": "A força magnética não atua na direção do campo B (eixo y)."
    }
  },
  "2025_p3_q08": {
    "status": "anulada",
    "aviso": "Esta questão foi oficialmente anulada pela UFSM. Por isso, não há alternativa correta definida."
  },
  "2025_p3_q09": {
    "status": "verificada",
    "ideiaChave": "Conceito de genoma: conjunto completo de informações hereditárias (DNA) de um organismo, distinto de fenótipo (expressão do genótipo em um ambiente).",
    "passos": [
      "(V) O genoma é o conjunto completo de informações genéticas/hereditárias de um indivíduo.",
      "(F) O que resulta da interação do genótipo com o ambiente específico é o fenótipo, não o genoma.",
      "(V) Nos seres humanos (e nos organismos celulares), o genoma é constituído por DNA (ácido desoxirribonucleico).",
      "Sequência correta: V – F – V (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Erra na 2ª afirmativa ao confundir genoma com fenótipo.",
      "B": "Erra na 2ª (fenótipo) e na 3ª (nega que o genoma humano seja formado por DNA).",
      "D": "Erra ao negar a definição básica de genoma na 1ª afirmativa.",
      "E": "Inverte todas as três afirmativas."
    }
  },
  "2025_p3_q10": {
    "status": "verificada",
    "ideiaChave": "Herança recessiva ligada ao cromossomo X (hemofilia): mulher hemofílica (XʰXʰ) transmite obrigatoriamente Xʰ a todos os filhos homens, que serão XʰY (hemofílicos).",
    "passos": [
      "Uma mulher hemofílica possui genótipo recessivo homozigoto XʰXʰ.",
      "Ao ter um filho do sexo masculino (XY), o pai fornece o cromossomo Y e a mãe fornece necessariamente um cromossomo Xʰ.",
      "Logo, 100% dos filhos homens de uma mulher hemofílica serão XʰY (hemofílicos), independentemente do genótipo do pai (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Homens desenvolvem hemofilia A com frequência ainda maior que mulheres, pois basta um alelo Xʰ (XʰY).",
      "B": "Mulheres XᴴXʰ são portadoras assintomáticas (normais), pois o alelo para hemofilia é recessivo.",
      "C": "Se o pai for normal (XᴴY), nenhuma filha mulher será hemofílica (todas herdam Xᴴ do pai).",
      "D": "Homem XʰY é hemofílico (hemizigoto), não existe homem 'normal portador' nessa herança."
    }
  },
  "2025_p3_q11": {
    "status": "verificada",
    "ideiaChave": "Estrutura da celulose e reação de acetilação (esterificação): ligações de hidrogênio entre hidroxilas e substituição do H dos grupos –OH por grupos acetila (–COCH₃).",
    "passos": [
      "I (V): Os grupos hidroxila (–OH) da celulose estabelecem intensas ligações de hidrogênio, determinantes para sua rigidez e insolubilidade.",
      "II (F): Cada unidade de glicose no anel do triacetato de celulose apresenta 5 carbonos assimétricos (C1 a C5), e não 4.",
      "III (F): A esterificação/acetilação é uma reação de substituição (substituição do H da hidroxila pelo grupo acetila), e não de adição.",
      "IV (V): Como mostra a figura, os hidrogênios dos três grupos –OH de cada unidade de glicose são substituídos por grupos acetila (–COCH₃).",
      "Estão corretas apenas I e IV (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Inclui a afirmativa falsa II (são 5 carbonos quirais por unidade, não 4).",
      "C": "Reúne justamente as duas afirmativas falsas (II e III).",
      "D": "Inclui a afirmativa falsa III, que classifica a esterificação como adição.",
      "E": "Inclui as afirmativas falsas II e III e omite a I."
    }
  },
  "2025_p3_q12": {
    "status": "verificada",
    "ideiaChave": "Análise de peptídeo (fragmento da beta-endorfina): funções orgânicas, contagem de carbonos quirais (2ⁿ estereoisômeros ópticos) e distinção entre enantiômeros e diastereoisômeros.",
    "passos": [
      "I (V): Identificam-se ligações peptídicas e grupo terminal –CONH₂ (amida), grupos –NH₂ nas cadeias laterais (amina), anel benzênico com –OH (fenol) e grupos –COOH à direita (ácido carboxílico).",
      "II (V): Contando os carbonos quirais (marcados com cunhas cheias/tracejadas nos 7 resíduos, exceto a glicina –CH₂–), há 6 carbonos assimétricos ⇒ 2⁶ = 64 estereoisômeros ópticos.",
      "III (F): A definição dada ('dois compostos com funções diferentes em equilíbrio dinâmico') corresponde à tautomeria, não à isomeria geométrica.",
      "IV (V): Estereoisômeros ópticos dividem-se em enantiômeros (imagens especulares não superponíveis) e diastereoisômeros (não são imagens especulares entre si).",
      "Estão corretas apenas I, II e IV (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Omite as afirmativas corretas II e IV.",
      "B": "Omite a afirmativa correta II sobre os 6 carbonos assimétricos (2⁶ = 64).",
      "C": "Inclui a afirmativa falsa III (confunde isomeria geométrica com tautomeria).",
      "E": "Inclui a afirmativa falsa III e omite a I."
    }
  },
  "2025_p3_q13": {
    "status": "verificada",
    "ideiaChave": "Eletrostática — campo elétrico de carga puntiforme: apenas partículas eletricamente carregadas geram campo elétrico (E = k|Q|/d²), e uma carga imersa em campo elétrico sofre força F = q·E.",
    "passos": [
      "(F) Partículas elementares sem carga elétrica (como neutrinos ou fótons) não têm campo elétrico estático associado.",
      "(F) A intensidade do campo elétrico de uma carga puntiforme diminui com o inverso do QUADRADO da distância (1/d²), e não com o inverso simples (1/d).",
      "(V) Toda partícula com carga elétrica não nula (q ≠ 0) colocada em um campo elétrico E fica sujeita à força elétrica F = q·E.",
      "Sequência correta: F – F – V (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Inverte a 1ª e a 3ª afirmativas.",
      "C": "Erra na 2ª afirmativa, esquecendo que o campo elétrico varia com 1/d².",
      "D": "Inverte todas as três afirmativas.",
      "E": "Erra ao validar as afirmativas falsas 1ª e 2ª."
    }
  },
  "2025_p3_q14": {
    "status": "verificada",
    "ideiaChave": "Estrutura dos cromossomos eucarióticos: cromossomos homólogos em pares, centrômero (união das cromátides-irmãs) vs. telômero (extremidades) e número cromossômico típico de cada espécie.",
    "passos": [
      "(V) Em organismos diploides, cromossomos homólogos formam pares com mesmo tamanho, forma e posição de genes.",
      "(F) A região que mantém as cromátides-irmãs unidas é o centrômero; os telômeros são as extremidades protetoras dos cromossomos.",
      "(V) O número cromossômico (cariótipo) varia conforme a espécie (ex.: 46 nos humanos, 8 em Drosophila).",
      "Sequência correta: V – F – V (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Erra na 2ª (confunde centrômero com telômero) e na 3ª afirmativa.",
      "C": "Erra ao negar a definição correta de cromossomos homólogos na 1ª afirmativa.",
      "D": "Inverte todas as três afirmativas.",
      "E": "Erra na 2ª afirmativa ao atribuir ao telômero a função do centrômero."
    }
  },
  "2025_p3_q15": {
    "status": "verificada",
    "ideiaChave": "Aplicações e limites da Inteligência Artificial na Educação Física: ferramenta auxiliar na personalização de treinos e análise de movimento, mas que não garante segurança sozinha nem substitui o profissional.",
    "passos": [
      "I (V): A IA permite gerar e personalizar planilhas de treino usando dados como idade, peso, altura e histórico.",
      "II (V): Sistemas de IA com visão computacional e sensores avaliam padrões de movimento corporal.",
      "III (F): A IA isoladamente não consegue garantir segurança e eficácia plenas dos exercícios.",
      "IV (F): O uso de IA não prescinde (não dispensa) da orientação e supervisão de um profissional de Educação Física qualificado.",
      "Estão corretas apenas I e II (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Omite a afirmativa correta II sobre avaliação do movimento corporal.",
      "C": "Inclui a afirmativa falsa III e omite a I.",
      "D": "Reúne justamente as duas afirmativas falsas (III e IV).",
      "E": "Inclui a afirmativa falsa IV, que dispensa o profissional qualificado."
    }
  },
  "2025_p3_q16": {
    "status": "verificada",
    "ideiaChave": "Interpretação de dados percentuais e valor modal do futuro do pretérito ('usaria' = hipótese/possibilidade, não fato consumado).",
    "passos": [
      "(F) 59% refere-se à parcela de entrevistados na Índia que concordou com a frase, e não a '59% do uso da IA' direcionado a cartas.",
      "(F) O futuro do pretérito ('usaria') expressa hipótese/possibilidade, não um fato real já consumado.",
      "(V) Índia (59%) e China (58%) superam metade dos entrevistados, sugerindo provável terceirização da expressividade afetiva por meio da IA nos países asiáticos pesquisados.",
      "Sequência correta: F – F – V (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Erra na 2ª afirmativa ao atribuir valor de realidade factual ao futuro do pretérito.",
      "B": "Inverte todas as três afirmativas.",
      "C": "Erra na 1ª afirmativa, confundindo percentual de respondentes com percentual de tempo/uso da IA.",
      "E": "Erra na 1ª e na 3ª afirmativas."
    }
  },
  "2025_p3_q17": {
    "status": "verificada",
    "ideiaChave": "Paráfrase e concordância verbal na norma-padrão: voz passiva sintética ('se analisarem os dados', 'se preverem locais e horários') e sujeito posposto no plural ('ocorrerem colisões e outros desastres').",
    "passos": [
      "Na frase original, há dois núcleos no plural atuando como sujeito paciente/agente nas orações reduzidas: 'os dados disponíveis', 'locais e horários' e 'colisões e outros desastres automobilísticos'.",
      "A alternativa B mantém exatamente o sentido e respeita todas as concordâncias na norma-padrão: 'de se analisarem os dados', 'de se preverem locais e horários' e 'de ocorrerem colisões e outros desastres automobilísticos'.",
      "Portanto, a alternativa correta é B."
    ],
    "alternativasErradas": {
      "A": "Erra a concordância na voz passiva sintética ('Analisar-se os dados', 'prever-se locais') e em 'que ocorra colisões', além de repetir 'sobre uma região'.",
      "C": "Erra a concordância com sujeito composto anteposto ('a análise ... e a previsão ... é possível' em vez de 'são possíveis').",
      "D": "Erra a concordância na voz passiva sintética: 'se analise os dados' em vez de 'se analisem os dados'.",
      "E": "Deixa o verbo 'ocorrer' no singular diante do sujeito composto 'colisões e outros desastres' e omite a ideia futura/prospectiva de 'possibilidade'."
    }
  },
  "2025_p3_q18": {
    "status": "verificada",
    "ideiaChave": "Geometria espacial (volume de paralelepípedo): ao dobrar abas de altura h nos quatro lados de uma folha retangular, subtraem-se 2h do comprimento e 2h da largura.",
    "passos": [
      "Folha original: 70 cm × 50 cm; altura desejada da caixa: h = 8 cm.",
      "Comprimento da base: 70 − 2 × 8 = 54 cm.",
      "Largura da base: 50 − 2 × 8 = 34 cm.",
      "Volume da caixa: V = 54 × 34 × 8 = 1 836 × 8 = 14 688 cm³ (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Calcula 70 × 50 × 8 = 28 000 cm³, sem descontar as dobras laterais.",
      "B": "Subdivide incorretamente as dimensões (ex.: 60 × 45 × 8).",
      "C": "Desconta apenas uma vez a altura de cada lado: (70 − 8) × (50 − 8) × 8? (62 × 42 × 8 = 20 832; 19 040 resulta de descontar 2h em apenas uma dimensão ou erro de cálculo).",
      "E": "Erro de cálculo nas dimensões da base."
    }
  },
  "2025_p3_q19": {
    "status": "verificada",
    "ideiaChave": "Sistemas de Informações Geográficas (SIG): integração de bancos de dados espaciais, geolocalização, sensoriamento remoto por satélite e agricultura de precisão.",
    "passos": [
      "I (V): SIG armazena, processa e recupera dados georreferenciados em bancos de dados espaciais.",
      "II (V): Fundamenta aplicativos de localização e navegação precisos no cotidiano.",
      "III (V): Integra imagens de satélite para monitorar queimadas e focos de incêndio.",
      "IV (V): Viabiliza a agricultura de precisão, auxiliando no monitoramento de lavouras e manejo agrícola.",
      "Todas as afirmativas estão corretas (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Omite as afirmativas corretas II, III e IV.",
      "B": "Omite as afirmativas corretas II e III.",
      "C": "Omite as afirmativas corretas I e IV.",
      "D": "Omite as afirmativas corretas I e II."
    }
  },
  "2025_p3_q20": {
    "status": "verificada",
    "ideiaChave": "Leitura de gráfico histórico ('invernos da IA') articulada à História do Brasil contemporâneo (Ditadura Civil-Militar e redemocratização).",
    "passos": [
      "(F) A inflação brasileira não foi contida no governo Collor (só foi estabilizada com o Plano Real em 1994, no governo Itamar Franco), e a crise brasileira não explica o recuo global da IA.",
      "(F) No gráfico, entre 1972 e 1979 a curva da IA está em queda acentuada (recesso), e não em expansão.",
      "(V) A década de 1970 (queda de 1972–1979 no gráfico) coincide no Brasil com a Ditadura Civil-Militar, abrangendo os governos Médici (Milagre Econômico) e Geisel (início da distensão política).",
      "Sequência correta: F – F – V (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Inverte todas as três afirmativas.",
      "B": "Erra na 1ª (governo Collor contendo inflação) e na 3ª afirmativa.",
      "C": "Erra na 2ª (lê queda como expansão) e na 3ª afirmativa.",
      "D": "Erra na 1ª afirmativa ao atribuir a contenção da inflação ao governo Collor e ligá-la à curva global da IA."
    }
  },
  "2025_p3_q21": {
    "status": "verificada",
    "ideiaChave": "Estatística descritiva aplicada a gráfico de colunas: cálculo de média aritmética, mediana (para n par) e amplitude (máximo − mínimo).",
    "passos": [
      "Valores dos últimos três anos (2020, 2021 e 2022): 146, 276 e 190 bilhões de dólares.",
      "Média aritmética: (146 + 276 + 190) / 3 = 612 / 3 = 204 bilhões de dólares (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Como há 10 anos (n par), a mediana é a média do 5º e 6º valores ordenados: (54 + 80)/2 = 67 bilhões, e não 54.",
      "C": "A amplitude é máximo − mínimo = 276 − 15 = 261 bilhões (175 seria 190 − 15, usando o último ano em vez do máximo).",
      "D": "O dobro de 146 (2020) seria 292 bilhões, enquanto 2021 registrou 276 bilhões.",
      "E": "A soma de 2014 (19) e 2015 (25) é 44 bilhões, diferente de 2016 (34 bilhões)."
    }
  },
  "2025_p3_q22": {
    "status": "verificada",
    "ideiaChave": "Juros simples (J = C·i·t) seguido de desconto percentual (imposto de 5% sobre o montante total).",
    "passos": [
      "Taxa mensal em juros simples: 12% ao ano ÷ 12 = 1% ao mês (0,01).",
      "Juros em 7 meses: J = 8 500 × 0,01 × 7 = R$ 595,00.",
      "Montante bruto: M = 8 500 + 595 = R$ 9 095,00.",
      "Imposto de 5% sobre o montante total: 0,05 × 9 095 = R$ 454,75.",
      "Montante líquido final: 9 095,00 − 454,75 = R$ 8 640,25 (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Corresponde apenas ao valor do imposto pago (5% de R$ 9 095,00).",
      "B": "Corresponde apenas aos juros brutos obtidos (R$ 595,00).",
      "D": "Resulta de erro ao somar/descontar incorretamente o imposto ou calcular 5% sobre outro valor.",
      "E": "Corresponde ao montante bruto antes da dedução do imposto de 5%."
    }
  },
  "2025_p3_q23": {
    "status": "verificada",
    "ideiaChave": "Reestruturação produtiva no capitalismo tecnológico (acumulação flexível / toyotismo): trabalho flexível, just in time e automação/IA, em oposição ao modelo fordista rígido.",
    "passos": [
      "(V) As big techs operam sob lógica flexível e just in time, alterando relações de trabalho (inclusive demissões em massa mesmo com lucros recordes).",
      "(V) A automação apoiada em computadores, robótica e Inteligência Artificial acelerou seus processos produtivos.",
      "(F) Produção padronizada, tarefas repetitivas especializadas e emprego permanente descrevem o fordismo clássico, não o modelo flexível das big techs.",
      "Sequência correta: V – V – F (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Erra na 2ª (nega a automação/IA) e na 3ª (atribui características fordistas às big techs).",
      "C": "Erra na 3ª afirmativa ao misturar fordismo com acumulação flexível.",
      "D": "Inverte todas as três afirmativas.",
      "E": "Erra na 1ª afirmativa ao negar a flexibilização do trabalho nas big techs."
    }
  },
  "2025_p3_q24": {
    "status": "verificada",
    "ideiaChave": "Segunda Guerra Mundial e a Batalha do Atlântico: a decodificação da máquina Enigma por Alan Turing protegeu comboios aliados no Atlântico Norte e impulsionou as vitórias aliadas na 2ª fase.",
    "passos": [
      "O texto destaca que a decifração dos códigos nazistas permitiu avisar comboios navais aliados no Atlântico Norte sobre submarinos alemães e interceptá-los.",
      "Isso garantiu o fluxo de suprimentos e armamentos pelas rotas marítimas setentrionais e contribuiu para derrotas do Eixo na segunda fase da guerra (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Países Baixos e Bélgica foram ocupados pela Alemanha na 1ª fase da guerra (1940), não derrotados pelos aliados na 2ª fase.",
      "B": "A Batalha da Inglaterra (1940) foi vencida pela Inglaterra (RAF), não pela Alemanha.",
      "D": "Pearl Harbor (1941) foi um ataque surpresa japonês com pesadas perdas aos EUA, não um 'sucesso estadunidense'.",
      "E": "Alan Turing não foi condenado no Tribunal de Nuremberg (que julgou criminosos de guerra nazistas)."
    }
  },
  "2025_p3_q25": {
    "status": "verificada",
    "ideiaChave": "Compreensão global de texto sobre a história e o impacto cultural da Inteligência Artificial: questionamento das crenças especistas e da base antropocêntrica ocidental.",
    "passos": [
      "O último parágrafo mostra que a cultura ocidental sustenta crenças humanistas e especistas segundo as quais inteligência e pensamento nos tornariam superiores às demais criaturas.",
      "O impacto da IA coloca em xeque essa base antropocêntrica, levando humanos a debater a supremacia da espécie humana sobre as demais (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "O texto fala em 'domínio da natureza' (1º parágrafo), não 'domínio da humanidade'.",
      "C": "Os mitos de Prometeu e Golem tratam da criação de autômatos/artifícios externos, não de o ser humano encontrar meios apenas 'em si próprio'.",
      "D": "O texto usa tom hipotético ('colocariam em xeque'), sem afirmar a 'insegurança humana sobre sua cultura' como consequência consumada.",
      "E": "A citação de Harari é condicional ('se as expectativas... se confirmarem', 'podem reverter'), não uma afirmação categórica ('levarão à crença')."
    }
  },
  "2025_p3_q26": {
    "status": "verificada",
    "ideiaChave": "Função sintática do complemento nominal: termo preposicionado que completa o sentido de substantivos abstratos (com valor paciente), adjetivos ou advérbios.",
    "passos": [
      "Na alternativa C:",
      "• 'de construir autômatos' (ℓ. 01) completa o substantivo abstrato 'desejo' → complemento nominal.",
      "• 'da natureza' (ℓ. 06-07) completa o substantivo abstrato 'domínio' (a natureza é dominada, valor paciente) → complemento nominal.",
      "• 'às demais criaturas' (ℓ. 35) completa o adjetivo 'superiores' → complemento nominal.",
      "Todos os três exercem a função de complemento nominal (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "'de agir...' é complemento nominal de 'capazes', mas 'do século XXI' é adjunto adnominal de 'tecnologias'.",
      "B": "'de Prometeu' e 'de técnicas' são adjuntos adnominais, enquanto 'de problemas' é complemento nominal de 'resolução'.",
      "D": "'do potencial humano' e 'de resolver problemas' são complementos nominais, mas 'da nossa cultura' é adjunto adnominal de 'base'.",
      "E": "'de máquinas inteligentes' é complemento nominal de 'construção', mas 'do conhecimento' e 'das ciências' são adjuntos adnominais."
    }
  },
  "2025_p3_q27": {
    "status": "verificada",
    "ideiaChave": "Relações lógico-semânticas entre orações: valor causal contextual de 'posto que' (= porque), valor adversativo/contraexpectativa de 'mas' e valor consequencial/explicativo do gerúndio.",
    "passos": [
      "(V) Em 'inevitavelmente finito, posto que mortal' (ℓ. 08), a mortalidade é apresentada como a causa da finitude humana.",
      "(V) Em 'bastante explorado pelo cinema e pela literatura, mas ainda pouco conhecido' (ℓ. 21), a conjunção 'mas' introduz uma quebra de expectativa (contraexpectativa).",
      "(F) Em 'reverter a revolução humanista, destituindo humanos de sua autoridade' (ℓ. 44-45), o gerúndio indica consequência/modo da reversão, e não uma condição.",
      "Sequência correta: V – V – F (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Inverte todas as três afirmativas.",
      "B": "Erra na 1ª e na 3ª afirmativas.",
      "C": "Erra na 3ª afirmativa ao classificar o gerúndio consecutivo/modal como condicional.",
      "E": "Erra na 2ª afirmativa ao negar o valor de contraexpectativa da conjunção 'mas'."
    }
  },
  "2025_p3_q28": {
    "status": "verificada",
    "ideiaChave": "Zoomorfismo em 'Vidas Secas' (Graciliano Ramos): rebaixamento das personagens humanas à condição animal em decorrência da miséria e da seca.",
    "passos": [
      "Na alternativa E, Fabiano é explicitamente comparado a um animal: 'Aparecera como um bicho, entocara-se como um bicho'.",
      "Essa animalização do ser humano exemplifica diretamente o zoomorfismo (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Trata da cadela Baleia e do remorso de Sinhá Vitória, sem zoomorfizar a personagem humana.",
      "B": "Relata uma ida cotidiana de Fabiano à feira para comprar mantimentos.",
      "C": "Mostra a habilidade de cálculo de Sinhá Vitória (racionalidade humana) diante da exploração do patrão.",
      "D": "Descreve o comportamento instintivo da própria cachorra Baleia esperando ossos."
    }
  },
  "2025_p3_q29": {
    "status": "verificada",
    "ideiaChave": "Sociologia clássica aplicada à Inteligência Artificial: alienação/exploração (Marx), concentração de capital (Engels), anomia em mudanças rápidas (Durkheim) e estratificação multidimensional (Weber — não centrada na luta de classes).",
    "passos": [
      "I (V): Associa corretamente alienação, exploração e desemprego tecnológico à teoria de Karl Marx.",
      "II (V): Associa corretamente a concentração de capital, riqueza e poder às críticas de Friedrich Engels.",
      "III (F): Atribui erroneamente a Max Weber a ideia de que 'a desigualdade se materializa na luta de classes' (conceito central do marxismo; Weber analisa classe, status e poder de forma multidimensional).",
      "IV (V): Associa corretamente o estado de desordem normativa diante de rápidas mudanças sociais ao conceito de anomia de Émile Durkheim.",
      "Estão corretas apenas I, II e IV (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Omite as afirmativas corretas I e IV.",
      "B": "Omite a afirmativa correta II.",
      "C": "Inclui a afirmativa falsa III e omite I e IV.",
      "D": "Inclui a afirmativa falsa III (luta de classes atribuída a Weber) e omite I e II."
    }
  },
  "2025_p3_q30": {
    "status": "verificada",
    "ideiaChave": "Uberização e trabalho mediado por aplicativos: a retórica da autonomia encobre a perda de direitos trabalhistas e jornadas exaustivas, caracterizando precarização da força de trabalho.",
    "passos": [
      "O enunciado destaca o rompimento de direitos básicos e jornadas exaustivas sob a aparência de autonomia nos aplicativos de transporte/entrega.",
      "Esse fenômeno tem como consequência direta a precarização da força de trabalho (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "O fenômeno amplia a informalidade, não satura os setores formais.",
      "B": "O texto afirma exatamente o oposto: 'rompimento dos direitos básicos do trabalhador'.",
      "D": "Não descreve terceirização fabril clássica, mas plataformização/uberização sem vínculo empregatício.",
      "E": "'Multipolarização da economia' refere-se à geopolítica internacional, sem relação com o texto."
    }
  },
  "2025_p3_q31": {
    "status": "verificada",
    "ideiaChave": "Globalização, neoliberalismo e revolução técnico-científica: desemprego estrutural, desterritorialização produtiva e aumento das desigualdades potencializados pela IA.",
    "passos": [
      "(V) A automação do final do século XX elevou o desemprego estrutural (substituição de postos por máquinas), preocupação intensificada pela IA.",
      "(V) As inovações permitiram fragmentar e desterritorializar cadeias produtivas em escala global, aprofundando assimetrias entre países.",
      "(V) Combinadas a políticas neoliberais (desregulamentação e flexibilização), ampliaram desigualdades socioeconômicas.",
      "Sequência correta: V – V – V (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Erra ao negar a desterritorialização produtiva na 2ª afirmativa.",
      "B": "Erra na 2ª e na 3ª afirmativas.",
      "C": "Erra ao negar o aumento do desemprego estrutural na 1ª afirmativa.",
      "D": "Erra na 1ª e na 3ª afirmativas."
    }
  },
  "2025_p3_q32": {
    "status": "verificada",
    "ideiaChave": "Princípios éticos aplicados à IA: justiça como equidade (combate à discriminação), não maleficência (evitar/mitigar danos) e distinção em relação à beneficência (fazer o bem, diferente de transparência/autonomia).",
    "passos": [
      "(V) O princípio de justiça como equidade exige desenhar e auditar algoritmos para prevenir discriminações contra grupos vulneráveis.",
      "(F) Promover transparência para que os afetados compreendam e questionem decisões relaciona-se aos princípios da transparência e da autonomia, e não ao da beneficência (que visa maximizar o bem-estar).",
      "(V) Assumir responsabilidade e monitorar/mitigar continuamente vieses para evitar danos alinha-se ao princípio da não maleficência.",
      "Sequência correta: V – F – V (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Inverte todas as três afirmativas.",
      "B": "Erra ao negar o alinhamento com a não maleficência na 3ª afirmativa.",
      "C": "Erra ao negar o princípio de justiça como equidade na 1ª afirmativa.",
      "E": "Erra na 1ª e na 2ª afirmativas."
    }
  },
  "2025_p3_q33": {
    "status": "verificada",
    "ideiaChave": "Probabilidade da união de eventos (A ou B) a partir de regiões disjuntas do diagrama de Venn: n(A ∪ B) = n(apenas A) + n(apenas B) + n(A ∩ B).",
    "passos": [
      "Total de entrevistados: 800 pessoas.",
      "Pessoas que consideraram A ou B verdadeira: 200 (apenas A) + 250 (apenas B) + 50 (ambas) = 500 pessoas.",
      "Probabilidade: P = 500 / 800 = 5 / 8 = 0,625 = 62,50% (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Corresponde apenas a 200/800 = 25% (somente A).",
      "B": "Corresponde apenas a 250/800 = 31,25% (somente B).",
      "C": "Corresponde ao complementar 300/800 = 37,50% (pessoas que não acreditaram em nenhuma).",
      "E": "Resulta de somar a interseção duas vezes: (250 + 300)/800 = 68,75%."
    }
  },
  "2025_p3_q34": {
    "status": "verificada",
    "ideiaChave": "Contexto da Guerra Fria no final da década de 1980: crise do bloco soviético e reformas de Gorbatchev (Perestroika — abertura econômica — e Glasnost — transparência política).",
    "passos": [
      "O Tetris foi criado na URSS em 1984 e ganhou distribuição mundial no final dos anos 1980.",
      "Esse contexto é plenamente coerente com a segunda metade da década de 1980, quando Mikhail Gorbatchev implementou a abertura econômica (Perestroika) e a transparência política (Glasnost) em meio à crise do socialismo soviético (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "A segunda metade dos anos 1980 marcou o enfraquecimento (não consolidação) da Cortina de Ferro, possibilitando trocas comerciais.",
      "B": "O auge da Guerra Fria ocorreu décadas antes (anos 1950–1960), e a comercialização do jogo de fato ocorreu no final dos anos 1980.",
      "D": "A política de Coexistência Pacífica é característica do período de Nikita Khrushchev (anos 1950–1960), não do fim dos anos 1980.",
      "E": "É incorreto afirmar que o mundo socialista proibia qualquer forma de entretenimento ou jogos de computador."
    }
  },
  "2025_p3_q35": {
    "status": "verificada",
    "ideiaChave": "Arte e Inteligência Artificial: limitações criativas dos algoritmos (recombinação de dados prévios), ambivalência sobre democratização vs. desvalorização do trabalho humano e questões éticas de privacidade.",
    "passos": [
      "(F) A IA possui limitações em sua criatividade justamente porque depende de reutilizar e recombinar padrões de dados já existentes produzidos por humanos, sem intencionalidade autoral.",
      "(V) A IA pode gerar novas formas artísticas e democratizar ferramentas, mas também pode desvalorizar a mão de obra humana ao substituir processos tradicionais.",
      "(V) O uso massivo de dados por sistemas de IA traz novas preocupações éticas, como o respeito à privacidade e o direito de saber como os dados pessoais são utilizados.",
      "Sequência correta: F – V – V (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Erra ao negar os efeitos ambivalentes da IA na criação e no trabalho artístico (2ª afirmativa).",
      "C": "Erra na 1ª (atribui criatividade ilimitada à IA) e na 3ª afirmativa.",
      "D": "Erra na 1ª e na 2ª afirmativas.",
      "E": "Erra ao negar as preocupações éticas com privacidade de dados na 3ª afirmativa."
    }
  },
  "2025_p3_q36": {
    "status": "verificada",
    "ideiaChave": "História da Arte e tecnologia: Romantismo (apelo emocional), daguerreótipo (precursor da fotografia), Salvador Dalí (Surrealismo) e Picasso/Braque (Cubismo).",
    "passos": [
      "1ª lacuna: apelo emocional nas telas do século XIX → romantismo.",
      "2ª lacuna: daguerreótipo (1839) é o precursor da criação → fotográfica.",
      "3ª lacuna: Salvador Dalí é um dos principais representantes do → surrealismo.",
      "4ª lacuna: Pablo Picasso e Georges Braque fundaram o → cubismo.",
      "Sequência correta: romantismo – fotográfica – surrealismo – cubismo (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Troca romantismo por realismo e surrealismo por simbolismo.",
      "B": "Troca fotográfica por cinematográfica e cubismo por dadaísmo.",
      "C": "Erra todas as quatro lacunas.",
      "D": "Troca surrealismo por simbolismo e cubismo por dadaísmo."
    }
  },
  "2025_p3_q37": {
    "status": "verificada",
    "ideiaChave": "Tropicália ('Batmacumba', Gilberto Gil e Caetano Veloso): antropofagia cultural (cultura pop + afro-brasileira) e diálogo verbo-visual herdado da Poesia Concreta.",
    "passos": [
      "I (V): A fusão vocabular articula referências culturais distintas: a cultura de massa norte-americana ('Batman') e a religiosidade afro-brasileira ('macumba').",
      "II (V): A disposição geométrica dos versos forma um 'K' / losango parcial (evocando a bandeira brasileira e a asa do morcego), herança direta do Concretismo dos anos 1950.",
      "III (F): A Tropicália aproximou-se das vanguardas e da cultura popular/de massa, rejeitando o elitismo artístico.",
      "IV (F): O poema rompe frontalmente com os moldes tradicionais da poesia lírica clássica.",
      "Estão corretas apenas I e II (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Omite a afirmativa correta II sobre a herança verbo-visual concretista.",
      "C": "Inclui a afirmativa falsa III (distanciamento das vanguardas/elitismo) e omite I.",
      "D": "Reúne justamente as duas afirmativas falsas (III e IV).",
      "E": "Considera verdadeiras as afirmativas falsas III e IV."
    }
  },
  "2025_p3_q38_espanhol": {
    "status": "verificada",
    "ideiaChave": "Compreensão de texto científico em espanhol: combinação de modelos de previsão com modelos de linguagem (dados numéricos e textuais) e atualização em tempo real.",
    "passos": [
      "I (V): O sistema combina modelos tradicionais de forecasting com modelos de linguagem, processando informações numéricas e textuais (ℓ. 40–43).",
      "II (V): Integra novas informações e atualiza previsões em tempo real (ℓ. 93–94: 'integrar nueva información y actualizar sus predicciones en tiempo real').",
      "III (F): A qualidade das fontes é essencial ('entrenamos al modelo con buenos ejemplos', 'obtener las fuentes más precisas').",
      "IV (F): As metodologias analíticas/estatísticas citadas no final referem-se aos humanos 'superpronosticadores', com quem ainda se propõe testar a IA.",
      "Estão corretas apenas I e II (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Inclui a afirmativa falsa III (qualidade do material importa) e omite a II.",
      "C": "Inclui a afirmativa falsa III e omite a I.",
      "D": "Inclui a afirmativa falsa IV e omite a I.",
      "E": "Inclui as afirmativas falsas III e IV e omite a II."
    }
  },
  "2025_p3_q39_espanhol": {
    "status": "verificada",
    "ideiaChave": "Vocabulário em espanhol: acepção dicionarizada do substantivo 'sesgo' (corte oblíquo, inclinação, desvio de direção → 'oblicuidad').",
    "passos": [
      "Em espanhol, o substantivo 'sesgo' designa originalmente obliquidade, inclinação ou desvio em relação a uma linha reta/imparcial.",
      "A banca adotou o sinônimo lexical 'oblicuidades' (alternativa C) para preservar o núcleo semântico de desvio/inclinação de 'sesgos'."
    ],
    "alternativasErradas": {
      "A": "Embora 'prejuicios' seja muito próximo no sentido cognitivo/contextual de vieses, não foi a opção adotada pela banca.",
      "B": "'Enviajados' é adjetivo (em português/portunhol), incompatível com a classe gramatical de substantivo em espanhol.",
      "D": "'Posibilidades' significa possibilidades, alterando completamente o sentido de desvio/viés.",
      "E": "'Nesgas' refere-se a tiras/pedaços triangulares de tecido em costura, fora do contexto."
    },
    "aviso": "Ressalva semântica: no contexto de Inteligência Artificial ('sesgos comunes, como el exceso de confianza o la confirmación'), 'sesgos' equivale usualmente a vieses cognitivos ('prejuicios', alternativa A, termo inclusive usado na linha 53 do texto). A banca, contudo, considerou 'oblicuidades' (C) com base no sentido literal de 'sesgo'."
  },
  "2025_p3_q40_espanhol": {
    "status": "verificada",
    "ideiaChave": "Compreensão de texto argumentativo de Yuval Noah Harari ('Nexus') em espanhol: a IA não é uma mera ferramenta passiva, mas um agente capaz de tomar decisões autônomas.",
    "passos": [
      "(F) O texto afirma exatamente o oposto: a cena hollywoodiana de robôs rebeldes é pouco provável e apenas desvia o foco dos perigos reais.",
      "(F) Harari adverte que a rede totalitária do século XXI pode não ser controlada por um ditador humano, e contrasta bombas (ferramentas sem critério) com a IA (agente autônomo).",
      "(V) A advertência central de Harari recai sobre a autonomia da IA para processar informações, tomar decisões e gerar novas ideias por conta própria.",
      "Sequência correta: F – F – V (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Erra na 1ª afirmativa, contradizendo a crítica do autor ao clichê hollywoodiano.",
      "B": "Inverte a 2ª e a 3ª afirmativas.",
      "C": "Inverte todas as três afirmativas.",
      "E": "Erra na 1ª e na 3ª afirmativas."
    }
  },
  "2025_p3_q38_ingles": {
    "status": "verificada",
    "ideiaChave": "Leitura global de texto informativo em inglês ('9 ways AI is helping tackle climate change'): diversidade de proponentes (setor público e privado) e reconhecimento de que a IA sozinha é insuficiente.",
    "passos": [
      "I (V): As nove iniciativas envolvem universidades (Leeds), empresas/startups (Space Intelligence, Greyparrot, Sipremo, Google DeepMind, Eugenie.ai, Morfo), organizações (ONU, The Ocean Cleanup) e prefeitura (Rio de Janeiro).",
      "II (F): 'Reflorestamento' e 'previsão mais precisa do tempo' são soluções/estratégias, não problemas climáticos.",
      "III (F): Nem todas as iniciativas trazem resultados já alcançados (ex.: Sipremo e Google DeepMind apresentam metas/projetos em curso).",
      "IV (V): O texto conclui afirmando que as tecnologias ajudam, 'but more innovation is needed' (ℓ. 131–133), indicando insuficiência isolada.",
      "Estão corretas apenas I e IV (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Inclui a afirmativa falsa III e omite a IV.",
      "C": "Inclui a afirmativa falsa II (confunde soluções com problemas climáticos) e omite a I.",
      "D": "Inclui as afirmativas falsas II e III e omite a IV.",
      "E": "Inclui as afirmativas falsas II e III e omite a I."
    }
  },
  "2025_p3_q39_ingles": {
    "status": "verificada",
    "ideiaChave": "Leitura localizada em inglês dos itens 6 (São Paulo — Sipremo) e 9 (Rio de Janeiro — Prefeitura + Morfo).",
    "passos": [
      "(V) Em São Paulo, a Sipremo usa IA para prever onde, quando e quais tipos de desastres climáticos ocorrerão (ℓ. 73–75).",
      "(V) No Rio de Janeiro, computadores com IA e drones visam reflorestar áreas de difícil acesso com rapidez 100 vezes maior que o método manual (ℓ. 113–122).",
      "(F) No Rio há parceria com a prefeitura ('Rio's city hall'), mas em São Paulo a iniciativa é de uma empresa privada ('a company called Sipremo'), não resultante de participação do governo local.",
      "Sequência correta: V – V – F (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Erra ao negar a meta do projeto no Rio de Janeiro (2ª afirmativa).",
      "B": "Erra ao negar o objetivo da Sipremo em São Paulo (1ª afirmativa).",
      "D": "Inverte todas as três afirmativas.",
      "E": "Erra na 3ª afirmativa ao atribuir participação governamental local também à empresa privada Sipremo."
    }
  },
  "2025_p3_q40_ingles": {
    "status": "verificada",
    "ideiaChave": "Conectivos e expressões relacionais em inglês: 'according to' (fonte/autoria), 'such as' (exemplificação), 'so' (finalidade = 'so that') e 'more ... than' (comparação).",
    "passos": [
      "I (V): 'according to the World Health Organization' (ℓ. 04) atribui a autoria/fonte do dado.",
      "II (V): 'such as deforestation rates and how much carbon...' (ℓ. 30) introduz exemplos.",
      "III (V): 'predict weather patterns, so communities and authorities can better plan...' (ℓ. 38) indica finalidade (para que possam planejar melhor).",
      "IV (V): 'more efficient than previous cleanup methods' (ℓ. 67) estabelece comparação de superioridade.",
      "Todas as afirmativas estão corretas (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Omite as afirmativas corretas II, III e IV.",
      "B": "Omite as afirmativas corretas I, II e IV.",
      "C": "Omite as afirmativas corretas III e IV.",
      "D": "Omite as afirmativas corretas I e II."
    }
  },
  "2026_p1_q01": {
    "status": "verificada",
    "ideiaChave": "O texto distingue os critérios da UNESCO para a criação de geoparques das categorias e normas previstas no SNUC brasileiro.",
    "passos": [
      "O texto define que, para a UNESCO, um geoparque deve ter exposições geológicas, paleontológicas ou geomorfológicas significativas, porte adequado ao desenvolvimento sustentável e população residente beneficiada.",
      "No último parágrafo, o autor esclarece que 'um geoparque não é uma unidade de conservação no sentido do SNUC', dispensando categoria específica ou legislação própria no Brasil.",
      "Conclui-se, portanto, que UNESCO e SNUC não seguem os mesmos critérios para delimitar as áreas criadas, confirmando a alternativa E."
    ],
    "alternativasErradas": {
      "A": "O texto afirma que a criação do Geoparque do Araripe fez o conceito de geoparque ser mais discutido, mas ressalta que ele ainda é pouco conhecido e não menciona mudança no entendimento dos parques de conservação natural.",
      "B": "As discussões decorrem do uso do termo 'parque' e de sua relação com o SNUC, não especificamente entre geocientistas por causa de planos de manejo.",
      "C": "O texto afirma explicitamente que não há necessidade de legislação específica no país para a criação de geoparques, além de falar em desenvolvimento sustentável (e não 'áreas autossustentáveis').",
      "D": "As reservas da biosfera são citadas apenas como exemplo comparativo de outra modalidade da UNESCO que também dispensa legislação específica, e não como requisito para geoparques."
    }
  },
  "2026_p1_q02": {
    "status": "verificada",
    "ideiaChave": "Analisar pressupostos lexicais ('mais'), modalidade deôntica/permissiva ('não pode', 'se deve ter') e marcação de posicionamento do autor no texto.",
    "passos": [
      "1ª afirmativa (V): Em 'passou a ser mais discutido', o advérbio de intensidade 'mais' pressupõe que o conceito de geoparque já era discutido anteriormente no Brasil, ainda que em menor escala.",
      "2ª afirmativa (F): Em 'um geoparque não pode ser criado no Brasil, pois não há previsão dessa categoria no SNUC', a locução 'não pode' indica impedimento legal/normativo (falta de previsão na lei), e não falta de capacidade técnica ou prática do país.",
      "3ª afirmativa (V): Em 'o entendimento que se deve ter', o emprego da locução modalizadora 'se deve ter' expressa o posicionamento/opinião do autor sobre a forma adequada de compreender a categoria geoparque.",
      "A sequência correta é V – F – V, correspondente à alternativa B."
    ],
    "alternativasErradas": {
      "A": "Considera incorretamente a 2ª afirmativa como verdadeira e a 3ª como falsa.",
      "C": "Considera incorretamente a 3ª afirmativa como falsa, ignorando o valor opinativo/modalizador de 'o entendimento que se deve ter'.",
      "D": "Inverte o julgamento das três afirmativas.",
      "E": "Considera incorretamente a 1ª afirmativa como falsa e a 2ª como verdadeira."
    }
  },
  "2026_p1_q03": {
    "status": "verificada",
    "ideiaChave": "Os cinco pilares dos geoparques da UNESCO articulam patrimônio geológico, biodiversidade, desenvolvimento sustentável, educação ambiental e cooperação internacional.",
    "passos": [
      "1ª afirmativa (V): Preservar o patrimônio geológico (rochas, fósseis, relevos) e conservar a biodiversidade permitem reconstruir e compreender a história e a evolução do planeta Terra.",
      "2ª afirmativa (V): O desenvolvimento sustentável nos geoparques fomenta o geoturismo/turismo sustentável e dinamiza a economia local a partir da valorização dos recursos naturais e culturais.",
      "3ª afirmativa (V): A cooperação internacional em rede e as ações educativas e de sensibilização ambiental ampliam o aprendizado de estudantes, pesquisadores e da população em geral.",
      "Logo, a sequência correta é V – V – V, alternativa A."
    ],
    "alternativasErradas": {
      "B": "Classifica incorretamente a 2ª e a 3ª afirmativas como falsas.",
      "C": "Classifica incorretamente a 1ª e a 2ª afirmativas como falsas.",
      "D": "Classifica incorretamente a 1ª e a 3ª afirmativas como falsas.",
      "E": "Classifica incorretamente a 1ª afirmativa como falsa."
    }
  },
  "2026_p1_q04": {
    "status": "verificada",
    "ideiaChave": "Na perspectiva sociológica, os geoparques promovem um modelo de desenvolvimento sustentável que valoriza o patrimônio natural e cultural em benefício das comunidades locais.",
    "passos": [
      "O texto destaca que a certificação do Geoparque Quarta Colônia integra uma proposta de desenvolvimento que contempla aspectos sociais, culturais, econômicos e ambientais.",
      "A citação técnica reforça que o geoparque é uma forma de gestão dos patrimônios natural e cultural 'em prol do desenvolvimento socioeconômico da comunidade'.",
      "Esse conjunto de características define o desenvolvimento sustentável e integrado às comunidades locais, alternativa C."
    ],
    "alternativasErradas": {
      "A": "Um crescimento econômico acelerado e sem restrições contraria os princípios de sustentabilidade e conservação dos geoparques.",
      "B": "Os geoparques não têm como eixo a industrialização ou a modernização produtiva, mas o geoturismo, a cultura e a economia criativa.",
      "D": "Industrialização intensa e modernização acelerada contradizem a preservação do patrimônio geológico e cultural.",
      "E": "Os geoparques buscam beneficiar e integrar as comunidades residentes, e não removê-las por processos de gentrificação."
    }
  },
  "2026_p1_q05": {
    "status": "verificada",
    "ideiaChave": "Leitura de gráfico de barras com cálculo de médias aritméticas e comparação direta de valores anuais.",
    "passos": [
      "Valores do gráfico (em milhões): 2015 = 7,15; 2016 = 7,03; 2017 = 8,66; 2018 = 8,75; 2019 = 9,78; 2020 = 4,58; 2021 = 7,00; 2022 = 10,45; 2023 = 11,84; 2024 = 12,53.",
      "1ª afirmativa (V): A soma de 2015 a 2019 é 7,15 + 7,03 + 8,66 + 8,75 + 9,78 = 41,37 milhões. Dividindo por 5 anos, a média é 41,37 / 5 = 8,274 milhões/ano, que é inferior a 9 milhões.",
      "2ª afirmativa (V): Metade do valor de 2019 é 9,78 / 2 = 4,89 milhões. Como 2020 teve 4,58 milhões (4,58 < 4,89), a visitação foi menor que a metade de 2019.",
      "3ª afirmativa (F): A média de 2023 e 2024 é (11,84 + 12,53) / 2 = 12,185 milhões. Mesmo somando todo o período da pandemia (4,58 + 7,00 = 11,58 milhões — e menos ainda a média de 5,79 milhões), o valor é inferior a 12,185 milhões.",
      "A sequência correta é V – V – F, alternativa B."
    ],
    "alternativasErradas": {
      "A": "Erra ao classificar a 2ª como falsa e a 3ª como verdadeira.",
      "C": "Erra ao classificar a 3ª como verdadeira, pois 11,58 milhões (soma de 2020 e 2021) é menor que 12,185 milhões (média de 2023 e 2024).",
      "D": "Erra ao classificar a 1ª como falsa, pois a média de 2015–2019 foi 8,274 milhões (< 9 milhões).",
      "E": "Inverte o julgamento das três afirmativas."
    }
  },
  "2026_p1_q06": {
    "status": "verificada",
    "ideiaChave": "Relacionar a localização dos seis geoparques brasileiros aos respectivos biomas e identificar que apenas a Caatinga é exclusivamente brasileira.",
    "passos": [
      "1ª afirmativa (V): Os geoparques Araripe (CE) e Seridó (RN) situam-se no Nordeste semiárido, no bioma Caatinga, que é o único bioma exclusivamente brasileiro.",
      "2ª afirmativa (V): Uberaba (MG) localiza-se no Cerrado, e Caminhos dos Cânions do Sul (SC/RS) insere-se na Mata Atlântica; ambos são biomas que abrangem vários estados brasileiros.",
      "3ª afirmativa (F): O Pampa não é exclusivo do Brasil, pois também se estende pelo Uruguai e pela Argentina (além de a Quarta Colônia situar-se em zona de transição com a Mata Atlântica).",
      "Portanto, a sequência correta é V – V – F, alternativa C."
    ],
    "alternativasErradas": {
      "A": "Erra ao marcar a 1ª como falsa, pois a Caatinga é de fato exclusiva do Brasil.",
      "B": "Erra ao marcar a 2ª como falsa e a 3ª como verdadeira.",
      "D": "Erra ao marcar a 2ª como falsa.",
      "E": "Erra ao marcar a 1ª como falsa e a 3ª como verdadeira."
    }
  },
  "2026_p1_q07": {
    "status": "verificada",
    "ideiaChave": "As caminhadas em trilhas nos geoparques ainda precisam de maior difusão e estruturação, mas promovem ecoturismo, educação socioambiental, economia local e bem-estar.",
    "passos": [
      "O texto afirma que as iniciativas de caminhadas nos geoparques brasileiros são recentes e ainda demandam estrutura adequada para sua popularização.",
      "Também destaca que a caminhada em trilhas promove ecoturismo, conservação, educação, desenvolvimento sustentável e bem-estar — favorecendo um 'outro tempo' de contemplação e atenção, conforme Byung-Chul Han.",
      "Essas ideias sintetizam exatamente a alternativa D."
    ],
    "alternativasErradas": {
      "A": "O texto não menciona a 'Rota dos Dinossauros' nem caracteriza a caminhada como um circuito de cicloturismo de superação de obstáculos.",
      "B": "Pelo contrário, o texto ressalta que as caminhadas nos geoparques brasileiros são recentes e ainda demandam estrutura adequada, sem compará-las à infraestrutura consolidada do Caminho de Santiago.",
      "C": "Contradiz o texto: as caminhadas em trilhas estimulam (e não desestimulam) um tempo de contemplação e reflexão.",
      "E": "Contradiz o texto: a caminhada aproxima o praticante do espaço, da natureza e de si mesmo, promovendo saúde e bem-estar."
    }
  },
  "2026_p1_q08": {
    "status": "verificada",
    "ideiaChave": "Montar um sistema de equações a partir da soma das áreas e da razão entre as densidades de visitantes.",
    "passos": [
      "Sejam R e M as extensões (em hectares) das trilhas Rio e Montanha, respectivamente. Sabemos que R + M = 100.",
      "A densidade na trilha Rio é 400 / R e na trilha Montanha é 200 / M.",
      "Como a densidade na Rio é metade da densidade na Montanha: 400 / R = (1/2) · (200 / M) ⇒ 400 / R = 100 / M ⇒ R = 4M.",
      "Substituindo R = 4M em R + M = 100: 4M + M = 100 ⇒ 5M = 100 ⇒ M = 20 hectares.",
      "O valor 20 pertence ao intervalo [18, 24[, alternativa C."
    ],
    "alternativasErradas": {
      "A": "20 não é menor que 12.",
      "B": "20 é maior que 18, ficando fora do intervalo [12, 18[.",
      "D": "20 é menor que 24, ficando fora do intervalo [24, 30[.",
      "E": "20 é menor que 30, ficando fora do intervalo [30, +∞[."
    }
  },
  "2026_p1_q09": {
    "status": "verificada",
    "ideiaChave": "A geodiversidade das Guaritas do Camaquã condiciona diretamente a profundidade dos solos, a disponibilidade hídrica e a distribuição da vegetação.",
    "passos": [
      "Afirmativa I (V): Nos topos elevados e afloramentos rochosos (A, B e C), o solo é raso (litólico), o que resulta em vegetação mais esparsa.",
      "Afirmativa II (V): Nas áreas rebaixadas (D), há acúmulo de água e sedimentos, formando solos mais profundos que sustentam vegetação mais densa.",
      "Afirmativa III (V): As elevações A, B e C correspondem a rochas mais resistentes à erosão diferencial, permanecendo em relevo destacado.",
      "Afirmativa IV (V): Nos fundos de vale (D), o escoamento hídrico promove o entalhamento do relevo e favorece a ocorrência de matas ciliares.",
      "Todas as afirmativas (I, II, III e IV) estão corretas, alternativa E."
    ],
    "alternativasErradas": {
      "A": "Exclui incorretamente as afirmativas II, III e IV, que também são verdadeiras.",
      "B": "Exclui incorretamente as afirmativas II e IV sobre as áreas de vale.",
      "C": "Exclui incorretamente as afirmativas I e III sobre os afloramentos elevados.",
      "D": "Exclui incorretamente a afirmativa I, pois nos topos rochosos os solos são de fato mais rasos e a vegetação é esparsa."
    }
  },
  "2026_p1_q10": {
    "status": "verificada",
    "ideiaChave": "Revisão direta das três Leis de Kepler: órbitas elípticas, variação de velocidade (lei das áreas) e relação não linear entre período e raio médio.",
    "passos": [
      "1ª afirmativa (V): Pela 1ª Lei de Kepler (Lei das Órbitas), os planetas descrevem órbitas elípticas em torno do Sol, ocupando este um dos focos da elipse.",
      "2ª afirmativa (F): Pela 2ª Lei de Kepler (Lei das Áreas), o raio vetor varre áreas iguais em tempos iguais; por isso, no periélio (mais próximo do Sol), a velocidade do planeta é MAIOR (e não menor) do que no afélio.",
      "3ª afirmativa (F): Pela 3ª Lei de Kepler (Lei dos Períodos), $T^{2} = k \\cdot R^{3}$, logo o período de translação é proporcional a $R^{3/2}$, não aumentando linearmente com a distância média (além de o enunciado falar em 'rotação' em vez de translação).",
      "A sequência correta é V – F – F, alternativa E."
    ],
    "alternativasErradas": {
      "A": "Considera incorretamente a 3ª afirmativa como verdadeira.",
      "B": "Considera incorretamente a 2ª afirmativa como verdadeira.",
      "C": "Inverte a 1ª e a 3ª afirmativas.",
      "D": "Inverte a 1ª e a 2ª afirmativas."
    }
  },
  "2026_p1_q11": {
    "status": "verificada",
    "ideiaChave": "Obter a função quadrática do lucro L(x) = R(x) − D(x) e analisar seu vértice e valores em pontos específicos.",
    "passos": [
      "Calculamos o lucro: L(x) = (−x² + 42x + 51) − (2x + 10) = −x² + 40x + 41.",
      "Afirmativa I (F): Como a = −1 < 0, a parábola tem concavidade para baixo; o lucro cresce apenas até o vértice e depois decresce (tornando-se negativo para x > 41).",
      "Afirmativa II (V): A abscissa do vértice é x_v = −b / (2a) = −40 / (−2) = 20 camisetas, ponto de lucro máximo (L(20) = 441).",
      "Afirmativa III (V): Para x = 35, L(35) = −35² + 40·35 + 41 = −1225 + 1400 + 41 = 216 > 0, logo não há prejuízo.",
      "Afirmativa IV (V): L(15) = −15² + 40·15 + 41 = −225 + 600 + 41 = 416, enquanto L(41) = −41² + 40·41 + 41 = −1681 + 1640 + 41 = 0. Como 416 > 0, produzir 15 camisetas é mais lucrativo que 41.",
      "Estão corretas II, III e IV, alternativa E."
    ],
    "alternativasErradas": {
      "A": "Inclui a afirmativa I (falsa) e omite III e IV (verdadeiras).",
      "B": "Inclui a afirmativa I (falsa) e omite II e III (verdadeiras).",
      "C": "Omite a afirmativa IV, que também é verdadeira.",
      "D": "Omite a afirmativa II, que também é verdadeira."
    }
  },
  "2026_p1_q12": {
    "status": "verificada",
    "ideiaChave": "Aplicar a fórmula dos juros compostos para 24 meses e descontar sucessivamente 45% do montante e R$ 2.500,00 fixos.",
    "passos": [
      "Em 2 anos inteiros há 24 meses. Aplicando R$ 10.000,00 a juros compostos de 1,5% ao mês (0,015), o montante é M = 10 000 · (1,015)²⁴.",
      "Como 45% do montante vão para a reforma dos quartos, resta 100% − 45% = 55% do montante, isto é, 0,55 · [10 000 · (1,015)²⁴].",
      "Descontando ainda o valor fixo de R$ 2.500,00 destinados ao artesanato, o valor restante para pesquisas da gastronomia regional é 0,55 · [10 000 · (1,015)²⁴] − 2 500.",
      "Essa expressão corresponde exatamente à alternativa A."
    ],
    "alternativasErradas": {
      "B": "Multiplica incorretamente os R$ 2.500,00 por 0,55, como se os 45% fossem descontados após subtrair o artesanato.",
      "C": "Subtrai R$ 2.500,00 do capital inicial antes dos juros e mistura taxa/fator de capitalização com a fração 0,45.",
      "D": "Usa 0,45 (a fração gasta na reforma) em vez de 0,55 (a fração que restou).",
      "E": "Subtrai R$ 2.500,00 do capital inicial antes de aplicar os juros compostos."
    }
  },
  "2026_p1_q13": {
    "status": "verificada",
    "ideiaChave": "Propriedades periódicas (raio atômico e energia de ionização), classificação dos elementos (representativos vs. transição) e distribuição eletrônica de cátions de transição.",
    "passos": [
      "Afirmativa I (V): Al (Z = 13) e Si (Z = 14) estão no 3º período (mesmo número de camadas). O Si possui maior carga nuclear efetiva, atraindo mais fortemente os elétrons e reduzindo seu raio; logo, o raio atômico do Al é maior que o do Si.",
      "Afirmativa II (F): O ferro (Fe, Z = 26) é um elemento de TRANSIÇÃO externa (bloco d), e não um elemento representativo.",
      "Afirmativa III (F): A configuração do Fe é [Ar] 4s² 3d⁶. Ao formar o cátion Fe²⁺ (24 elétrons), o átomo perde primeiro os 2 elétrons da camada de valência (subnível 4s), e não do subnível 3d.",
      "Afirmativa IV (F): Formar Fe³⁺ exige retirar um terceiro elétron de um íon já positivo (3ª energia de ionização bem mais elevada), sendo portanto mais difícil do que formar Fe²⁺.",
      "Apenas a afirmativa I está correta, alternativa A."
    ],
    "alternativasErradas": {
      "B": "Considera II e III corretas, ignorando que Fe é de transição e perde elétrons do subnível 4s.",
      "C": "Considera II e IV corretas, ambas falsas.",
      "D": "Inclui incorretamente II e III.",
      "E": "Inclui incorretamente III e IV."
    }
  },
  "2026_p1_q14": {
    "status": "verificada",
    "ideiaChave": "Em uma curva horizontal plana sem derrapagem, a força de atrito estático máximo fornece a força centrípeta necessária.",
    "passos": [
      "O diâmetro da curva é 20 m, logo o raio é R = 20 / 2 = 10 m.",
      "Como o ciclista não deve derrapar, utiliza-se o coeficiente de atrito estático: μ_e = 0,25.",
      "Igualando a força centrípeta à força de atrito estático máxima: m · v² / R = μ_e · m · g ⇒ v = √(μ_e · g · R).",
      "Substituindo os valores: v = √(0,25 · 10 · 10) = √25 = 5 m/s, alternativa B."
    ],
    "alternativasErradas": {
      "A": "Resulta de usar incorretamente o coeficiente de atrito cinético (0,16): √(0,16 · 10 · 10) = 4 m/s.",
      "C": "Resulta de usar tanto o coeficiente cinético (0,16) quanto o diâmetro (20 m) no lugar do raio.",
      "D": "Resulta de usar incorretamente o diâmetro (20 m) em vez do raio (10 m): √(0,25 · 10 · 20) = 5√2 m/s.",
      "E": "Não corresponde ao cálculo √(μ_e · g · R), sendo o dobro da velocidade máxima."
    }
  },
  "2026_p1_q15": {
    "status": "verificada",
    "ideiaChave": "Aplicar conservação de energia mecânica (caso ideal), cálculo percentual de energia conservada e o Teorema do Impulso (I = ΔQ = F_m · Δt).",
    "passos": [
      "Afirmativa I (V): Em um sistema conservativo (queda livre de h = 5 m), v = √(2gh) = √(2 · 10 · 5) = √100 = 10 m/s.",
      "Afirmativa II (F): A energia mecânica inicial é E_mi = mgh = 60 · 10 · 5 = 3000 J. A final é E_mf = (1/2)mv² = (1/2) · 60 · 1² = 30 J. A fração conservada é 30 / 3000 = 0,01 = 1% (e não 10%).",
      "Afirmativa III (V): O impulso da força resultante é igual à variação da quantidade de movimento: I = ΔQ = m(v_f − v_0) = 60 · (1 − 0) = 60 kg·m/s.",
      "Afirmativa IV (V): A força resultante média é F_R = I / Δt = 60 / 5 = 12 N.",
      "Estão corretas I, III e IV, alternativa D."
    ],
    "alternativasErradas": {
      "A": "Considera apenas II correta, quando II é justamente a única falsa (1% ≠ 10%).",
      "B": "Omite a afirmativa IV, que decorre diretamente de F_R = 60 / 5 = 12 N.",
      "C": "Inclui a afirmativa II (falsa) e omite I e III (verdadeiras).",
      "E": "Inclui incorretamente a afirmativa II (a energia conservada é 1%, pois depende de v², e não 10%)."
    }
  },
  "2026_p1_q16": {
    "status": "verificada",
    "ideiaChave": "Distinguir solução eletrolítica, efeito de solutos na densidade, geometria tetraédrica do silicato e a diferença entre dissociação iônica (sais) e ionização (moléculas).",
    "passos": [
      "Afirmativa I (V): A água termal contém sais dissolvidos formando uma solução aquosa homogênea com íons livres, o que permite a condução de corrente elétrica.",
      "Afirmativa II (V): A dissolução de sais na água aumenta a massa da solução por unidade de volume, elevando sua densidade em relação à água pura.",
      "Afirmativa III (V): No íon silicato, o átomo central de silício realiza quatro ligações covalentes simples com quatro átomos de oxigênio sem pares livres, resultando em geometria tetraédrica.",
      "Afirmativa IV (F): Sais são compostos iônicos que já possuem íons em seu retículo cristalino; em água, eles sofrem DISSOCIAÇÃO iônica (fenômeno físico), e não ionização (reação química típica de compostos moleculares como ácidos).",
      "Estão corretas I, II e III, alternativa D."
    ],
    "alternativasErradas": {
      "A": "Inclui IV (falsa) e omite II e III (verdadeiras).",
      "B": "Omite a afirmativa I, pois soluções salinas aquosas conduzem eletricidade.",
      "C": "Inclui IV (falsa) e omite I e II.",
      "E": "Inclui IV (falsa) e omite III."
    }
  },
  "2026_p1_q17": {
    "status": "verificada",
    "ideiaChave": "O carbonato de estrôncio (SrCO₃) deriva de base forte e ácido fraco, sofrendo hidrólise aniônica básica que eleva a concentração de OH⁻.",
    "passos": [
      "O SrCO₃ provém da base forte Sr(OH)₂ (hidróxido de metal alcalino-terroso) e do ácido fraco H₂CO₃ (ácido carbônico).",
      "Em solução aquosa, o cátion Sr²⁺ não sofre hidrólise significativa, mas o ânion CO₃²⁻ reage com a água: CO₃²⁻(aq) + H₂O(l) ⇄ HCO₃⁻(aq) + OH⁻(aq).",
      "Essa hidrólise aumenta a concentração de íons OH⁻ no meio, tornando a solução básica (pH > 7), o que confirma a alternativa C."
    ],
    "alternativasErradas": {
      "A": "O íon CO₃²⁻ não possui hidrogênio para liberar H⁺; ele capta H⁺ da água, gerando OH⁻ e tornando o meio básico.",
      "B": "O H₂CO₃ é um ácido fraco, não forte; por isso, o sal altera o pH da solução para básico.",
      "D": "O íon Sr²⁺ provém de base forte (Sr(OH)₂) e não reage com a água para formar 'ácido estrôncio' nem reduz o pH.",
      "E": "Embora a ligação entre Sr²⁺ e CO₃²⁻ seja iônica, as ligações internas do íon carbonato (entre C e O) são covalentes."
    }
  },
  "2026_p1_q18": {
    "status": "verificada",
    "ideiaChave": "Diferenciar estruturas de células vegetais (parede celular celulósica e lignificação secundária) de envoltórios típicos de células animais (glicocálix).",
    "passos": [
      "1ª afirmativa (F): Células de flores são células vegetais e, portanto, POSSUEM parede celular celulósica; decompõem-se mais rápido por serem tecidos delicados e pouco lignificados, não por falta de parede celular.",
      "2ª afirmativa (V): Caules apresentam tecidos de sustentação e condução (como esclerênquima e xilema) com parede celular secundária impregnada de lignina, o que lhes confere alta resistência à decomposição e favorece a fossilização.",
      "3ª afirmativa (F): O glicocálix é um envoltório externo característico de células animais, não de células vegetais; nas nervuras foliares, a resistência vem da parede celular e da lignina dos feixes vasculares.",
      "A sequência correta é F – V – F, alternativa E."
    ],
    "alternativasErradas": {
      "A": "Considera incorretamente a 1ª e a 3ª afirmativas como verdadeiras.",
      "B": "Inverte a 2ª e a 3ª afirmativas.",
      "C": "Considera incorretamente a 1ª afirmativa como verdadeira.",
      "D": "Inverte o julgamento das três afirmativas."
    }
  },
  "2026_p1_q19": {
    "status": "verificada",
    "ideiaChave": "Na formação da hematita (Fe₂O₃), o ferro passa de Nox 0 para +3, perdendo elétrons (oxidação) e formando óxido de ferro III (óxido férrico).",
    "passos": [
      "Na reação 4 Fe(s) + 3 O₂(g) → 2 Fe₂O₃(s), o número de oxidação do ferro varia de 0 (substância simples) para +3 (pois 2x + 3(−2) = 0 ⇒ x = +3).",
      "1ª afirmativa (F): Quem perde elétrons sofre OXIDAÇÃO, e não redução.",
      "2ª afirmativa (F): O ferro sofre oxidação porque PERDE elétrons, e não porque ganha elétrons.",
      "3ª afirmativa (V): Como o ferro tem Nox +3 (seu maior estado de oxidação comum) no Fe₂O₃, o composto é corretamente chamado de óxido de ferro III ou óxido férrico.",
      "A sequência correta é F – F – V, alternativa E."
    ],
    "alternativasErradas": {
      "A": "Considera incorretamente a 1ª afirmativa como verdadeira (perda de elétrons é oxidação, não redução).",
      "B": "Considera incorretamente a 2ª afirmativa como verdadeira (oxidação envolve perda, não ganho de elétrons).",
      "C": "Erra na 1ª e na 3ª afirmativas.",
      "D": "Erra na 2ª e na 3ª afirmativas."
    }
  },
  "2026_p1_q20": {
    "status": "verificada",
    "ideiaChave": "Fósseis formam-se predominantemente em rochas sedimentares, onde o soterramento gradual por sedimentos preserva restos e vestígios orgânicos.",
    "passos": [
      "A fossilização exige soterramento rápido por camadas de sedimentos em condições de temperatura e pressão que não destruam a estrutura orgânica ou seus moldes.",
      "Essas condições ocorrem nas bacias sedimentares, dando origem às rochas sedimentares, como expresso na alternativa A."
    ],
    "alternativasErradas": {
      "B": "Altas pressões e temperaturas do metamorfismo geralmente deformam ou destroem os vestígios fósseis.",
      "C": "O magma extravasa a temperaturas altíssimas (centenas a mais de mil graus Celsius), incinerando restos orgânicos.",
      "D": "Rochas basálticas são ígneas extrusivas (resfriamento rápido na superfície) e não preservam fósseis em diques magmáticos.",
      "E": "Rochas plutônicas resfriam lentamente no interior da crosta (não na superfície com vesículas de gases) e também não formam fósseis."
    }
  },
  "2026_p1_q21": {
    "status": "verificada",
    "ideiaChave": "Situar geograficamente os fósseis hominídeos africanos: Sahelanthropus tchadensis (Chade) vs. Australopithecus de Laetoli/Olduvai (Tanzânia) e a origem africana da humanidade.",
    "passos": [
      "1ª afirmativa (F): O Sahelanthropus tchadensis (Homem de Toumai, ~7 milhões de anos) foi descoberto no Chade (África Central), e não no Geoparque de Ngorongoro Lengai (Tanzânia), onde os sítios de Laetoli e Olduvai datam de 5 e 2,6 milhões de anos.",
      "2ª afirmativa (V): Os vestígios de Australopithecus encontrados em Ngorongoro Lengai (como as pegadas de Laetoli e fósseis em Olduvai) são fundamentais para o estudo do bipedalismo e de traços evolutivos dos hominídeos.",
      "3ª afirmativa (V): O registro fóssil africano, desde os primeiros hominídeos (como S. tchadensis) até o Homo sapiens, sustenta a tese científica da origem africana da humanidade.",
      "A sequência correta é F – V – V, alternativa A."
    ],
    "alternativasErradas": {
      "B": "Erra ao atribuir o Sahelanthropus tchadensis à Tanzânia e ao negar a importância dos fósseis de Australopithecus em Ngorongoro Lengai.",
      "C": "Inverte o julgamento das três afirmativas.",
      "D": "Erra ao classificar a 3ª afirmativa como falsa.",
      "E": "Erra ao classificar a 1ª afirmativa como verdadeira."
    }
  },
  "2026_p1_q22": {
    "status": "verificada",
    "ideiaChave": "Resolver a equação exponencial de decaimento $Q(T) = 0{,}25 \\cdot q_{0}$ igualando bases para encontrar a idade $T = 1\\,400$ anos.",
    "passos": [
      "A fórmula dada é: $$Q(t) = q_{0} \\cdot \\left(\\frac{1}{2}\\right)^{\\frac{t^{2}}{98 \\cdot 10^{4}}}$$",
      "Como resta $25\\%$ da quantidade inicial, temos $Q(T) = 0{,}25 \\cdot q_{0} = \\frac{1}{4} \\cdot q_{0} = \\left(\\frac{1}{2}\\right)^{2} \\cdot q_{0}$.",
      "Igualando os expoentes da base $\\frac{1}{2}$: $$\\frac{T^{2}}{98 \\cdot 10^{4}} = 2 \\implies T^{2} = 196 \\cdot 10^{4}$$",
      "Como $T \\ge 0$: $T = \\sqrt{196 \\cdot 10^{4}} = 14 \\cdot 10^{2} = 1\\,400$ anos.",
      "Avaliando as afirmativas para $T = 1\\,400$: I (V, pois $1\\,400$ é racional e menor que $2\\,000$); II (V, inteiro maior que $1\\,000$); III (V, inteiro menor que $1\\,500$); IV (F, pois $1\\,400$ é inteiro).",
      "Estão corretas I, II e III, alternativa D."
    ],
    "alternativasErradas": {
      "A": "Omite I e II, que também são verdadeiras para $T = 1\\,400$.",
      "B": "Inclui IV (falsa, pois $1\\,400$ é inteiro) e omite II e III.",
      "C": "Contraditória, pois II afirma que $T$ é inteiro e IV afirma que $T$ não é inteiro.",
      "E": "Inclui IV, que contradiz o fato de $T = 1\\,400$ ser um número inteiro."
    }
  },
  "2026_p1_q23": {
    "status": "verificada",
    "ideiaChave": "Aplicar a condição de equilíbrio rotacional (soma dos torques em relação ao cotovelo igual a zero) usando a componente perpendicular da força do bíceps.",
    "passos": [
      "Tomando o cotovelo como polo (eixo de rotação), as distâncias são: bíceps a d_B = 5 cm, centro de massa do conjunto antebraço+mão a d_a = 40/2 = 20 cm, e rocha a d_r = 30 cm.",
      "A componente vertical da força do bíceps (F_B = 400 N a 150°) é F_B⊥ = F_B · sen(150°) = 400 · 0,5 = 200 N, gerando torque anti-horário τ_B = 200 · 5 = 1000 N·cm.",
      "O peso do antebraço+mão é P_a = 2 · 10 = 20 N, gerando torque horário τ_a = 20 · 20 = 400 N·cm.",
      "O peso da rocha é P_r = 10·m_r, gerando torque horário τ_r = 10·m_r · 30 = 300·m_r N·cm.",
      "No equilíbrio estático: τ_B = τ_a + τ_r ⇒ 1000 = 400 + 300·m_r ⇒ 300·m_r = 600 ⇒ m_r = 2,0 kg, alternativa B."
    ],
    "alternativasErradas": {
      "A": "Resulta de erro no cálculo dos torques (como aplicar o peso do antebraço na extremidade de 40 cm em vez do centro de massa a 20 cm: (1000 − 800)/300 ≈ 0,67 kg).",
      "C": "Resulta de usar sen(150°) = 1 ou dobrar o torque do bíceps, superestimando a massa da rocha.",
      "D": "Resulta de usar cos(150°) em módulo (0,9) no lugar de sen(150°) = 0,5: (400·0,9·5 − 400)/300 ≈ 4,67 kg.",
      "E": "Resulta de usar F_B integral (400 N) sem multiplicar por sen(150°): (400·5 − 400)/300 ≈ 5,33 kg."
    }
  },
  "2026_p1_q24": {
    "status": "verificada",
    "ideiaChave": "Distinguir erosão diferencial, erosão eólica (vento) vs. erosão fluvial (rios) e o impacto do intemperismo físico antrópico/biológico sobre pegadas fósseis.",
    "passos": [
      "1ª afirmativa (V): A erosão diferencial ocorre exatamente quando camadas ou rochas com resistências distintas desgastam-se em ritmos diferentes, expondo feições como as pegadas fósseis.",
      "2ª afirmativa (F): A erosão eólica é causada pela ação dos VENTOS, e não pela correnteza das águas fluviais (que caracteriza a erosão fluvial).",
      "3ª afirmativa (V): O trânsito constante de automóveis, pessoas e animais sobre as rochas expostas gera desagregação mecânica (intemperismo físico), elevando o risco de desgaste e perda das pegadas fósseis.",
      "A sequência correta é V – F – V, alternativa D."
    ],
    "alternativasErradas": {
      "A": "Classifica incorretamente a 3ª afirmativa como falsa.",
      "B": "Inverte o julgamento das três afirmativas.",
      "C": "Classifica incorretamente a 2ª afirmativa como verdadeira, confundindo erosão eólica com fluvial.",
      "E": "Inverte o julgamento da 1ª e da 2ª afirmativas."
    }
  },
  "2026_p1_q25": {
    "status": "verificada",
    "ideiaChave": "Comparar o gênero e o propósito comunicativo de um infográfico de divulgação científica (Figura 01) e de uma paródia bem-humorada (Figura 02).",
    "passos": [
      "Afirmativa I (V): A Figura 01 apresenta dados visuais de divulgação científica: escala de tamanho (comparação com um gato), mapa de localização geográfica e linha do tempo indicando o período Triássico.",
      "Afirmativa II (F): A Figura 02 não é uma paráfrase (reafirmação fiel de sentido), mas uma paródia/adaptação humorística que veste o dinossauro com indumentária gaúcha (chapéu, bombacha, chimarrão).",
      "Afirmativa III (V): Enquanto a Figura 01 visa informar cientificamente sobre a espécie, a Figura 02 tem finalidade lúdica/humorística, brincando com o termo 'bagual'.",
      "Afirmativa IV (F): A Figura 01 é um infográfico de divulgação científica (não um texto acadêmico estrito) e a Figura 02 faz uma homenagem bem-humorada à cultura gaúcha, sem intenção de ridicularização.",
      "Estão corretas apenas I e III, alternativa B."
    ],
    "alternativasErradas": {
      "A": "Inclui II (paráfrase incorreta) e omite III.",
      "C": "Inclui II (falsa) e omite I (verdadeira).",
      "D": "Seleciona apenas as duas afirmativas falsas (II e IV).",
      "E": "Inclui IV (falsa) e omite I (verdadeira)."
    }
  },
  "2026_p1_q26": {
    "status": "verificada",
    "ideiaChave": "Interpretar criticamente a remoção de fósseis sob a ótica da 'colonização do olhar' e da 'Síndrome do Vira-Lata Criativo', bem como o papel de expedições estrangeiras.",
    "passos": [
      "Afirmativa I (F): O Ubirajara jubatus é um fóssil paleontológico exposto no Museu de Paleontologia Plácido Cidade Nuvens, e não uma 'obra de Arte'.",
      "Afirmativa II (V): A afirmativa descreve a própria lógica da 'Síndrome do Vira-Lata Criativo' criticada no texto — a visão colonial segundo a qual bens culturais e científicos deveriam permanecer fora dos países colonizados por suposta subalternidade local.",
      "Afirmativa III (V): O texto aponta que expedições ao Ceará buscavam registrar potenciais riquezas naturais a serem exploradas e levaram fósseis para a Europa, colocando Arte e Ciência a serviço da colonização.",
      "Afirmativa IV (F): O texto defende a repatriação e o fortalecimento dos acervos e museus nos países de origem, não afirmando que museus sejam inadequados para a guarda desses bens.",
      "Estão corretas apenas II e III, alternativa C."
    ],
    "alternativasErradas": {
      "A": "Inclui I (falsa, pois o fóssil não é obra de Arte) e omite III.",
      "B": "Inclui I (falsa) e omite II.",
      "D": "Inclui IV (falsa, contradiz o texto) e omite III.",
      "E": "Inclui I e IV, ambas falsas."
    }
  },
  "2026_p1_q27": {
    "status": "verificada",
    "ideiaChave": "Reconhecer a formação multicultural do Cariri cearense (Geoparque Araripe), reunindo matrizes africanas, indígenas e portuguesas.",
    "passos": [
      "1ª afirmativa (V): O Reisado de Congo, originado nas coroações de reis africanos ligadas às Irmandades de Homens Pretos, expressa a tradição popular, a ancestralidade negra e a identidade das comunidades locais.",
      "2ª afirmativa (V): As Bandas Cabaçais, referidas pelos pifeiros como 'música dos índios', preservam elementos culturais indígenas — especialmente dos povos cariris — na região.",
      "3ª afirmativa (V): O conjunto dessas manifestações (irmandades negras no interior das igrejas católicas de matriz portuguesa e tradições musicais indígenas) evidencia a confluência das culturas africana, indígena e portuguesa desde o período colonial.",
      "A sequência correta é V – V – V, alternativa B."
    ],
    "alternativasErradas": {
      "A": "Classifica incorretamente a 2ª e a 3ª afirmativas como falsas.",
      "C": "Classifica incorretamente a 2ª afirmativa como falsa.",
      "D": "Classifica incorretamente a 1ª e a 3ª afirmativas como falsas.",
      "E": "Classifica incorretamente a 1ª e a 2ª afirmativas como falsas."
    }
  },
  "2026_p1_q28": {
    "status": "verificada",
    "ideiaChave": "Compreender os quilombos como espaços históricos de resistência, a continuidade da luta por direitos dos remanescentes e a crítica ao mito da democracia racial.",
    "passos": [
      "Afirmativa I (V): Os quilombos constituíram espaços de resistência à escravidão em todo o Brasil colonial, sendo Palmares o mais célebre entre inúmeros outros.",
      "Afirmativa II (V): A diáspora forçada e a escravização produziram desigualdades estruturais duradouras, que motivam a luta contemporânea por direitos e políticas afirmativas.",
      "Afirmativa III (V): As comunidades remanescentes de quilombos preservam a memória e a cultura afro-brasileira e reivindicam o reconhecimento legal de seus territórios.",
      "Afirmativa IV (F): A 'democracia racial' não é uma conquista legal instituída pelos quilombolas, mas um mito ideológico que mascara o racismo estrutural e é amplamente contestado pelos movimentos negros.",
      "Estão corretas I, II e III, alternativa D."
    ],
    "alternativasErradas": {
      "A": "Omite a afirmativa III, que é verdadeira.",
      "B": "Inclui IV (falsa) e omite I e III.",
      "C": "Inclui IV (falsa) e omite I e II.",
      "E": "Inclui IV (falsa) e omite II."
    }
  },
  "2026_p1_q29": {
    "status": "verificada",
    "ideiaChave": "Identificar o estilo românico (arcos plenos) na Igreja de Santa Maria de Aínsa e a marca do teocentrismo e da Reconquista cristã na cultura medieval ibérica.",
    "passos": [
      "A imagem mostra a Igreja de Santa Maria de Aínsa, exemplar da arquitetura românica medieval (arcos de volta perfeita/plenos, paredes espessas e torre maciça).",
      "Tanto a igreja medieval quanto a encenação de La Morisma (vitória cristã sobre os muçulmanos/sarracenos no século VIII) evidenciam o papel central da religiosidade cristã e do teocentrismo na formação cultural da região de Aragão.",
      "Isso corresponde exatamente à alternativa B."
    ],
    "alternativasErradas": {
      "A": "Mistura características do românico (solidez, simplicidade) com elementos do estilo gótico (arcos ogivais e elevação vertical ao céu), que não aparecem na igreja da imagem.",
      "C": "A consolidação de Portugal e Espanha ocorreu na Baixa Idade Média/início da Idade Moderna (não no início do período medieval), e a formação da França não resultou da Reconquista ibérica.",
      "D": "Generaliza indevidamente toda a arquitetura entre os séculos V e XV, desconsiderando o estilo gótico (séc. XII–XV), marcado justamente por grandes vitrais e intensa iluminação interna.",
      "E": "As festividades e a arquitetura medieval não tornam a população isolada ou 'imune' aos processos contemporâneos de globalização e turismo."
    }
  },
  "2026_p1_q30": {
    "status": "verificada",
    "ideiaChave": "No Auto da Lusitânia, Gil Vicente emprega a alegoria e o gênero da moralidade medieval com forte crítica social e perspectiva teocêntrica.",
    "passos": [
      "1ª afirmativa (F): O recurso predominante na personificação de 'Todo o Mundo' e 'Ninguém' é a alegoria (associada a um jogo semântico nos nomes), e não a metáfora; além disso, o fragmento trata de dinheiro, consciência, honra e virtude, sem mencionar 'mentira'.",
      "2ª afirmativa (F): Embora produzida na transição do Medievo para o Renascimento (Humanismo), a obra vicentina mantém forte caráter teocêntrico/moralizante e realiza ácida crítica à corrupção e à hipocrisia social.",
      "3ª afirmativa (V): O auto inscreve-se no gênero das moralidades medievais, com nítido simbolismo moral expresso nos nomes alegóricos Todo o Mundo (o homem comum corrompido) e Ninguém (a virtude rara).",
      "A sequência correta é F – F – V, alternativa E."
    ],
    "alternativasErradas": {
      "A": "Inverte o julgamento das três afirmativas.",
      "B": "Erra na 1ª e na 3ª afirmativas.",
      "C": "Classifica incorretamente a 1ª afirmativa como verdadeira.",
      "D": "Erra na 2ª e na 3ª afirmativas."
    }
  },
  "2026_p1_q31": {
    "status": "verificada",
    "ideiaChave": "A arte rupestre articula geodiversidade, iconografia pré-histórica (incluindo fauna e práticas sociais) e vulnerabilidade significativa às ações humanas contemporâneas.",
    "passos": [
      "1ª afirmativa (V): Os suportes rochosos eram escolhidos conforme a geodiversidade local, combinando durabilidade e visibilidade com significados simbólicos ligados ao território.",
      "2ª afirmativa (V): A iconografia rupestre inclui grafismos geométricos, figuras antropomorfas e zoomorfas (por vezes remetendo à paleofauna/megafauna), fornecendo indícios sobre ambiente e organização social.",
      "3ª afirmativa (F): As atividades antropogênicas contemporâneas (vandalismo, turismo desordenado, mineração, queimadas) exercem GRANDE impacto — e não 'impacto mínimo' — na deterioração dos sítios rupestres.",
      "A sequência correta é V – V – F, alternativa C."
    ],
    "alternativasErradas": {
      "A": "Classifica incorretamente a 2ª como falsa e a 3ª como verdadeira.",
      "B": "Classifica incorretamente a 1ª como falsa e a 3ª como verdadeira.",
      "D": "Inverte o julgamento das três afirmativas.",
      "E": "Classifica incorretamente a 1ª afirmativa como falsa."
    }
  },
  "2026_p1_q32": {
    "status": "verificada",
    "ideiaChave": "Leitura multimodal de infográfico temporal ('Histórico dos Geoparques'): alcance referencial do título, função da linha do tempo e explicitação de agentes.",
    "passos": [
      "I (V): O título 'Histórico dos Geoparques' usa o plural de forma generalizante, mas a linha do tempo restringe-se apenas aos geoparques Quarta Colônia e Caçapava.",
      "II (F): A linha tracejada branca percorre os boxes cronológicos sem ser interrompida pela logo 'Missão Geoparques da Unesco', que funciona como selo de encerramento no canto inferior.",
      "III (F): A banca entendeu que a ligação entre 'Maio de 2023' e 'Setembro de 2023' é apenas de sequência cronológica, e não uma relação lógico-discursiva implícita de conclusão.",
      "IV (F): Os boxes 'Junho de 2020' ('Assinatura de cartas...') e 'Março de 2022' ('...são confirmados pela Unesco...') não explicitam ambos os agentes das ações (em junho de 2020 o agente é omitido).",
      "Está correta apenas I (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Inclui a afirmativa falsa II sobre interrupção da linha tracejada.",
      "C": "Inclui a afirmativa III, considerada falsa pela banca.",
      "D": "Reúne as afirmativas falsas II e IV e omite I.",
      "E": "Inclui as afirmativas falsas II, III e IV e omite I."
    },
    "aviso": "Ponto de atenção: a afirmativa III admite leitura interpretativa, pois o box final ('Entrega da certificação oficial') pode ser visto como desfecho/conclusão do anterior ('Recebimento de certificação'). A banca, porém, classificou a relação apenas como cronológica e manteve o gabarito A."
  },
  "2026_p1_q33": {
    "status": "verificada",
    "ideiaChave": "Estratégia argumentativa por contraste/retificação ('não são apenas X, são sobre Y'): deslocamento do foco das rochas para as pessoas na definição de geoparque.",
    "passos": [
      "No trecho 'Geoparques não são apenas pedras, geoparques são sobre pessoas' (ℓ. 08–09), há uma oposição argumentativa entre uma visão restrita ('pedras') e o foco privilegiado ('pessoas').",
      "A banca considerou que essa construção descarta/invalida a visão reducionista anterior para sobrepor e privilegiar a dimensão humana (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Nenhuma das duas citações diretas é introduzida por verbo dicendi ('processo de dizer').",
      "B": "'em benefício da economia local' expressa finalidade, e não causa.",
      "C": "'entendimento' e 'entender' pertencem ao campo semântico de processos mentais/cognitivos, não comportamentais.",
      "D": "'pode-se' e 'procura-se' produzem impessoalização/indeterminação do sujeito, sem personalizar o escritor."
    },
    "aviso": "Ponto de atenção: a formulação da alternativa E apresenta duas nuances discutíveis — a frase citada pertence a Chris Woodley-Stewart (citado pelo escritor) e o advérbio 'apenas' amplia o conceito em vez de invalidar totalmente o patrimônio geológico. Ainda assim, E é o gabarito oficial por exclusão rigorosa das demais."
  },
  "2026_p1_q34": {
    "status": "verificada",
    "ideiaChave": "A gestão de geoparques rejeita o utilitarismo puramente extrativista e apoia-se na ética da conservação, na sustentabilidade e na governança participativa.",
    "passos": [
      "1ª afirmativa (F): O texto afirma justamente que a gestão do geoparque harmoniza o progresso econômico com a preservação do patrimônio e a sustentabilidade, não sendo 'insuficiente' por supostamente negligenciar esses aspectos.",
      "2ª afirmativa (F): O texto explicita que o valor do geoparque 'não é meramente econômico ou utilitário', contrapondo-se a uma lógica extrativista voltada apenas à maximização do lucro.",
      "3ª afirmativa (V): O engajamento de múltiplos atores (comunidade local, cientistas e Poder Público) concretiza os princípios filosóficos de governança participativa e responsabilidade compartilhada.",
      "A sequência correta é F – F – V, alternativa D."
    ],
    "alternativasErradas": {
      "A": "Inverte o julgamento das afirmativas 1 e 3.",
      "B": "Classifica incorretamente a 1ª afirmativa como verdadeira.",
      "C": "Classifica incorretamente a 1ª e a 2ª afirmativas como verdadeiras.",
      "E": "Classifica incorretamente a 2ª como verdadeira e a 3ª como falsa."
    }
  },
  "2026_p1_q35": {
    "status": "verificada",
    "ideiaChave": "A meiose gera variabilidade genética (por crossing-over e segregação independente dos cromossomos), ampliando o potencial adaptativo das espécies.",
    "passos": [
      "A meiose é uma divisão celular reducional ligada à reprodução sexuada, na qual ocorrem permutação (crossing-over) na prófase I e segregação independente dos cromossomos homólogos.",
      "Esses eventos promovem recombinação gênica e variabilidade genética nas populações, aumentando a probabilidade de sobrevivência e adaptação diante de mudanças ambientais.",
      "Portanto, a alternativa correta é B."
    ],
    "alternativasErradas": {
      "A": "A produção de células geneticamente idênticas é função da mitose, não da meiose.",
      "C": "A meiose não impede mutações nem produz descendentes geneticamente idênticos aos progenitores.",
      "D": "A produção de células somáticas para crescimento e regeneração de tecidos ocorre por mitose.",
      "E": "A meiose está associada à reprodução sexuada; a produção de clones na reprodução assexuada ocorre por mitose."
    }
  },
  "2026_p1_q36": {
    "status": "verificada",
    "ideiaChave": "Associar os versos do cordel ao anabolismo (fotossíntese), ao catabolismo (respiração celular) e à hereditariedade mediada pelos ácidos nucleicos.",
    "passos": [
      "1ª afirmativa (V): 'Síntese' (verso 10, anabolismo) e 'carbono vira oxigênio' (verso 15, imagem poética da captação de CO₂ e liberação de O₂) referem-se à fotossíntese.",
      "2ª afirmativa (V): 'Degradação' (verso 10, catabolismo) e 'oxigênio vira carbono' (verso 17, imagem poética do consumo de O₂ e liberação de CO₂) referem-se à respiração celular.",
      "3ª afirmativa (V): Os versos 20 a 22 ('com ácidos nucleicos em ação, / um legado deixado / ao longo de geração') tratam da transmissão da informação genética (herança biológica).",
      "A sequência correta é V – V – V, alternativa A."
    ],
    "alternativasErradas": {
      "B": "Classifica incorretamente a 1ª afirmativa como falsa.",
      "C": "Classifica incorretamente a 2ª e a 3ª afirmativas como falsas.",
      "D": "Classifica incorretamente a 2ª afirmativa como falsa.",
      "E": "Classifica incorretamente a 1ª e a 3ª afirmativas como falsas."
    }
  },
  "2026_p1_q37": {
    "status": "verificada",
    "ideiaChave": "Identificar marcas do Arcadismo brasileiro no fragmento de Vila Rica (bucolismo, paisagem mineira e mineração) e descartar a visão espiritualizada típica do Barroco.",
    "passos": [
      "Afirmativa I (V): O Arcadismo contrapõe a harmonia da natureza/campo ('regiões benignas', 'perpétua primavera') aos interesses urbanos/cortesãos associados ao Rei e ao Erário.",
      "Afirmativa II (V): Os versos 04 a 07 exaltam a natureza amena e a 'perpétua primavera', característica central do bucolismo (locus amoenus) árcade.",
      "Afirmativa III (V): O poema incorpora elementos concretos da realidade colonial brasileira — as serras e rios de Minas Gerais (versos 13 a 17) e a busca pelo ouro ('metal luzente').",
      "Afirmativa IV (F): O Arcadismo é racionalista e reage justamente contra a visão espiritualizada/religiosa do Barroco; além disso, o trecho épico de Vila Rica não aborda 'os prazeres do amor'.",
      "Estão corretas I, II e III, alternativa D."
    ],
    "alternativasErradas": {
      "A": "Considera apenas IV correta, quando IV atribui ao Arcadismo uma visão espiritualizada alheia ao movimento e ausente no trecho.",
      "B": "Omite a afirmativa III, que trata corretamente da paisagem mineira e da mineração no Arcadismo brasileiro.",
      "C": "Inclui IV (falsa) e omite I e II.",
      "E": "Inclui incorretamente a afirmativa IV."
    }
  },
  "2026_p1_q38_espanhol": {
    "status": "verificada",
    "ideiaChave": "Compreensão de texto em espanhol sobre Geoparques Mundiais da UNESCO: definição jurídica de proteção, estudo da história da Terra e bases da Rede Europeia de Geoparques.",
    "passos": [
      "(F) O texto afirma expressamente que 'Un geoparque no es por definición una figura de protección' (ℓ. 40–41); logo, nem sempre se origina de áreas previamente protegidas por lei.",
      "(V) Os geoparques são 'ventanas al pasado de la Tierra' que mostram processos antigos e atuais (ℓ. 14–16), subsidiando discussões sobre transformações do planeta.",
      "(V) A criação da Rede Europeia de Geoparques (EGN) em 2000 apoiou-se em geoturismo e conservação dos recursos naturais (entre outros pilares) para desenvolver territórios locais.",
      "Sequência correta: F – V – V (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Erra na 1ª afirmativa ao ignorar que um geoparque não é, por definição, uma figura de proteção.",
      "C": "Classifica a 3ª afirmativa como falsa, divergindo do gabarito oficial.",
      "D": "Erra na 1ª e na 3ª afirmativas.",
      "E": "Erra ao negar a 2ª afirmativa sobre a compreensão das transformações da Terra."
    },
    "aviso": "Ponto de atenção: na 3ª afirmativa, o texto menciona quatro elementos na base da Rede Europeia de Geoparques ('La ciencia, la educación, la conservación y el geoturismo'), o que torna impreciso o adjetivo 'dual'. Mesmo assim, a banca considerou a afirmativa verdadeira (gabarito B)."
  },
  "2026_p1_q39_espanhol": {
    "status": "verificada",
    "ideiaChave": "A Rede Mundial de Geoparques funciona como território físico e espaço coletivo de trabalho, intercâmbio e cooperação internacional sem fins lucrativos.",
    "passos": [
      "O texto afirma que 'La Red Global de Geoparques es nuestro lugar de trabajo común', reunindo territórios físicos com reuniões, congressos e grupos de trabalho para trocar experiências.",
      "Assim, os geoparques operam tanto como territórios físicos quanto como espaços simbólicos de discussão e intercâmbio entre diferentes grupos, o que confirma a alternativa E."
    ],
    "alternativasErradas": {
      "A": "O texto afirma que a rede é um quebra-cabeça 'que crece año a año', não sendo estável nem limitada fixamente a 169 territórios.",
      "B": "A ordem cronológica é inversa: a Rede Europeia (EGN) surgiu em 2000 e serviu de base para fundar a Rede Mundial (GGN) em 2004.",
      "C": "Restringe indevidamente ('exclusivamente') os temas da rede, que também incluem comunicação, riscos geológicos, ciência e cultura.",
      "D": "A GGN é explicitamente definida como 'una asociación sin ánimo de lucro', inexistindo conglomerados financeiros ou acionistas."
    }
  },
  "2026_p1_q40_espanhol": {
    "status": "verificada",
    "ideiaChave": "Analisar precisão lexical ('holístico', 'aúnan'/'compaginan', 'de abajo a arriba') e classificação sintática da correlação aditiva 'no solo... sino que también'.",
    "passos": [
      "Afirmativa I (F): 'Holístico' remete à visão integral e unificada ('áreas geográficas únicas y unificadas'), exatamente o oposto de 'áreas segmentadas'.",
      "Afirmativa II (V): No contexto, 'aúnan' (unem/combinam) pode ser substituído por 'compaginan' (conciliam/harmonizam) mantendo o sentido de integrar o patrimônio geológico ao legado natural e cultural.",
      "Afirmativa III (F): A expressão 'de abajo a arriba' (de baixo para cima) destaca o protagonismo dos agentes e comunidades LOCAIS, e não da alta cúpula de gestão.",
      "Afirmativa IV (F): A estrutura 'no solo... sino que también' é uma coordenação copulativa/aditiva formada por nexo correlativo composto (e não explicativa nem nexo simples).",
      "Apenas a afirmativa II está correta, alternativa B."
    ],
    "alternativasErradas": {
      "A": "Considera I correta, invertendo o sentido de 'holístico'.",
      "C": "Considera I e III corretas, ambas opostas ao sentido do texto.",
      "D": "Inclui IV, que classifica incorretamente a estrutura correlativa aditiva como explicativa de nexo simples.",
      "E": "Seleciona III e IV, ambas falsas."
    }
  },
  "2026_p1_q38_ingles": {
    "status": "verificada",
    "ideiaChave": "Verificar no texto em inglês as informações específicas sobre a localização, a geomorfologia, as regras de visitação e o artesanato no Geoparque Caçapava.",
    "passos": [
      "Afirmativa I (V): O texto informa que os dois geoparques ficam próximos ('only a two-hour drive apart from each other').",
      "Afirmativa II (V): Destaca a singularidade geomorfológica e as formações rochosas de 500 milhões de anos pelas quais Caçapava do Sul é famosa ('for which the park is famous').",
      "Afirmativa III (F): O texto explica que muitas trilhas não são demarcadas e ficam em propriedades privadas, exigindo guia — e ressalta que, nisso, geoparques são DIFERENTES de parques nacionais ('Geoparks are different from national parks').",
      "Afirmativa IV (V): Relata que a Dra. Elisângela Lopes da Silva conectou o parque aos artistas locais por meio da loja cooperativa e ateliê Com Arte Atelier ('managed to bridge the gap between the park and local artists with a co-op shop and atelier').",
      "Estão corretas apenas I, II e IV, alternativa E."
    ],
    "alternativasErradas": {
      "A": "Omite II e IV, ambas comprovadas pelo texto.",
      "B": "Omite a afirmativa IV sobre o Com Arte Atelier.",
      "C": "Inclui III (falsa) e omite I e IV.",
      "D": "Inclui III (falsa) e omite I e II."
    }
  },
  "2026_p1_q39_ingles": {
    "status": "verificada",
    "ideiaChave": "Localizar no texto em inglês o papel da certificação UNESCO junto ao CAPPA na permanência dos fósseis na comunidade da Quarta Colônia.",
    "passos": [
      "No penúltimo bloco do texto, lê-se: 'The group's formation, together with the Unesco imprimatur, helps ensure that any fossils found within the park's territories can remain within the community.'",
      "Essa afirmação corresponde diretamente à alternativa C."
    ],
    "alternativasErradas": {
      "A": "Contradiz o texto: cientistas descobriram espécies anteriormente desconhecidas no local ('previously unknown species').",
      "B": "Contradiz o texto: Flávio Pretto afirma haver registros de alguns dos dinossauros mais antigos do mundo ('oldest dinosaurs in the world').",
      "D": "O texto diz que os visitantes têm idades variadas, de 3 a 83 anos ('ranging from three to 83 years old', 'of all ages'), e não que são em sua maioria adultos e idosos.",
      "E": "O texto afirma explicitamente que a grande descoberta recente NÃO foi feita por paleontólogos, mas por um agricultor e um carpinteiro ('wasn't unearthed by paleontologists. It was found by a farmer. A farmer and a carpenter.')."
    }
  },
  "2026_p1_q40_ingles": {
    "status": "verificada",
    "ideiaChave": "Analisar a referência contextual dos adjetivos/particípios 'unmarked', 'unknown' e 'undiscovered' e sua formação morfológica em inglês.",
    "passos": [
      "1ª afirmativa (V): Na linha 64 ('previously unknown species') e na linha 92 ('a previously undiscovered dinosaur species'), ambos os termos modificam espécies de dinossauros.",
      "2ª afirmativa (F): Na linha 31 ('Many of the trails remain unmarked'), o termo 'unmarked' modifica as trilhas ('trails'), e não tribos indígenas e quilombos.",
      "3ª afirmativa (V): Todas as três palavras compartilham o prefixo de negação 'un-', e duas delas ('un-mark-ed' e 'un-discover-ed') são formadas pelo acréscimo de prefixo e sufixo regular '-ed' (enquanto 'unknown' combina 'un-' com o particípio irregular 'known').",
      "A sequência correta é V – F – V, alternativa B."
    ],
    "alternativasErradas": {
      "A": "Classifica incorretamente a 2ª afirmativa como verdadeira.",
      "C": "Classifica incorretamente a 1ª afirmativa como falsa.",
      "D": "Inverte o julgamento das três afirmativas.",
      "E": "Classifica incorretamente a 2ª como verdadeira e a 3ª como falsa."
    }
  },
  "2026_p2_q01": {
    "status": "verificada",
    "ideiaChave": "Relacionar a queda do preço dos livros após a prensa de Gutenberg com cálculos proporcionais de horas de trabalho e com o contexto histórico da alfabetização na Europa moderna.",
    "passos": [
      "Calculamos o valor da hora trabalhada: um salário mensal corresponde a 30 dias × 10 horas = 300 horas para 1.000 unidades de valor.",
      "Afirmativa 1 (V): Antes da prensa de tipos móveis (século XIV), os livros eram manuscritos em produção artesanal/manufatureira restrita a poucos; custando 6.000 unidades, equivaliam a 6.000 ÷ 1.000 = 6 meses de trabalho.",
      "Afirmativa 2 (V): Com a prensa de Gutenberg (séculos XV e XVI), o livro passou a custar 200 unidades, o que equivale a 200 ÷ 1.000 = 0,2 mês = 0,2 × 300 = 60 horas de trabalho, favorecendo a difusão científica.",
      "Afirmativa 3 (F): Embora 8,33 unidades no século XVII seja menos de 1% de 6.000 (≈ 0,14%), a alfabetização em massa na Europa não ocorreu na Idade Moderna (séc. XVII), mas apenas a partir dos séculos XIX e XX, com a expansão do ensino público obrigatório.",
      "Logo, a sequência correta é V – V – F (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Considera verdadeira a 3ª afirmativa, mas não houve alfabetização em massa na Europa no século XVII.",
      "B": "Erra ao classificar a 2ª como falsa (200 unidades equivalem exatamente a 60 horas) e a 3ª como verdadeira.",
      "C": "Erra em todas as três classificações: a 1ª e a 2ª são verdadeiras e a 3ª é falsa.",
      "D": "Classifica erroneamente a 1ª afirmativa como falsa, embora 6.000 unidades correspondam exatamente a 6 salários mensais."
    }
  },
  "2026_p2_q02": {
    "status": "verificada",
    "ideiaChave": "Identificar as funções ecológicas, características abióticas e adaptações radiculares aéreas típicas das plantas de manguezal.",
    "passos": [
      "Afirmativa 1 (V): Os manguezais atuam como barreira natural de proteção costeira contra erosão, ressacas e enchentes, além de serem grandes sumidouros de carbono (estocando CO2 na biomassa e no sedimento).",
      "Afirmativa 2 (V): Trata-se de um ecossistema de transição (ecótono) entre o ambiente terrestre e o marinho, com solo lodoso, salobro e pobre em oxigênio (hipóxico/anóxico).",
      "Afirmativa 3 (F): As raízes-escora (rizóforos, para sustentação no solo instável) e as raízes respiratórias (pneumatóforos, para captação de O2 do ar) são raízes aéreas, e não subterrâneas.",
      "Logo, a sequência correta é V – V – F (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Classifica a 3ª afirmativa como verdadeira, mas raízes-escora e pneumatóforos são raízes aéreas, não subterrâneas.",
      "B": "Inverte completamente os valores lógicos das três afirmativas.",
      "D": "Classifica erroneamente a 2ª afirmativa como falsa, ignorando que o manguezal é zona de transição com solo lodoso e pouco oxigenado.",
      "E": "Classifica erroneamente a 1ª afirmativa como falsa, desconsiderando a proteção costeira e a retenção de carbono pelo manguezal."
    }
  },
  "2026_p2_q03": {
    "status": "verificada",
    "ideiaChave": "Compreender o argumento central do texto sobre a perseguição histórica aos livros e o sentido da citação de Irene Vallejo.",
    "passos": [
      "O texto mostra que, ao longo da história, livros foram amados e também destruídos por motivos religiosos ou políticos (Inquisição, nazismo, Guerra da Bósnia, Biblioteca de Alexandria).",
      "Para sintetizar o impacto dessas destruições, o texto cita Irene Vallejo: 'O genocídio atinge também as letras, porque nelas sobrevivem uma cultura e uma memória'.",
      "Assim, a alternativa E parafraseia fielmente a citação ao afirmar que o 'genocídio' mencionado refere-se à destruição de obras, ocasionando perda de cultura e memória."
    ],
    "alternativasErradas": {
      "A": "Os pares antônimos opõem sentimentos, consequências e facilidades/dificuldades ligadas aos livros, e não 'tipos de livros'.",
      "B": "O texto afirma que a invenção de Gutenberg ampliou a circulação de livros e também a caçada a eles, sem abordar 'diferentes movimentos culturais e sociais'.",
      "C": "O texto indica perseguições por razões religiosas ou políticas (frequentemente promovidas pelos próprios governantes/regimes), não para diminuir o poderio dos governantes.",
      "D": "O texto diz que nunca foi tão fácil e tão difícil acompanhar o avanço da civilização, mas não afirma que a publicação digital impede esse avanço."
    }
  },
  "2026_p2_q04": {
    "status": "verificada",
    "ideiaChave": "Analisar a voz verbal, a estrutura (simples ou composta) e o sujeito/agente das formas verbais no texto.",
    "passos": [
      "No trecho 'quando o comandante árabe Amr ibn al-As teria liquidado os livros restantes', a forma 'teria liquidado' é um tempo composto (futuro do pretérito composto do indicativo, formado por auxiliar + particípio).",
      "A construção está na voz ativa, e o agente da ação de liquidar os livros é o sujeito 'o comandante árabe Amr ibn al-As'.",
      "Portanto, a alternativa D está correta."
    ],
    "alternativasErradas": {
      "A": "Em 'como se sabe', o pronome 'se' não é o agente do verbo, mas marca de indeterminação/apassivação.",
      "B": "Em 'estima-se que...', a construção está na voz passiva sintética (com sujeito oracional), sem agente elíptico 'uma pessoa'.",
      "C": "Em 'os nazistas tenham queimado obras', a forma composta está na voz ativa (e não na passiva).",
      "E": "Em 'publica-se um novo título', a frase está na voz passiva sintética, e 'um novo título' é o sujeito paciente, não o agente."
    }
  },
  "2026_p2_q05": {
    "status": "verificada",
    "ideiaChave": "Reconhecer classes de palavras e funções semântico-sintáticas de advérbios, adjetivos classificadores e numerais no sintagma nominal.",
    "passos": [
      "Afirmativa I (correta): Em 'outros ataques mais recentes', 'mais' é um advérbio de intensidade que modifica e intensifica o adjetivo 'recentes'.",
      "Afirmativa II (correta): Em 'o comandante árabe', 'árabe' é um adjetivo relacional/pátrio que funciona como classificador (especificador de subcategoria/origem) do substantivo 'comandante'.",
      "Afirmativa III (incorreta): Em 'um novo título', 'novo' é adjunto adnominal anteposto com valor de 'outro/mais um', e não predicador.",
      "Afirmativa IV (incorreta): Em 'a cada meio minuto', 'meio' é um numeral fracionário (quantificador), e não um adjetivo classificador.",
      "Logo, apenas I e II estão corretas (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Inclui a afirmativa III (incorreta) e omite a II (correta).",
      "C": "Inclui a afirmativa IV ('meio' é numeral fracionário, não adjetivo classificador) e omite a II.",
      "D": "Inclui a afirmativa IV (incorreta) e omite a I (correta).",
      "E": "Seleciona justamente as duas afirmativas incorretas (III e IV)."
    }
  },
  "2026_p2_q06": {
    "status": "verificada",
    "ideiaChave": "Interpretar a analogia entre a Alegoria da Caverna de Platão, a superficialidade das redes sociais e a leitura aprofundada de livros.",
    "passos": [
      "Afirmativa 1 (V): O texto contrasta o fluxo rápido e fragmentado das redes sociais (sombras) com a leitura de livros densos, que exige concentração, tempo e engajamento reflexivo para seguir um pensamento coerente e estruturado.",
      "Afirmativa 2 (F): A 'libertação da caverna' no texto opõe-se ao mero consumo massivo de dados em redes sociais; consiste em desviar o olhar das sombras e aprofundar-se na reflexão.",
      "Afirmativa 3 (F): O texto defende exatamente que o livro é um antídoto à superficialidade e meio de pensamento crítico, papel que as redes sociais — projetadas para reação imediata — não cumprem.",
      "Logo, a sequência correta é V – F – F (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Inverte exatamente os valores lógicos das três afirmativas.",
      "C": "Classifica erroneamente a 1ª como falsa e a 2ª como verdadeira.",
      "D": "Classifica erroneamente a 3ª como verdadeira, contrariando a tese central do texto.",
      "E": "Classifica a 1ª como falsa e a 3ª como verdadeira, invertendo o argumento do texto."
    }
  },
  "2026_p2_q07": {
    "status": "verificada",
    "ideiaChave": "Aplicar a definição de pressão mecânica (P = F / A) identificando corretamente a área efetiva de contato entre dois sólidos.",
    "passos": [
      "A pressão exercida por um corpo sólido sobre outro é dada pela razão entre a força normal aplicada (F) e a área efetiva de contato (A_contato): P = F / A_contato.",
      "A força normal exercida pela prancha de madeira em repouso sobre a folha de papel corresponde ao seu peso: F = m·g.",
      "Como a prancha cobre totalmente a folha de papel (que tem espessura h e área A/2, menor que a área A da face da prancha), toda a força peso da prancha se distribui apenas sobre a área da folha: A_contato = A/2.",
      "Substituindo na fórmula: P = (m·g) / (A/2) = 2mg/A (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Usa a expressão da pressão hidrostática (dgh), inadequada para um sólido rígido apoiado sobre a folha.",
      "B": "Expressa energia potencial gravitacional (mgh), e não pressão.",
      "C": "Divide o peso pela área total da prancha (A) em vez da área efetiva de contato com a folha (A/2).",
      "E": "Combina incorretamente grandezas sem consistência dimensional para pressão."
    }
  },
  "2026_p2_q08": {
    "status": "anulada",
    "aviso": "Esta questão foi oficialmente anulada pela UFSM. Por isso, não há alternativa correta definida."
  },
  "2026_p2_q09": {
    "status": "verificada",
    "ideiaChave": "Contextualizar a Enciclopédia de Diderot e d'Alembert no Iluminismo do século XVIII e sua relação com a ascensão burguesa e a crítica ao Antigo Regime.",
    "passos": [
      "A Enciclopédia (século XVIII) foi o grande projeto editorial do Iluminismo, valorizando a razão, a ciência e o conhecimento técnico em oposição aos dogmas da Igreja e ao absolutismo monárquico.",
      "Seu contexto histórico envolvia a expansão comercial e manufatureira/industrial europeia e o crescente descontentamento da burguesia diante do poder secular (monarquia absolutista) e espiritual (Igreja).",
      "A circulação dessas ideias racionalistas e críticas contribuiu para fundamentar as revoluções burguesas, como a Revolução Francesa.",
      "Portanto, a alternativa B está correta."
    ],
    "alternativasErradas": {
      "A": "A figura radiante no frontispício representa a Verdade desvelada pela Razão e pela Filosofia, não um anjo da Igreja nem conhecimentos de revelação divina.",
      "C": "A Enciclopédia não possuía 'teor religioso'; ao contrário, tinha caráter laico e racionalista.",
      "D": "Embora censurada/incluída no Index, era uma obra cara e restrita às elites letradas e burguesas, não alcançando as camadas mais baixas.",
      "E": "A Ilustração fundamentou movimentos revolucionários/reformistas contra o Antigo Regime, e não movimentos reacionários."
    }
  },
  "2026_p2_q10": {
    "status": "verificada",
    "ideiaChave": "Compreender o funcionamento das células galvânicas (pilhas), a definição de ânodo/cátodo e o significado do potencial padrão de redução.",
    "passos": [
      "Afirmativa 1 (V): Na célula galvânica (pilha), uma reação de oxirredução espontânea converte energia química em energia elétrica, gerando corrente elétrica.",
      "Afirmativa 2 (F): O eletrodo onde ocorre a oxidação é denominado ânodo; no cátodo ocorre a redução.",
      "Afirmativa 3 (V): Quanto mais positivo for o potencial padrão de redução (E°red) de um par redox, maior a sua tendência de sofrer redução (ganhar elétrons), atuando portanto como agente oxidante.",
      "Logo, a sequência correta é V – F – V (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Classifica erroneamente a 3ª afirmativa como falsa, ignorando que maior E°red implica maior força como agente oxidante.",
      "C": "Inverte completamente os valores lógicos das três afirmativas.",
      "D": "Classifica erroneamente a 1ª afirmativa como falsa, pois a reação em uma célula galvânica é espontânea.",
      "E": "Troca os valores da 2ª (oxidação ocorre no ânodo) e da 3ª (verdadeira)."
    }
  },
  "2026_p2_q11": {
    "status": "verificada",
    "ideiaChave": "Relacionar o debate estético-político retratado em As ilusões perdidas, de Balzac, à Restauração Bourbon e à consolidação da sociedade burguesa na França do século XIX.",
    "passos": [
      "Afirmativa 1 (V): O romance retrata a França da Restauração Monárquica (dinastia Bourbon, 1814–1830), quando parte dos primeiros românticos era politicamente monarquista e os liberais defendiam o classicismo.",
      "Afirmativa 2 (V): O próprio excerto destaca esse paradoxo ('capricho singular'): monarquistas (politicamente conservadores) defendiam liberdade literária contra regras rígidas, enquanto liberais (politicamente defensores da liberdade) exigiam o rigor das regras clássicas.",
      "Afirmativa 3 (V): Tanto o tempo narrado quanto o período de publicação (1837–1843, sob a Monarquia de Julho) refletem a ascensão e o triunfo da burguesia sobre a antiga aristocracia, eixo central de A comédia humana.",
      "Logo, a sequência correta é V – V – V (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Classifica erroneamente a 2ª e a 3ª afirmativas como falsas.",
      "B": "Classifica erroneamente a 2ª afirmativa como falsa, desconsiderando a contradição explicitada no texto.",
      "C": "Classifica erroneamente a 1ª e a 3ª afirmativas como falsas.",
      "D": "Classifica erroneamente a 1ª afirmativa como falsa, ignorando o contexto da Restauração Bourbon."
    }
  },
  "2026_p2_q12": {
    "status": "verificada",
    "ideiaChave": "Interpretar o mapa de fluxos e saldos migratórios do Censo 2022 (IBGE) e distinguir os conceitos de migração de retorno e migração pendular.",
    "passos": [
      "Afirmativa 1 (V): O mapa do Censo 2022 evidencia que São Paulo concentra o maior volume e a maior intensidade de setas (fluxos de entrada e saída), mantendo-se como o principal centro/polo migratório do país.",
      "Afirmativa 2 (V): Conforme o Censo 2022, São Paulo apresentou saldo migratório negativo, explicado em grande parte pelo movimento de retorno de migrantes para estados do Nordeste, como Bahia, Pernambuco e Ceará (evidenciado pelas setas saindo de SP para esses estados).",
      "Afirmativa 3 (F): Migração pendular refere-se ao deslocamento diário entre residência e trabalho/estudo (ida e volta no mesmo dia). Em Vidas Secas, a família de Fabiano realiza migração de retirantes/sazonal fugindo da seca no sertão.",
      "Logo, a sequência correta é V – V – F (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Classifica erroneamente a 1ª afirmativa como falsa, apesar da concentração de fluxos em São Paulo no mapa.",
      "C": "Erra ao negar o saldo negativo de São Paulo (2ª) e ao classificar o deslocamento em Vidas Secas como migração pendular (3ª).",
      "D": "Classifica erroneamente a 3ª afirmativa como verdadeira, confundindo migração sazonal/retirante com migração pendular.",
      "E": "Inverte o valor lógico das três afirmativas."
    }
  },
  "2026_p2_q13": {
    "status": "verificada",
    "ideiaChave": "Associar a Primeira Revolução Industrial ao desenvolvimento da máquina a vapor aplicada aos transportes ferroviário e marítimo.",
    "passos": [
      "A obra A Volta ao Mundo em 80 Dias (1872) se insere no contexto da expansão das ferrovias e dos navios impulsionados pela tecnologia consolidada desde a Primeira Revolução Industrial.",
      "A principal fonte de propulsão mecânica nos transportes da Primeira Revolução Industrial foi o motor (máquina) a vapor, movido a carvão mineral.",
      "Portanto, a alternativa E está correta."
    ],
    "alternativasErradas": {
      "A": "Motores de biocombustão não existiam na Primeira Revolução Industrial.",
      "B": "Motores a combustão interna (derivados de petróleo) caracterizam a Segunda Revolução Industrial.",
      "C": "A eletricidade e motores elétricos em larga escala pertencem à Segunda Revolução Industrial.",
      "D": "A energia nuclear surgiu apenas em meados do século XX (Terceira Revolução Industrial)."
    }
  },
  "2026_p2_q14": {
    "status": "verificada",
    "ideiaChave": "Diferenciar os princípios estéticos do Concretismo, do Neoconcretismo e da Arte Conceitual no Brasil a partir da década de 1950.",
    "passos": [
      "Afirmativa I (incorreta): A poesia concreta rompeu radicalmente com o verso tradicional, as estrofes convencionais e a sintaxe linear, explorando o espaço gráfico e a visualidade da palavra.",
      "Afirmativa II (correta): O neoconcretismo brasileiro (como em Livro da criação, de Lygia Pape) valorizou a linguagem visual/dinâmica, a sensorialidade e a participação ativa e subjetiva do espectador/leitor.",
      "Afirmativa III (correta): Em 1952, formaram-se em São Paulo o Grupo Ruptura (liderado por Waldemar Cordeiro) nas artes visuais e o Grupo Noigandres (Décio Pignatari, Augusto e Haroldo de Campos) na poesia concreta.",
      "Afirmativa IV (incorreta): Na arte conceitual, o interesse principal é a ideia/conceito e a reflexão crítica, e não a simples exploração de suportes materiais em si.",
      "Logo, apenas II e III estão corretas (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Omite a afirmativa III, que descreve corretamente a origem dos grupos Ruptura e Noigandres em 1952.",
      "B": "Seleciona justamente as duas afirmativas incorretas (I e IV).",
      "D": "Inclui a afirmativa I, que contradiz a ruptura formal da poesia concreta com versos e estrofes convencionais.",
      "E": "Inclui as incorretas I e IV e omite a correta II."
    }
  },
  "2026_p2_q15": {
    "status": "verificada",
    "ideiaChave": "Calcular probabilidades de união, condicional e interseção a partir de uma tabela de contingência com 600 alunos.",
    "passos": [
      "Calculamos os totais da tabela (total geral = 600): 1º Ano = 120 + 30 + 100 = 250; 2º Ano = 80 + 20 + 50 = 150; 3º Ano = 120 + 40 + 40 = 200. Por gênero: Épico = 320; Lírico = 90; Dramático = 190.",
      "Afirmativa 1 (V): P(1º ano ∪ Dramático) = (250 + 190 − 100) / 600 = 340 / 600 = 17/30.",
      "Afirmativa 2 (V): P(2º ano | Épico) = 80 / 320 = 1/4.",
      "Afirmativa 3 (F): P(Lírico ∩ 3º ano) = 40 / 600 = 1/15, e não 2/3.",
      "Logo, a sequência correta é V – V – F (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Classifica a 3ª afirmativa como verdadeira, mas 40/600 = 1/15 ≠ 2/3.",
      "B": "Erra nas classificações da 2ª (verdadeira) e da 3ª (falsa).",
      "C": "Inverte completamente os valores lógicos das três afirmativas.",
      "E": "Classifica erroneamente a 1ª afirmativa como falsa, embora (250 + 190 − 100)/600 = 17/30."
    }
  },
  "2026_p2_q16": {
    "status": "verificada",
    "ideiaChave": "Compreender a dependência entre a pressão externa aplicada sobre um líquido e a sua temperatura de ebulição.",
    "passos": [
      "A ebulição de um líquido ocorre quando sua pressão máxima de vapor se iguala à pressão externa exercida sobre sua superfície.",
      "Ao aumentar a pressão no interior do digestor para 8 atm (acima de 1 atm), a água precisa atingir uma temperatura superior a 100 ºC para entrar em ebulição, permanecendo líquida até 165 ºC.",
      "Portanto, o fenômeno ilustra que a temperatura de ebulição da água líquida depende da pressão exercida sobre ela (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "A manutenção no estado líquido acima de 100 ºC não decorre de aumento de viscosidade.",
      "B": "Não é causada por variação do calor específico da água com a pressão.",
      "D": "O calor latente de vaporização não explica o aumento do ponto de ebulição com a pressão.",
      "E": "O enunciado trata da permanência no estado líquido acima de 100 ºC (ebulição), e não da temperatura de fusão (0 ºC)."
    }
  },
  "2026_p2_q17": {
    "status": "verificada",
    "ideiaChave": "Aplicar relações estequiométricas em massa e volume molar nas CNTP à reação de combustão completa do butano (C4H10).",
    "passos": [
      "Pela equação balanceada (2 C4H10 → 8 CO2), cada 1 mol de C4H10 (M = 58 g/mol) gera 4 mol de CO2 (M = 44 g/mol; Vm na CNTP = 22,4 L/mol).",
      "Para 10 livros físicos, consomem-se 10 × 14 g = 140 g de C4H10, o que equivale a n(C4H10) = 140 / 58 ≈ 2,414 mol.",
      "A quantidade de CO2 emitida por 10 livros é n(CO2) = 4 × 2,414 ≈ 9,655 mol.",
      "Afirmativa 1 (F): A massa de CO2 para 10 livros é 9,655 × 44 ≈ 424,8 g (muito acima de 140 g).",
      "Afirmativa 2 (F): O volume de CO2 para 10 livros nas CNTP é 9,655 × 22,4 ≈ 216,3 L (21,5 L corresponderia a apenas 1 livro).",
      "Afirmativa 3 (V): Para 100 livros (10 vezes mais que 10 livros), a massa de CO2 é 10 × 424,8 g ≈ 4.248 g ≈ 4,2 kg.",
      "Logo, a sequência correta é F – F – V (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Classifica erroneamente a 1ª afirmativa como verdadeira (140 g é a massa de butano queimado, não de CO2 produzido).",
      "C": "Erra na 2ª (o volume para 10 livros é ≈ 216 L, não 21,5 L) e na 3ª (que é verdadeira).",
      "D": "Classifica erroneamente a 2ª afirmativa como verdadeira por erro de um fator de 10.",
      "E": "Inverte completamente os valores lógicos das três afirmativas."
    }
  },
  "2026_p2_q18": {
    "status": "verificada",
    "ideiaChave": "Balancear uma reação redox e aplicar o cálculo de titulação de retorno (contra-titulação) para determinar a quantidade de reagente consumida.",
    "passos": [
      "Balanceando a reação redox entre KMnO4 (Mn+7 → Mn+2, ganha 5 e⁻) e H2C2O4 (2 C+3 → 2 C+4, perde 2 e⁻): 2 KMnO4 + 5 H2C2O4 + 3 H2SO4 → 2 MnSO4 + K2SO4 + 10 CO2 + 8 H2O. A proporção molar é 2 KMnO4 : 5 H2C2O4.",
      "Calculamos os mols iniciais de KMnO4 adicionados: n_inicial = 0,030 L × 10 mol/L = 0,30 mol.",
      "Calculamos os mols de H2C2O4 gastos na titulação do excesso: n(H2C2O4) = 0,010 L × 25 mol/L = 0,25 mol.",
      "Pela estequiometria (2:5), o excesso de KMnO4 que reagiu com o ácido oxálico foi: n_excesso = (2/5) × 0,25 = 0,10 mol.",
      "Logo, a quantidade de KMnO4 consumida pela polpa da celulose foi: n_consumido = 0,30 − 0,10 = 0,20 mol (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Resulta de erro na proporção estequiométrica ou na subtração dos mols.",
      "B": "Corresponde aos 0,10 mol de KMnO4 em excesso (titulados pelo ácido oxálico), e não aos consumidos pela polpa.",
      "D": "Corresponde à quantidade de mols de H2C2O4 (0,25 mol) usada na titulação.",
      "E": "Corresponde à quantidade total inicial de KMnO4 adicionada (0,30 mol), sem descontar o excesso."
    }
  },
  "2026_p2_q19": {
    "status": "verificada",
    "ideiaChave": "Reconhecer a viscosidade como a propriedade física que mede a resistência de um fluido ao escoamento.",
    "passos": [
      "A viscosidade está relacionada ao atrito interno entre as camadas de um fluido, determinando sua maior ou menor resistência ao escoamento.",
      "Consequentemente, líquidos menos viscosos escoam e se espalham mais rapidamente sobre uma superfície plana, enquanto líquidos mais viscosos se espalham mais lentamente.",
      "Portanto, a alternativa B descreve corretamente o efeito da viscosidade."
    ],
    "alternativasErradas": {
      "A": "A taxa de evaporação relaciona-se à volatilidade e à pressão de vapor, não sendo definida pela viscosidade.",
      "C": "A passagem do estado líquido para o sólido é a solidificação (mudança de fase), não um efeito direto da viscosidade.",
      "D": "A sustentação de pequenos objetos e insetos sobre a superfície livre decorre da tensão superficial.",
      "E": "A elevação de líquidos em tubos estreitos é o fenômeno da capilaridade (adesão/coesão e tensão superficial)."
    }
  },
  "2026_p2_q20": {
    "status": "verificada",
    "ideiaChave": "Identificar características gerais dos insetos (nutrição heterotrófica, corpo segmentado, exoesqueleto e três pares de pernas) e seus tipos de desenvolvimento pós-embrionário.",
    "passos": [
      "Afirmativa 1 (V): Traças, cupins e baratas são animais, logo organismos heterotróficos que obtêm nutrientes a partir de moléculas orgânicas do meio externo.",
      "Afirmativa 2 (F): Embora as traças-de-livro (Zygentoma/Thysanura) sejam ametábolas, cupins e baratas (Blattodea) são hemimetábolos (apresentam metamorfose incompleta, passando pelo estágio de ninfa).",
      "Afirmativa 3 (V): Todos pertencem ao filo Arthropoda, classe Insecta, caracterizada por corpo segmentado (cabeça, tórax e abdome), exoesqueleto quitinoso e três pares de pernas (hexápodes).",
      "Logo, a sequência correta é V – F – V (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Classifica erroneamente a 2ª como verdadeira e a 3ª como falsa.",
      "B": "Classifica erroneamente a 1ª afirmativa como falsa, pois todos os animais são heterotróficos.",
      "D": "Classifica erroneamente a 2ª afirmativa como verdadeira, ignorando que cupins e baratas são hemimetábolos.",
      "E": "Inverte completamente os valores lógicos das três afirmativas."
    }
  },
  "2026_p2_q21": {
    "status": "verificada",
    "ideiaChave": "Reconhecer a importância da nomenclatura binomial proposta por Lineu para a identificação universal, conservação das espécies e segurança sanitária.",
    "passos": [
      "Afirmativa I (correta): Na charge, os insetos ironizam os 'nomes esquisitos' atribuídos por biólogos, referindo-se aos nomes científicos que conferem identidade única às espécies.",
      "Afirmativa II (correta): Descrever, identificar e nomear cientificamente as espécies é a base para conhecer a biodiversidade e planejar sua conservação.",
      "Afirmativa III (correta): A nomenclatura binomial em latim garante comunicação científica clara e universal, evitando ambiguidades dos nomes populares regionais.",
      "Afirmativa IV (correta): Identificar com precisão espécies (como plantas tóxicas, animais peçonhentos ou vetores) previne acidentes e orienta tratamentos médicos e veterinários.",
      "Logo, todas as afirmativas (I, II, III e IV) estão corretas (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Omite as afirmativas III e IV, que também são corretas.",
      "B": "Omite as afirmativas II e IV, que também são corretas.",
      "C": "Omite as afirmativas I e III, que também são corretas.",
      "D": "Omite as afirmativas I e II, que também são corretas."
    }
  },
  "2026_p2_q22": {
    "status": "verificada",
    "ideiaChave": "Definir calor corretamente como energia térmica em trânsito devido à diferença de temperatura, que cessa espontaneamente no equilíbrio térmico.",
    "passos": [
      "No paradigma científico atual da Termodinâmica, calor não é uma substância nem uma propriedade armazenada nos corpos, mas sim energia em transferência entre corpos com temperaturas diferentes.",
      "Espontaneamente, o calor flui do corpo de maior temperatura para o de menor temperatura até que ambos atinjam a mesma temperatura (equilíbrio térmico), momento em que a transferência líquida espontânea cessa.",
      "Portanto, a alternativa A está correta."
    ],
    "alternativasErradas": {
      "B": "Trata o calor como algo contido no corpo ('tem mais calor'); o correto seria dizer que possui maior energia interna.",
      "C": "Repete o erro conceitual de atribuir 'calor' como propriedade armazenada em um corpo.",
      "D": "Corpos à mesma temperatura podem ter energias internas diferentes (por exemplo, devido a massas ou naturezas distintas).",
      "E": "O termo 'exclusivamente' torna a frase falsa: espontaneamente vai do mais quente ao mais frio, mas com realização de trabalho externo (como em refrigeradores) o calor pode ser transferido do mais frio para o mais quente."
    }
  },
  "2026_p2_q23": {
    "status": "verificada",
    "ideiaChave": "Usar semelhança de triângulos e área de trapézio (ou razão de áreas em triângulos semelhantes) para calcular a região sombreada na capa do Livro 3.",
    "passos": [
      "Cada livro tem base 21 cm e altura 30 cm. Os três livros juntos formam um retângulo de base AC = 3 × 21 = 63 cm e altura CD = 30 cm.",
      "Como BD = 10 cm, a altura do triângulo retângulo ABC no lado direito é BC = 30 − 10 = 20 cm.",
      "Na divisa entre o Livro 2 e o Livro 3 (distância 42 cm do ponto A), a altura y da região cinza é obtida por semelhança de triângulos: y / 42 = 20 / 63 ⇒ y = (2/3) × 20 = 40/3 cm.",
      "A região cinza no Livro 3 é um trapézio retângulo de bases 20 cm e 40/3 cm e largura (altura) 21 cm: Área = [(20 + 40/3) × 21] / 2 = [(100/3) × 21] / 2 = (100 × 7) / 2 = 350 cm².",
      "Portanto, a resposta correta é 350 cm² (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Corresponde à área cinza da capa do Livro 2 (210 cm²), e não do Livro 3.",
      "B": "Resulta de erro no cálculo das bases do trapézio ou da altura BC.",
      "C": "Resulta de aproximação ou erro aritmético no cálculo da área.",
      "E": "Equivale ao produto 20 × 21 (área de um retângulo completo de altura 20 cm), sem descontar a parte branca acima da diagonal."
    }
  },
  "2026_p2_q24": {
    "status": "verificada",
    "ideiaChave": "Somar os valores de funções trigonométricas periódicas (seno e cosseno) ao longo de um ciclo completo de quatro trimestres.",
    "passos": [
      "Um ano possui 4 trimestres (t = 1, 2, 3 e 4). Para esses valores, o argumento (π/2)(t − 1) assume respectivamente 0, π/2, π e 3π/2.",
      "Calculamos os cossenos: cos(0) = 1, cos(π/2) = 0, cos(π) = −1, cos(3π/2) = 0. A soma dos termos com cosseno nos 4 trimestres é 200 × (1 + 0 − 1 + 0) = 0.",
      "Calculamos os senos: sen(0) = 0, sen(π/2) = 1, sen(π) = 0, sen(3π/2) = −1. A soma dos termos com seno nos 4 trimestres é 200 × (0 + 1 + 0 − 1) = 0.",
      "Logo, o total anual de didáticos é 4 × 500 = 2.000 (milhares) e o de não didáticos é 4 × 600 = 2.400 (milhares).",
      "Somando os dois grupos: 2.000 + 2.400 = 4.400 milhares de livros (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Soma apenas os termos constantes de um único trimestre (500 + 600 = 1.100).",
      "B": "Corresponde ao total de vendas apenas do 1º trimestre (V1(1) + V2(1) = 700 + 600 = 1.300).",
      "C": "Resulta de somar apenas os dois primeiros trimestres (t = 1 e t = 2: 1.300 + 1.300 = 2.600) ou de erro aritmético na soma dos termos.",
      "D": "Resulta de somar apenas três trimestres ou de erro no cancelamento dos termos trigonométricos."
    }
  },
  "2026_p2_q25": {
    "status": "verificada",
    "ideiaChave": "Analisar a circulação global de mangás e animes sob a ótica da globalização, convergência midiática, cadeias produtivas internacionais e hibridismo cultural.",
    "passos": [
      "Afirmativa I (correta): Mangás integram um ecossistema de convergência midiática (animes, jogos, músicas, cosplays) impulsionado pelas tecnologias digitais.",
      "Afirmativa II (incorreta): Hibridismo cultural consiste na mistura e ressignificação de elementos de diferentes culturas, e não na retirada completa de traços japoneses para substituição por elementos brasileiros.",
      "Afirmativa III (correta): A globalização facilitou a difusão mundial de mangás e animes como fenômeno cultural de alcance global.",
      "Afirmativa IV (correta): Empresas globais de mídia e entretenimento atuam na distribuição e capitalização internacional desses produtos culturais.",
      "Logo, apenas I, III e IV estão corretas (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Omite as afirmativas III e IV, que também estão corretas.",
      "B": "Inclui a incorreta II e omite as corretas III e IV.",
      "C": "Inclui a incorreta II e omite as corretas I e III.",
      "E": "Inclui a afirmativa II (que define erroneamente hibridismo cultural) e omite a correta I."
    }
  },
  "2026_p2_q26": {
    "status": "verificada",
    "ideiaChave": "Aplicar os conceitos de propriedades coligativas (tonoscopia e ebulioscopia) a soluções aquosas com solutos não voláteis e não iônicos.",
    "passos": [
      "Afirmativa I (correta): A adição de um soluto não volátil (etilenoglicol) sempre eleva a temperatura inicial de ebulição do solvente, sendo o aumento ΔTe = Ke · W proporcional à concentração molal.",
      "Afirmativa II (correta): O soluto não volátil reduz a pressão máxima de vapor da água (tonoscopia), exigindo temperatura mais alta para igualar a pressão atmosférica e iniciar a ebulição.",
      "Afirmativa III (correta): Para um mesmo solvente e solutos não iônicos e não voláteis (fator de van 't Hoff i = 1), a ebulioscopia depende apenas da molalidade (número de partículas dissolvidas), e não da natureza química do soluto.",
      "Afirmativa IV (incorreta): Uma pressão atmosférica mais elevada exige maior energia cinética (temperatura maior) para a ebulição, e a pressão máxima de vapor de um líquido depende apenas de sua natureza e da temperatura, não da pressão atmosférica.",
      "Logo, apenas I, II e III estão corretas (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Omite as afirmativas I e III, que também são verdadeiras.",
      "B": "Omite a afirmativa III, que expressa corretamente a natureza coligativa da ebulioscopia para solutos moleculares.",
      "C": "Inclui a afirmativa IV (incorreta) e omite as corretas I e II.",
      "E": "Inclui a afirmativa IV (incorreta) e omite a correta II."
    }
  },
  "2026_p2_q27": {
    "status": "verificada",
    "ideiaChave": "Relacionar o texto sobre leitura digital, postura corporal e brain fog (névoa cerebral) aos impactos na atenção e na memória.",
    "passos": [
      "Afirmativa I (correta): O texto aponta que o consumo excessivo em telas está associado a um bombardeio de estímulos superficiais e ao aumento do tempo de tela, gerando um ciclo prejudicial ao foco.",
      "Afirmativa II (incorreta): O texto afirma o oposto — a postura corporal na leitura digital reduz o fluxo sanguíneo cerebral e prejudica as redes neurais ligadas à retenção na memória.",
      "Afirmativa III (correta): O consumo excessivo e compulsivo de conteúdo superficial prejudica a atenção sustentada e enfraquece a consolidação da memória.",
      "Afirmativa IV (incorreta): O texto não afirma que a sensação de lentidão no brain fog torna-se imperceptível; ao contrário, descreve deterioração mental perceptível e dificuldade de concentração (reforçada pela imagem de exaustão).",
      "Logo, apenas I e III estão corretas (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Inclui a afirmativa II, que contradiz diretamente o texto sobre o efeito negativo da postura na memória.",
      "C": "Seleciona justamente as duas afirmativas incorretas (II e IV).",
      "D": "Inclui a afirmativa IV (incorreta) e omite a correta I.",
      "E": "Inclui as afirmativas incorretas II e IV e omite a correta III."
    }
  },
  "2026_p2_q28": {
    "status": "verificada",
    "ideiaChave": "Avaliar corretamente vantagens e desvantagens ambientais e socioeconômicas dos livros físicos e digitais.",
    "passos": [
      "Afirmativa 1 (V): E-books permitem armazenar milhares de obras sem papel, mas a fabricação dos dispositivos eletrônicos consome água, energia e plásticos derivados de combustíveis fósseis.",
      "Afirmativa 2 (V): Livros físicos têm longa durabilidade e fácil compartilhamento, porém envolvem consumo de celulose na produção gráfica e emissões de CO2 no transporte.",
      "Afirmativa 3 (F): A frase inverte vantagem e desvantagem — restringir o acesso a leitores com domínio tecnológico e alta renda é uma desvantagem (exclusão digital), enquanto a ampliação do alcance de autores independentes é uma vantagem.",
      "Logo, a sequência correta é V – V – F (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Erra na 2ª (verdadeira) e na 3ª (falsa por inverter vantagem e desvantagem).",
      "B": "Classifica erroneamente a 1ª afirmativa como falsa.",
      "D": "Erra na 1ª (verdadeira) e na 3ª (falsa).",
      "E": "Classifica erroneamente a 2ª afirmativa como falsa."
    }
  },
  "2026_p2_q29": {
    "status": "verificada",
    "ideiaChave": "Relacionar a expansão do público leitor no Brasil do século XIX ao crescimento urbano e ao desenvolvimento das atividades comerciais, de serviços e manufatureiras.",
    "passos": [
      "O texto de Ian Watt explica que, na Inglaterra do século XVIII, o público leitor cresceu nas cidades com o aumento de comerciantes, profissionais liberais e funcionários administrativos (classe média urbana).",
      "No Brasil do século XIX — especialmente após a vinda da Corte (1808) e ao longo do Segundo Reinado —, processo semelhante ocorreu com o incremento da urbanização e a ampliação das atividades dos setores secundário e terciário (comércio, serviços, funcionalismo, profissões liberais).",
      "Essa camada média urbana impulsionou o consumo de jornais, folhetins e romances, conforme indica a alternativa A."
    ],
    "alternativasErradas": {
      "B": "Não houve no século XIX brasileiro leis estatais efetivas de alfabetização em massa; o analfabetismo permaneceu acima de 80%.",
      "C": "A taxa de alfabetização no Brasil oitocentista era baixíssima, não explicando sozinha a expansão leitora.",
      "D": "A oligarquia cafeeira não aplicou fundos em programas de alfabetização de imigrantes para expandir o público leitor.",
      "E": "A suposta 'Editora Clássica, em 1834' é distrator sem respaldo histórico para explicar o fenômeno."
    }
  },
  "2026_p2_q30": {
    "status": "verificada",
    "ideiaChave": "Ler e comparar dados percentuais de um gráfico de barras comparativo (2023 vs. 2024) sobre motivos de escolha do local de compra de livros digitais.",
    "passos": [
      "Afirmativa I (correta): Os três principais fatores em ambos os anos recuaram de 2023 para 2024: Preço (68,1% → 59,7%), Disponibilidade (49,3% → 37,7%) e Variedade de títulos (33,9% → 31,7%).",
      "Afirmativa II (incorreta): O gráfico não apresenta o item 'pré-pagamento de livros' (os itens próximos são 'vale-presente/voucher' e 'pré-venda', com apenas 5,9% em 2023).",
      "Afirmativa III (correta): O item 'Serviço/Atendimento' (relacionamento com o cliente) teve o maior crescimento em 2024, saltando de 8,9% para 18,7% (+9,8 pontos percentuais).",
      "Afirmativa IV (incorreta): Em 2024, a pré-venda representou apenas 8,3% (6º lugar), longe de ser um fator determinante como o preço (59,7%).",
      "Logo, apenas I e III estão corretas (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Inclui a afirmativa II (inexistente no gráfico) e omite a correta III.",
      "C": "Inclui a afirmativa II (incorreta) e omite a correta I.",
      "D": "Seleciona justamente as duas afirmativas incorretas (II e IV).",
      "E": "Inclui a afirmativa IV (incorreta) e omite a correta I."
    }
  },
  "2026_p2_q31": {
    "status": "verificada",
    "ideiaChave": "Analisar o estilo realista-psicológico e a metáfora editorial da 'teoria das edições humanas' em Memórias póstumas de Brás Cubas, de Machado de Assis.",
    "passos": [
      "Afirmativa 1 (F): Memórias póstumas de Brás Cubas inaugura o Realismo no Brasil com forte viés irônico e psicológico, não sendo classificada como 'realista-naturalista' (Machado inclusive criticava o determinismo naturalista à moda de Zola).",
      "Afirmativa 2 (V): A 'teoria das edições humanas' compara metaforicamente as fases da vida às edições de um livro, que passam por revisões, emendas e correções sucessivas até a morte ('edição definitiva').",
      "Afirmativa 3 (V): No segundo trecho, estar na 'quarta edição' remete à casa dos 40 anos; 'revista e emendada, mas inçada de descuidos e barbarismos' indica que ainda tinha muitos defeitos; 'tipo elegante' e 'encadernação luxuosa' aludem à boa aparência e à vida abastada.",
      "Logo, a sequência correta é F – V – V (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Inverte completamente os valores lógicos das três afirmativas.",
      "B": "Classifica erroneamente a 1ª afirmativa como verdadeira, atribuindo caráter naturalista à obra machadiana.",
      "D": "Classifica erroneamente a 3ª afirmativa como falsa, desconsiderando a leitura metafórica do segundo excerto.",
      "E": "Classifica erroneamente a 1ª como verdadeira e a 2ª como falsa."
    }
  },
  "2026_p2_q32": {
    "status": "verificada",
    "ideiaChave": "Identificar o esclerênquima como o tecido vegetal de sustentação rico em fibras lignificadas e resistentes.",
    "passos": [
      "A confecção de papiros e papéis depende de fibras vegetais que conferem alta resistência mecânica à superfície de escrita.",
      "Na histologia vegetal, o esclerênquima é um tecido de sustentação formado por células mortas na maturidade, com paredes celulares secundárias espessadas e lignificadas, sendo constituído por esclereídes e fibras esclerenquimáticas.",
      "Portanto, a alternativa correta é B (Esclerênquima)."
    ],
    "alternativasErradas": {
      "A": "O parênquima é tecido de preenchimento, fotossíntese ou reserva, formado por células vivas de paredes finas.",
      "C": "O tecido secretor tem função de produzir e liberar substâncias (néctar, látex, resinas), não de fornecer fibras estruturais.",
      "D": "O meristema é tecido embrionário responsável pela divisão celular e pelo crescimento da planta.",
      "E": "A epiderme é tecido de revestimento superficial, não constituído por fibras de sustentação."
    }
  },
  "2026_p2_q33": {
    "status": "verificada",
    "ideiaChave": "Aplicar a fórmula da soma e do termo geral de uma Progressão Geométrica (PG) de razão $q = 2$.",
    "passos": [
      "As compras mensais formam uma PG de razão $q = 2$, com $n = 10$ termos e soma $S_{10} = 20\\,460$.",
      "Usando a fórmula da soma da PG: $$S_{10} = a_{1} \\cdot \\frac{2^{10} - 1}{2 - 1} \\implies 20\\,460 = a_{1} \\cdot (1\\,024 - 1) \\implies 1\\,023 \\cdot a_{1} = 20\\,460 \\implies a_{1} = 20$$",
      "Calculamos o 10º termo: $a_{10} = a_{1} \\cdot 2^{9} = 20 \\cdot 512 = 10\\,240$.",
      "A diferença entre o 10º mês e o 1º mês é: $a_{10} - a_{1} = 10\\,240 - 20 = 10\\,220$ (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Resulta de erro no cálculo de $a_{1}$ ou de $2^{9}$.",
      "C": "Resulta de erro aritmético na determinação dos termos da PG.",
      "D": "Superestima o valor do 10º termo (que é $10\\,240$).",
      "E": "Aproxima-se erroneamente da soma total ($20\\,460$) em vez de calcular $a_{10} - a_{1}$."
    }
  },
  "2026_p2_q34": {
    "status": "verificada",
    "ideiaChave": "Analisar a quebra de expectativa lexical (humor), o valor circunstancial da oração reduzida de gerúndio e o marcador conversacional na charge.",
    "passos": [
      "Afirmativa 1 (V): Na fala da primeira personagem, 'autoajuda' aponta para o gênero editorial voltado a ajudar o leitor; na resposta da segunda ('Pois é! Eram de autoajuda'), ocorre quebra de expectativa, pois os livros ajudaram financeiramente o próprio autor.",
      "Afirmativa 2 (F): A oração reduzida de gerúndio 'escrevendo livros de autoajuda' indica o modo/meio pelo qual o autor ficou rico ('ficou rico por meio da escrita de livros'), e não uma oração explicativa.",
      "Afirmativa 3 (V): A expressão 'Pois é!' atua como marcador conversacional/interpessoal de concordância que dá continuidade à interação entre os interlocutores.",
      "Logo, a sequência correta é V – F – V (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Erra ao classificar a 2ª como verdadeira e a 3ª como falsa.",
      "C": "Erra ao classificar a 1ª como falsa e a 2ª como verdadeira.",
      "D": "Classifica erroneamente a 1ª afirmativa como falsa, ignorando o trocadilho que constrói o humor da charge.",
      "E": "Inverte completamente os valores lógicos das três afirmativas."
    }
  },
  "2026_p2_q35": {
    "status": "verificada",
    "ideiaChave": "Reconhecer o papel dos livros contemporâneos na revisão crítica da História da Arte e no enfrentamento da invisibilidade feminina.",
    "passos": [
      "O texto e o cartaz das Guerrilla Girls (MASP, 2017) denunciam a histórica invisibilização das mulheres artistas (apenas 6% dos artistas expostos) em contraste com a alta presença do corpo feminino objetificado (60% dos nus).",
      "Na contemporaneidade, impulsionados pelas lutas feministas, os livros passam a adotar 'lentes mais ampliadas', revendo desigualdades de gênero e inserindo mulheres artistas na História da Arte e na Educação Básica.",
      "Assim, os livros atuam como potencializadores de outros modos de ver a memória e a História da Arte na sociedade (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Ao privilegiar 'gênios' masculinos no passado, os historiadores reproduziram o sistema social vigente, e não o contrapuseram.",
      "B": "As Guerrilla Girls criticam justamente a objetificação do nu feminino nos museus, não a promovem.",
      "C": "O texto afirma que a presença feminina nos livros didáticos ainda é incipiente, não havendo 'sincronia' ou paridade consolidada.",
      "D": "Há contradição interna: ampliar os modos de ver não ocorre porque 'reduzem as lentes', mas porque as ampliam."
    }
  },
  "2026_p2_q36": {
    "status": "verificada",
    "ideiaChave": "Identificar a convergência crítica entre Silvia Castrillón e Luiz Percival Leme Britto contra campanhas de leitura que ignoram as condições sociais e materiais dos sujeitos.",
    "passos": [
      "Afirmativa 1 (F): Castrillón não diz que a transformação do mundo não passa pela leitura nem que ler é 'demasiadamente abstrato'; ela afirma que a leitura só ganha sentido quando percebida como meio de melhorar as condições de vida e atuar no mundo.",
      "Afirmativa 2 (F): Britto não defende que ler é mero hábito ou gosto individual; pelo contrário, ele critica os discursos oficiais que reduzem a formação de leitores a vontade individual desvinculada das relações sociais.",
      "Afirmativa 3 (V): Ambas as sentenças criticam campanhas e discursos oficiais que promovem a leitura de forma abstrata, desconsiderando as condições materiais e sociais dos leitores.",
      "Logo, a sequência correta é F – F – V (alternativa C)."
    ],
    "alternativasErradas": {
      "A": "Inverte completamente os valores lógicos das três afirmativas.",
      "B": "Classifica erroneamente a 1ª e a 2ª como verdadeiras.",
      "D": "Classifica erroneamente a 2ª como verdadeira e a 3ª como falsa.",
      "E": "Classifica erroneamente a 1ª como verdadeira e a 3ª como falsa."
    }
  },
  "2026_p2_q37": {
    "status": "verificada",
    "ideiaChave": "Aplicar o Princípio Fundamental da Contagem (PFC) com restrições para algarismos distintos e primeiro dígito não nulo.",
    "passos": [
      "Primeiro, calculamos as possibilidades para os 3 algarismos distintos escolhidos em {0, 1, 2, 3, 4, 5}, com o 1º algarismo ≠ 0: 5 opções (1 a 5) × 5 opções (4 restantes + 0) × 4 opções = 100 sequências numéricas.",
      "Afirmativa 1 (F): Livros de Matemática (5 letras: A–E) de nível superior (2 letras: M, N) = 5 × 2 × 100 = 1.000 livros (e não 1.200).",
      "Afirmativa 2 (F): Total de livros de Matemática (5 letras × 6 letras de nível × 100 números) = 3.000 livros (e não 1.800).",
      "Afirmativa 3 (V): Livros de nível básico (8 letras de tema × 4 letras de nível × 100) = 3.200; nível superior (8 × 2 × 100) = 1.600. A diferença é 3.200 − 1.600 = 1.600 livros a mais.",
      "Logo, a sequência correta é F – F – V (alternativa E)."
    ],
    "alternativasErradas": {
      "A": "Classifica erroneamente a 1ª e a 2ª afirmativas como verdadeiras.",
      "B": "Inverte completamente os valores lógicos das três afirmativas.",
      "C": "Erra na 2ª (o máximo de Matemática é 3.000) e na 3ª (que é verdadeira).",
      "D": "Classifica erroneamente a 2ª afirmativa como verdadeira."
    }
  },
  "2026_p2_q38_espanhol": {
    "status": "verificada",
    "ideiaChave": "Identificar o tom crítico do post do El País Libros sobre a mercantilização das sessões de autógrafos na Feira do Livro de Madri.",
    "passos": [
      "Afirmativa I (incorreta): O texto diz expressamente que '(es difícil saberlo con precisión)' qual parcela do faturamento vem das assinaturas, portanto não há comprovação explícita e objetiva dessa correlação.",
      "Afirmativa II (incorreta): O texto informa que nem sempre houve sessões de autógrafos ('a finales de los años 60 todavía no era tradición'), logo não existem desde a gênese dos eventos literários.",
      "Afirmativa III (correta): O post contrasta o simbolismo idílico do encontro autor-leitor com sua conversão em 'carrera de caballos', 'festival de egos' e 'fieras en el zoo' que geram economia ('el negocio de las firmas'), criticando a interferência mercantil.",
      "Afirmativa IV (incorreta): O texto não considera esse fenômeno positivo 'em todas as perspectivas', justamente por expor o lado mercantil e exibicionista das filas.",
      "Logo, apenas III está correta (alternativa B)."
    ],
    "alternativasErradas": {
      "A": "Seleciona a afirmativa I, contradita pela ressalva de que é difícil saber com precisão o peso das assinaturas no faturamento.",
      "C": "Seleciona as afirmativas incorretas I e II.",
      "D": "Seleciona as afirmativas incorretas II e IV.",
      "E": "Inclui a afirmativa IV, que ignora a crítica do texto ao afirmar que o fenômeno é positivo em todas as perspectivas."
    }
  },
  "2026_p2_q39_espanhol": {
    "status": "verificada",
    "ideiaChave": "Analisar os mecanismos linguísticos, citacionais (discurso direto e indireto) e multimodais (texto + fotografia com título e remetente) do post jornalístico.",
    "passos": [
      "O post emprega estruturas enunciativas assertivas que combinam a voz autoral (Sergio Fanjul) com discurso indireto ('el escritor Manuel Vicent recuerda que...') e discurso direto entre aspas ('Fue una moda que se fue imponiendo...'), provenientes da coluna de Manuel Vicent.",
      "A imagem fotográfica traz sobrepostos o título do post ('Cuando la presencia de un autor genera economía: el negocio de las firmas de libros') e a marca do remetente ('EL PAÍS').",
      "Esse arranjo reforça um objetivo persuasivo duplo em estilo direto: convidar à reflexão crítica sobre o tema e direcionar o leitor à matéria completa ('Lee la noticia completa en el enlace de la bio').",
      "Portanto, a alternativa D está correta."
    ],
    "alternativasErradas": {
      "A": "O texto não é composto majoritariamente por orações simples nem tem apenas um único objetivo persuasivo.",
      "B": "Não há hiperlinks embutidos nos fragmentos do texto e o post não tem o objetivo de fazer publicidade do evento.",
      "C": "O texto usa discurso direto e indireto explícitos (não discurso indireto livre) e seu foco não é meramente explicativo sobre 'autor e obra'.",
      "E": "Atribui erroneamente a autoria do post a Manuel Vicent, quando o autor é Sergio Fanjul (que apenas cita Vicent)."
    }
  },
  "2026_p2_q40_espanhol": {
    "status": "verificada",
    "ideiaChave": "Comparação entre dois posts de Instagram em espanhol (El País Libros e René Merino): suporte comum, diferenças de tipologia textual e uso explícito de intertextualidade.",
    "passos": [
      "(V) Ambos foram publicados no Instagram (mesmo suporte), mas com propósitos distintos: El País Libros reflete sobre o fenômeno cultural e econômico das feiras de livros, enquanto René Merino enfoca a leitura como conexão educativa entre adulto e criança.",
      "(F) O post de René Merino é uma ilustração/cartum de caráter reflexivo-injuntivo ('edúquese antes de educar'), não um texto de tipologia explicativa.",
      "(V) A banca considerou que ambos partem da cena de um encontro (autor/leitor na feira; adulto/criança na leitura), mas destacou no post de René Merino o uso evidente de intertextualidade/interdiscursividade com as instruções de emergência de aviões ('En caso de emergencia...').",
      "Sequência correta: V – F – V (alternativa A)."
    ],
    "alternativasErradas": {
      "B": "Erra ao negar a 1ª afirmativa sobre o suporte comum e os propósitos distintos.",
      "C": "Inverte todas as três afirmativas.",
      "D": "Erra na 2ª (atribui tipologia explicativa a ambos) e na 3ª afirmativa.",
      "E": "Classifica a 3ª afirmativa como falsa, divergindo do gabarito oficial."
    },
    "aviso": "Ponto de atenção: a 3ª afirmativa envolve leitura interpretativa, pois a noção de 'encontro' aparece de forma mais explícita no texto do El País Libros do que no cartum de René Merino, e ambos os posts contêm referências interdiscursivas."
  },
  "2026_p2_q38_ingles": {
    "status": "verificada",
    "ideiaChave": "Compreender as conclusões do estudo longitudinal sobre os benefícios da leitura de livros para a curiosidade e a saúde mental em comparação às redes sociais.",
    "passos": [
      "O texto conclui, com base em modelagem estatística dos dados do Longitudinal Surveys of Australian Youth, que 'Reading books helps build curiosity' (ler livros ajuda a desenvolver a curiosidade).",
      "Além disso, afirma explicitamente que 'No matter what your age, deep reading has benefits over social-media scrolling' (a leitura profunda traz vantagens em relação à navegação em redes sociais).",
      "Portanto, a alternativa E está correta."
    ],
    "alternativasErradas": {
      "A": "O texto fala em ver o mundo através de um personagem com o qual o leitor se identifica ('seeing the world through a relatable character'), e não em vivenciar o mundo real como o próprio personagem.",
      "B": "Contradiz o texto, que afirma expressamente que a leitura já é prescrita para depressão ('It is being prescribed for depression – a treatment known as bibliotherapy').",
      "C": "O texto compara a força da associação entre leitura e curiosidade com interesse em ciência e habilidade matemática, sem restringir a curiosidade apenas a essas áreas.",
      "D": "O texto não cita tempo em dispositivos móveis de leitura como fator essencial para o pensamento crítico."
    }
  },
  "2026_p2_q39_ingles": {
    "status": "verificada",
    "ideiaChave": "Reconhecer relações lógico-semânticas de comparação ('longer than'), oposição ('but') e condição ('if') em enunciados do texto em língua inglesa.",
    "passos": [
      "Afirmativa I (correta): Em 'anything longer than a minute', a estrutura 'longer than' estabelece uma relação de comparação de superioridade quanto à duração dos vídeos no contexto do tempo permitido e tolerado pelos usuários no TikTok.",
      "Afirmativa II (correta): Em 'Twitter doubled the length... to 280 characters, but the typical length is more like 33 characters', a conjunção 'but' introduz oposição/contraste entre o limite máximo permitido e o tamanho típico utilizado.",
      "Afirmativa III (incorreta): 'strong marker' significa 'forte indicador', não expressa relação de comparação nem se refere à leitura em uma rede social.",
      "Afirmativa IV (correta): Em 'If you are having difficulty choosing between your phone and a book...', a conjunção 'if' introduz uma relação de condição referente à dificuldade de escolha entre os dois objetos.",
      "Logo, apenas I, II e IV estão corretas (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Omite as afirmativas II e IV, que estão corretas.",
      "B": "Omite a afirmativa IV, que identifica corretamente o valor condicional de 'if'.",
      "C": "Inclui a incorreta III ('strong marker' não é comparação) e omite as corretas I e II.",
      "E": "Inclui a incorreta III e omite a correta I."
    }
  },
  "2026_p2_q40_ingles": {
    "status": "verificada",
    "ideiaChave": "Verificar fielmente o conteúdo das três dicas práticas ('Tips to get back into books') apresentadas ao final do texto.",
    "passos": [
      "Afirmativa 1 (F): A primeira dica diz 'Carry a book at all times, or leave books around the house in convenient places' (carregar sempre um livro OU deixar livros pela casa em locais convenientes) — são duas alternativas, e não deixar em um lugar específico da casa para carregá-lo ao sair.",
      "Afirmativa 2 (V): A segunda dica orienta reservar um horário diário de leitura ('Schedule reading time into your day. 20 minutes is enough'), o que reforça o hábito e garante imersão regular no mundo dos livros.",
      "Afirmativa 3 (F): A terceira dica afirma exatamente o contrário ('If you’re not enjoying a book, try another. Don’t force yourself'): se não estiver gostando de um livro, troque por outro sem se forçar a terminá-lo.",
      "Logo, a sequência correta é F – V – F (alternativa D)."
    ],
    "alternativasErradas": {
      "A": "Classifica erroneamente a 1ª como verdadeira e a 2ª como falsa.",
      "B": "Classifica erroneamente a 3ª como verdadeira, contradizendo 'try another. Don't force yourself'.",
      "C": "Inverte completamente os valores lógicos das três afirmativas.",
      "E": "Classifica erroneamente a 1ª afirmativa como verdadeira, distorcendo a alternativa expressa por 'or'."
    }
  },
  "2026_p3_q01": {
    "status": "verificada",
    "ideiaChave": "O excerto descreve o advento da mecanização industrial e a separação entre o trabalhador e os meios de produção, marcas centrais da Revolução Industrial iniciada na Inglaterra no século XVIII.",
    "passos": [
      "1ª afirmativa (F): O texto trata do surgimento do trabalho assalariado fabril no capitalismo industrial, não do sistema econômico socialista instaurado na URSS após a Revolução Russa de 1917.",
      "2ª afirmativa (F): A uberização é um fenômeno contemporâneo ligado às plataformas digitais; o trecho refere-se à transição histórica do artesanato para a indústria mecanizada.",
      "3ª afirmativa (V): A perda da posse das ferramentas e máquinas pelo trabalhador, que passa a vender sua força de trabalho, caracteriza exatamente a Revolução Industrial iniciada na Inglaterra no século XVIII.",
      "Portanto, a sequência correta é F – F – V, correspondente à alternativa C."
    ],
    "alternativasErradas": {
      "A": "Inverte a segunda e a terceira afirmativas, atribuindo o excerto à uberização contemporânea em vez da Revolução Industrial.",
      "B": "Classifica incorretamente a primeira afirmativa como verdadeira, confundindo capitalismo industrial com o sistema econômico soviético.",
      "D": "Classifica incorretamente a primeira como verdadeira e a terceira como falsa.",
      "E": "Considera verdadeiras as duas afirmativas anacrônicas (URSS e uberização) e falsa a referência correta à Revolução Industrial."
    }
  },
  "2026_p3_q02": {
    "status": "verificada",
    "ideiaChave": "O valor custeado pela empresa corresponde à diferença entre o custo mensal das passagens e o teto de desconto de 6% sobre o salário-base de cada empregado.",
    "passos": [
      "Empregado A: desconto máximo de 6% sobre R$ 2.700,00 = 0,06 × 2.700 = R$ 162,00. Como o custo total é R$ 252,00, a empresa custeia 252 − 162 = R$ 90,00.",
      "Empregado B: desconto máximo de 6% sobre R$ 3.200,00 = 0,06 × 3.200 = R$ 192,00. Como o custo total é R$ 275,00, a empresa custeia 275 − 192 = R$ 83,00.",
      "Comparando os valores custeados pela empresa: R$ 90,00 − R$ 83,00 = R$ 7,00 a mais para o empregado A.",
      "Logo, a alternativa correta é B."
    ],
    "alternativasErradas": {
      "A": "R$ 30,00 é a diferença entre os descontos de 6% dos dois salários (192 − 162), não a diferença entre os valores custeados pela empresa.",
      "C": "Os valores custeados são diferentes (R$ 90,00 para A e R$ 83,00 para B).",
      "D": "Inverte quem recebe o maior valor: é o empregado A (e não B) quem recebe R$ 7,00 a mais da empresa.",
      "E": "Além de inverter o beneficiário, usa erroneamente a diferença entre os descontos salariais (R$ 30,00)."
    }
  },
  "2026_p3_q03": {
    "status": "verificada",
    "ideiaChave": "Os dados do infográfico evidenciam o racismo estrutural no Brasil: pessoas pretas e pardas enfrentam maiores taxas de desocupação, quase o dobro de pobreza e menor rendimento por hora mesmo com ensino superior.",
    "passos": [
      "1ª afirmativa (V): Na distribuição de renda, 34,5% dos pretos e 38,4% dos pardos estão abaixo da linha da pobreza, contra 18,6% dos brancos — evidência clara do racismo estrutural.",
      "2ª afirmativa (V): Entre pessoas com nível superior, o rendimento médio por hora de brancos é R$ 19,00, enquanto o de pretos é R$ 10,90 e o de pardos é R$ 11,30, mostrando desigualdade acentuada.",
      "3ª afirmativa (F): A taxa de desocupação é menor entre brancos (11,3%) do que entre pretos (16,5%) e pardos (16,2%).",
      "A sequência correta é V – V – F, alternativa C."
    ],
    "alternativasErradas": {
      "A": "Considera incorretamente a primeira afirmativa falsa, ignorando a disparidade nas taxas de pobreza por cor/raça.",
      "B": "Inverte todas as afirmativas, atribuindo maior desocupação às pessoas brancas.",
      "D": "Classifica a terceira afirmativa como verdadeira, contradizendo o dado de que brancos têm a menor taxa de desocupação (11,3%).",
      "E": "Classifica a segunda afirmativa como falsa, desconsiderando a forte diferença salarial por hora entre graduados brancos e negros."
    }
  },
  "2026_p3_q04": {
    "status": "verificada",
    "ideiaChave": "Morte e Vida Severina (1955), de João Cabral de Melo Neto, é um poema dramático (auto de Natal) de forte temática regionalista nordestina que dialoga com a prosa de 1930 ao retratar a seca e a retirada.",
    "passos": [
      "1ª afirmativa (V): Embora escrita nos anos 1950 (3ª fase do Modernismo), a obra é um poema dramático representativo da vertente regionalista modernista.",
      "2ª afirmativa (V): Aborda a migração do sertanejo nordestino tal como O Quinze (Rachel de Queiroz) e Vidas Secas (Graciliano Ramos), distinguindo-se pelo gênero literário (auto/poema dramático em versos em vez de romance em prosa).",
      "3ª afirmativa (V): No diálogo, a mulher aproxima o ofício da carpideira ao de farmacêuticos, coveiros e médicos ('profissões que fazem da morte ofício ou bazar') e depois os chama de 'retirantes às avessas', que sobem do mar para o interior enquanto Severino desce ao litoral.",
      "Todas as afirmativas são verdadeiras (V – V – V), alternativa E."
    ],
    "alternativasErradas": {
      "A": "Julga falsas a primeira e a terceira afirmativas, ambas respaldadas pela história literária e pelo excerto.",
      "B": "Julga falsa a segunda afirmativa, desconsiderando a aproximação temática com os romances regionalistas de 1930.",
      "C": "Julga falsas a segunda e a terceira afirmativas.",
      "D": "Julga falsas a primeira e a segunda afirmativas."
    }
  },
  "2026_p3_q05": {
    "status": "verificada",
    "ideiaChave": "Na química dos aromáticos, a troca de um H do benzeno por um grupo metil (-CH3) acrescenta 3 ligações simples, o substituinte C6H5– chama-se fenila, e a estabilidade aromática favorece reações de substituição em vez de adição.",
    "passos": [
      "Afirmativa I (F): O benzeno (C6H6) possui 9 ligações simples (6 C–H e 3 C–C na estrutura de Kekulé). No tolueno (C6H5–CH3), substitui-se 1 ligação C–H por 1 ligação C–C e 3 ligações C–H do grupo metil, resultando em 12 ligações simples — ou seja, 3 ligações simples a mais, não apenas 1.",
      "Afirmativa II (V): Quando o anel benzênico (C6H5–) atua como substituinte, recebe o nome de grupo fenila.",
      "Afirmativa III (F): A deslocalização eletrônica (ressonância aromática) confere elevada estabilidade aos arenos, tornando-os muito menos reativos para adição eletrofílica do que os alcenos alifáticos.",
      "Afirmativa IV (V): Para preservar a aromaticidade do anel, os arenos sofrem predominantemente substituição eletrofílica, enquanto alcenos sofrem tipicamente adição.",
      "Logo, apenas II e IV estão corretas, alternativa D."
    ],
    "alternativasErradas": {
      "A": "Considera correta apenas a III, que inverte a reatividade dos aromáticos frente aos alcenos.",
      "B": "Inclui a I como correta, erro comum ao olhar apenas a fórmula de bastão sem contar os átomos de hidrogênio.",
      "C": "Reúne justamente as duas afirmativas incorretas (I e III).",
      "E": "Inclui a III, que afirma incorretamente que arenos são mais reativos para adição eletrofílica do que alcenos."
    }
  },
  "2026_p3_q06": {
    "status": "verificada",
    "ideiaChave": "Na Primeira República e na Era Vargas (início do século XX), a diversificação das profissões femininas no Brasil foi impulsionada pela industrialização urbana, pela difusão do movimento feminista e pelo avanço da legislação trabalhista federal.",
    "passos": [
      "O texto de Mary Del Priore refere-se à República (1889–1950), período em que a urbanização ligada ao crescimento da indústria fabril ampliou o setor de comércio e serviços (balconistas, telefonistas, datilógrafas, escriturárias).",
      "Paralelamente, a difusão do feminismo no Brasil (como a atuação de Bertha Lutz e da Federação Brasileira pelo Progresso Feminino) reivindicou acesso feminino à educação, ao serviço público e a novas carreiras.",
      "A legislação federal — especialmente a partir da década de 1930 (Constituição de 1934 e CLT de 1943) — regulamentou o trabalho feminino e garantiu direitos específicos.",
      "Portanto, a alternativa correta é A."
    ],
    "alternativasErradas": {
      "B": "Erra ao citar 'enfraquecimento do feminismo', quando ocorreu justamente a organização e expansão desse movimento no período.",
      "C": "A queda acentuada das taxas de natalidade no Brasil é fenômeno mais tardio (segunda metade do século XX), e a Segunda Guerra Mundial não foi o fator determinante no início do século XX brasileiro.",
      "D": "Métodos contraceptivos modernos (como a pílula) difundiram-se a partir da década de 1960, e não houve 'criminalização do machismo' no período.",
      "E": "A Crise de 1929 e a difusão de ideias anarquistas não constituem o conjunto de fatores responsáveis pela inserção feminina em profissões urbanas de serviços e ensino."
    }
  },
  "2026_p3_q07": {
    "status": "verificada",
    "ideiaChave": "O texto evidencia as barreiras históricas enfrentadas por mulheres artistas — que muitas vezes atuaram como arte-educadoras — e destaca o papel da Escolinha de Artes de Santa Maria (posteriormente LICA) ligada ao Movimento Escolinhas de Arte.",
    "passos": [
      "1ª afirmativa (F): O texto diz exatamente o contrário: poucas mulheres tinham status social ou financiamento para seu trabalho artístico e espaço para exposição, levando muitas a seguirem carreira como arte-educadoras.",
      "2ª afirmativa (V): Segundo o texto, a Escolinha de Artes de Santa Maria (1962) esteve ligada ao Movimento Escolinhas de Arte (MEA), presente na América Latina com foco no ensino e aprendizado criativo de crianças e jovens.",
      "3ª afirmativa (V): O LICA (denominação adotada em 1978) foi reconhecido como pioneiro em Santa Maria em atividades abertas voltadas ao potencial criador em todas as áreas das Artes (Artes Visuais, Teatro, Dança e Música).",
      "A sequência correta é F – V – V, alternativa B."
    ],
    "alternativasErradas": {
      "A": "Inverte todas as afirmativas, contradizendo frontalmente o texto.",
      "C": "Classifica incorretamente a primeira afirmativa como verdadeira e a segunda como falsa.",
      "D": "Classifica a terceira afirmativa como falsa, embora o último parágrafo confirme expressamente o pioneirismo do LICA.",
      "E": "Classifica a segunda afirmativa como falsa, desconsiderando a vinculação explícita ao MEA."
    }
  },
  "2026_p3_q08": {
    "status": "verificada",
    "ideiaChave": "A modernização urbana e o consumo de massa entre 1950 e 1970 reduziram o espaço de ofícios artesanais e de venda porta a porta, substituídos por grandes redes varejistas e supermercados, mas não por médicos no caso de barbeiros e amanuenses.",
    "passos": [
      "1ª afirmativa (V): A industrialização do vestuário e calçados, distribuídos em lojas de departamentos e centros comerciais, reduziu a demanda por alfaiates, costureiras, sapateiros e bordadeiras.",
      "2ª afirmativa (V): A expansão dos supermercados a partir dos anos 1950–1970 substituiu gradualmente a atuação cotidiana de leiteiros, peixeiros, feirantes e padeiros ambulantes.",
      "3ª afirmativa (F): Amanuenses eram copistas/escrivães (substituídos por máquinas de escrever, datilógrafos e computadores), e barbeiros não exerciam mais funções médicas nesse período — logo, não foram substituídos por médicos e enfermeiros.",
      "A sequência correta é V – V – F, alternativa A."
    ],
    "alternativasErradas": {
      "B": "Julga falsa a substituição ligada aos supermercados e verdadeira a substituição de barbeiros e amanuenses por médicos.",
      "C": "Julga falsa a primeira afirmativa sobre a substituição de alfaiates e sapateiros por lojas de departamentos.",
      "D": "Classifica apenas a terceira afirmativa como verdadeira, justamente a única incorreta.",
      "E": "Julga falsa a primeira e verdadeira a terceira afirmativa."
    }
  },
  "2026_p3_q09": {
    "status": "verificada",
    "ideiaChave": "Em triângulos semelhantes, a razão entre as áreas é igual ao quadrado da razão de semelhança entre os lados correspondentes.",
    "passos": [
      "Como DE é paralelo à base BC, o triângulo superior ADE é semelhante ao triângulo total ABC.",
      "Pela tabela, a seção superior (Ensino Superior completo) representa 23% da área total: Área(ADE) / Área(ABC) = 0,23.",
      "Pela propriedade de semelhança de figuras planas: (DE / BC)² = Área(ADE) / Área(ABC) → (DE / 10)² = 0,23.",
      "Resolvendo: DE² / 100 = 0,23 → DE² = 23 → DE = √23.",
      "Como 4² = 16 e 5² = 25, conclui-se que 4 < √23 < 5 (aproximadamente 4,8 cm).",
      "Portanto, o comprimento de DE está entre 4 cm e 5 cm, alternativa E."
    ],
    "alternativasErradas": {
      "A": "Resultaria de um erro de escala; 1 cm corresponderia a apenas 1% da área total.",
      "B": "Entre 1 cm e 2 cm corresponderia a uma área superior entre 1% e 4% do total.",
      "C": "Quem calcula linearmente (23% de 10 cm = 2,3 cm) cai nessa armadilha, esquecendo que a razão entre áreas é o quadrado da razão linear.",
      "D": "Entre 3 cm e 4 cm corresponderia a uma fração de área entre 9% e 16%, menor que 23%."
    }
  },
  "2026_p3_q10": {
    "status": "verificada",
    "ideiaChave": "A alternativa correta respeita integralmente a regência verbal e nominal e a colocação pronominal previstas pela norma-padrão da língua portuguesa.",
    "passos": [
      "Na alternativa A ('Eu estou recebendo os conhecimentos de que precisarei para competir efetivamente numa economia global?'), o verbo 'precisar' rege corretamente a preposição 'de' antes do pronome relativo ('de que precisarei'), e não há desvios de concordância ou colocação pronominal.",
      "Nas demais alternativas, ocorrem desvios claros de regência verbal/nominal ou de emprego pronominal.",
      "Portanto, a alternativa correta é A."
    ],
    "alternativasErradas": {
      "B": "Usa incorretamente 'lhe' como objeto direto ('quero-lhe'): no sentido de desejar, 'querer' é transitivo direto e exige o pronome 'o' ('quero-o'), além de se referir a uma coisa ('emprego').",
      "C": "Em oração subordinada introduzida pela conjunção 'que' ('que você comece a se esforçar'), a construção apresentada altera a colocação pronominal do texto original; na comparação das alternativas, A apresenta a formulação plenamente conforme à norma-padrão.",
      "D": "Apresenta dois erros de regência: 'esquecer' sem pronome é transitivo direto ('esqueça as minhas colocações') e 'assistir' no sentido de ver é transitivo indireto ('assistir aos meus jogos').",
      "E": "Apresenta erro de regência nominal: o substantivo 'certeza' exige a preposição 'de' ('que certeza eu tenho de que esta educação...')."
    }
  },
  "2026_p3_q11": {
    "status": "verificada",
    "ideiaChave": "Substituindo PA e SA na expressão da Média Parcial, obtém-se uma média aritmética ponderada com pesos 1, 1 e 2 para P1, P2 e P3, respectivamente.",
    "passos": [
      "Temos PA = (P1 + P2) / 2 e SA = P3.",
      "A Média Parcial é a média aritmética simples de PA e SA: MP = (PA + SA) / 2.",
      "Substituindo: MP = [ (P1 + P2)/2 + P3 ] / 2 = (P1 + P2 + 2·P3) / 4.",
      "Como 1 + 1 + 2 = 4, essa expressão é exatamente a média ponderada de P1, P2 e P3 com pesos 1, 1 e 2.",
      "Logo, a alternativa correta é C."
    ],
    "alternativasErradas": {
      "A": "A média simples das três provas seria (P1 + P2 + P3) / 3, diferente de (P1 + P2 + 2·P3) / 4.",
      "B": "Com pesos 1/3, 1/3 e 1, a soma dos pesos seria 5/3 e o peso relativo de P3 seria 3/5 (60%), não 2/4 (50%).",
      "D": "Ocorre o inverso: o peso de P3 (peso 2, equivalente a 50%) é maior do que o peso de P1 e P2 (peso 1 cada, equivalente a 25% cada).",
      "E": "A soma simples dividida por 4 seria (P1 + P2 + P3) / 4, omitindo o fator 2 que multiplica P3."
    }
  },
  "2026_p3_q12": {
    "status": "verificada",
    "ideiaChave": "Em um resistor ôhmico, a corrente elétrica se conserva ao atravessá-lo, a resistência R é constante (independente de V e i) e a lei de Ohm relaciona V = R·i (ou R = V/i).",
    "passos": [
      "1ª afirmativa (F): Pela conservação da carga elétrica, a intensidade da corrente i que entra no resistor é a mesma que sai; o que diminui ao atravessar o resistor é o potencial elétrico (queda de tensão V = R·i), não a corrente.",
      "2ª afirmativa (V): Para um resistor ôhmico (à temperatura constante), R é uma propriedade do componente (material e geometria), independendo de V e i.",
      "3ª afirmativa (F): A lei de Ohm escreve-se R = V/i (não R = V·i), e para R constante, se V aumenta, a corrente i aumenta proporcionalmente.",
      "A sequência correta é F – V – F, alternativa B."
    ],
    "alternativasErradas": {
      "A": "Inverte as duas primeiras afirmativas, supondo erradamente que a corrente é consumida no resistor.",
      "C": "Erra ao considerar R dependente de V e i e ao aceitar a expressão incorreta R = Vi.",
      "D": "Considera verdadeira a primeira afirmativa, confundindo queda de potencial com diminuição de corrente.",
      "E": "Considera verdadeiras a primeira e a terceira afirmativas, ambas fisicamente incorretas."
    }
  },
  "2026_p3_q13": {
    "status": "verificada",
    "ideiaChave": "Para obter água em temperatura ambiente, morna e quente com resistores iguais R1 = R2 = R, a chave deve permitir três configurações distintas: circuito aberto (P = 0), resistores em série (Req = 2R, menor potência) e apenas um resistor (Req = R, maior potência).",
    "passos": [
      "Na potência elétrica dissipada sob tensão fixa V, temos P = V² / Req: quanto menor a resistência equivalente, maior a potência e mais quente a água.",
      "Na alternativa C, a posição superior da chave S deixa o circuito aberto (i = 0, P = 0 → temperatura ambiente).",
      "Na posição intermediária da alternativa C, a corrente percorre R1 e R2 em série (Req = R1 + R2 = 2R → P = V²/(2R) → água morna).",
      "Na posição inferior da alternativa C, a corrente passa apenas por R2 (Req = R → P = V²/R → água quente).",
      "Portanto, apenas o circuito da alternativa C atende corretamente às três posições."
    ],
    "alternativasErradas": {
      "A": "Na posição inferior, a chave liga diretamente um polo da fonte ao outro sem passar por resistor, causando curto-circuito.",
      "B": "Na posição superior, a chave também provoca curto-circuito direto na fonte, além de não oferecer opção de circuito aberto nem duas potências diferentes (já que R1 = R2).",
      "D": "As posições intermediária e inferior estão conectadas ao mesmo nó elétrico (curto-circuitadas entre si), oferecendo apenas dois estados (desligado e paralelo), em vez de três.",
      "E": "As posições intermediária e inferior ligam individualmente R2 ou R1; como R1 = R2, ambas produzem a mesma potência, sem distinção entre morna e quente."
    }
  },
  "2026_p3_q14": {
    "status": "verificada",
    "ideiaChave": "O volume total do reservatório é a soma do volume do cilindro (πr²h) com o volume do cone de altura h/2 ((1/3)πr²(h/2)), igualando-se a 217 m³.",
    "passos": [
      "Volume do cilindro: V_cil = π·r²·h.",
      "Volume do cone (com altura h_cone = h/2): V_cone = (1/3)·π·r²·(h/2) = (1/6)·π·r²·h.",
      "Volume total: V = π·r²·h + (1/6)·π·r²·h = (7/6)·π·r²·h.",
      "Substituindo V = 217 e π = 3,1: (7/6)·3,1·r²·h = 217 → (21,7 / 6)·r²·h = 217.",
      "Dividindo ambos os lados por 21,7: (1/6)·r²·h = 10 → r²·h = 60 → h = 60 / r².",
      "Logo, a alternativa correta é A."
    ],
    "alternativasErradas": {
      "B": "Equivale a duplicar o numerador (120/r²), erro típico ao esquecer o fator 1/2 da altura do cone ou errar na fração (7/6).",
      "C": "Inverte a razão, escrevendo h = r²/60 em vez de isolar corretamente h = 60/r².",
      "D": "Combina a inversão algébrica com o erro no coeficiente 120.",
      "E": "Não resulta da relação volumétrica de cilindro e cone, que depende do inverso de r²."
    }
  },
  "2026_p3_q15": {
    "status": "verificada",
    "ideiaChave": "A conservação da agrobiodiversidade requer proteção de habitats, melhoramento genético responsável e preservação do solo e de polinizadores, sendo incompatível com monoculturas extensivas.",
    "passos": [
      "Afirmativa I (V): A preservação de variedades vegetais em áreas protegidas (conservação in situ) mantém a diversidade genética natural.",
      "Afirmativa II (F): Monoculturas reduzem drasticamente a variabilidade genética ao cultivar uma única espécie/variedade em larga escala, agravando a erosão genética.",
      "Afirmativa III (V): O melhoramento genético voltado à resistência a pragas, doenças e mudanças climáticas contribui para a segurança alimentar.",
      "Afirmativa IV (V): A conservação do solo e dos polinizadores é essencial para a sustentabilidade e reprodução dos sistemas agrícolas.",
      "Estão corretas I, III e IV, alternativa D."
    ],
    "alternativasErradas": {
      "A": "Inclui a afirmativa II (monoculturas não promovem diversidade genética) e omite III e IV.",
      "B": "Omite a afirmativa IV, que está correta.",
      "C": "Inclui a afirmativa II (incorreta) e omite I e III.",
      "E": "Inclui a afirmativa II (incorreta) e omite I."
    }
  },
  "2026_p3_q16": {
    "status": "verificada",
    "ideiaChave": "O desmatamento reduz a evapotranspiração (e não a aumenta), enquanto a queima de combustíveis fósseis e a retirada de vegetação elevam a concentração de CO2 na atmosfera.",
    "passos": [
      "1ª afirmativa (F): Com menos árvores, a evapotranspiração diminui (não aumenta), reduzindo a umidade do ar e tendendo a diminuir a formação de nuvens e chuvas.",
      "2ª afirmativa (V): A queima de combustíveis fósseis libera carbono estocado há milhões de anos em uma taxa muito superior à capacidade natural de absorção pelos sumidouros.",
      "3ª afirmativa (V): O desmatamento libera CO2 (especialmente quando há queimada/decomposição) e reduz a biomassa vegetal fotossintetizante, desequilibrando o balanço entre CO2 e O2.",
      "A sequência correta é F – V – V, alternativa B."
    ],
    "alternativasErradas": {
      "A": "Classifica a primeira afirmativa como verdadeira, invertendo o efeito do desmatamento sobre a evapotranspiração.",
      "C": "Inverte a primeira (falsa) e a terceira (verdadeira).",
      "D": "Inverte todas as afirmativas.",
      "E": "Classifica a segunda afirmativa como falsa, negando o impacto da queima de combustíveis fósseis no ciclo do carbono."
    }
  },
  "2026_p3_q17": {
    "status": "verificada",
    "ideiaChave": "Na estrutura A (fenolftaleína incolor), o carbono central faz quatro ligações simples (hibridização sp³, geometria tetraédrica); na estrutura B (forma rosa), esse carbono passa a fazer uma ligação dupla (sp²), zerando os carbonos tetraédricos.",
    "passos": [
      "Na estrutura A, o carbono central ligado aos três anéis benzênicos e ao oxigênio do anel lactona faz 4 ligações simples (sp³ → orientação espacial tetraédrica). Todos os demais carbonos de A (anéis aromáticos e carbonila C=O) são sp². Logo, A tem 1 carbono tetraédrico.",
      "Na estrutura B, o anel lactona abre-se formando um ácido carboxílico e surge uma ligação dupla no carbono central (formando o sistema quinoide). Assim, todos os carbonos de B são sp², resultando em 0 carbonos tetraédricos.",
      "Portanto, a alternativa correta é E."
    ],
    "alternativasErradas": {
      "A": "Incorreta, pois a estrutura A possui 1 carbono com hibridização sp³ (o carbono central ligado ao oxigênio do anel lactona).",
      "B": "Os grupos –OH ligados diretamente aos anéis benzênicos caracterizam a função fenol (não álcool); além disso, B apresenta grupo cetona/quinona.",
      "C": "O grupo –OH ligado ao anel benzênico (fenol) possui caráter ácido (embora mais fraco que o ácido carboxílico), e não básico.",
      "D": "O terceiro anel benzênico de A (fundido à lactona) possui substituintes em carbonos vizinhos, ou seja, nas posições 1,2 (orto), e não 1,3 (meta)."
    }
  },
  "2026_p3_q18": {
    "status": "verificada",
    "ideiaChave": "No daltonismo (herança recessiva ligada ao cromossomo X), o cruzamento entre mulher daltônica ($X^{d}X^{d}$) e homem normal ($X^{D}Y$) gera $100\\%$ de filhos homens daltônicos ($X^{d}Y$) e $100\\%$ de filhas mulheres não daltônicas portadoras ($X^{D}X^{d}$).",
    "passos": [
      "1ª afirmativa (V): Todo filho do sexo masculino recebe o cromossomo $Y$ do pai e um cromossomo $X$ da mãe; como a mãe é $X^{d}X^{d}$, $100\\%$ dos filhos homens serão $X^{d}Y$ (daltônicos).",
      "2ª afirmativa (F): O gene do daltonismo está localizado no cromossomo sexual $X$ (alossomo), e não nos cromossomos autossômicos.",
      "3ª afirmativa (V): Toda filha mulher recebe o cromossomo $X^{D}$ (alelo dominante normal) do pai e $X^{d}$ da mãe, sendo $X^{D}X^{d}$ (portadora, sem manifestar o daltonismo).",
      "A sequência correta é V – F – V, alternativa D."
    ],
    "alternativasErradas": {
      "A": "Considera verdadeira a segunda afirmativa, confundindo cromossomos sexuais com autossômicos.",
      "B": "Considera falsa a primeira afirmativa, embora todos os filhos homens herdem obrigatoriamente $X^{d}$ da mãe daltônica.",
      "C": "Inverte a segunda e a terceira afirmativas.",
      "E": "Inverte todas as afirmativas."
    }
  },
  "2026_p3_q19": {
    "status": "verificada",
    "ideiaChave": "Na Teoria Sintética da Evolução, mutações gênicas criam novos alelos, a recombinação gênica ocorre na reprodução sexuada e mutações cromossômicas frequentemente alteram o fenótipo.",
    "passos": [
      "1ª afirmativa (V): A mutação gênica altera a sequência de nucleotídeos do DNA, sendo a fonte primária de novos alelos nas populações.",
      "2ª afirmativa (F): A recombinação gênica (crossing-over e segregação independente na meiose, além da fecundação) está associada à reprodução sexuada, e não à assexuada.",
      "3ª afirmativa (F): Mutações cromossômicas (numéricas ou estruturais) alteram grandes blocos de genes ou o número de cromossomos e costumam causar mudanças expressivas nas características dos indivíduos (como diversas síndromes).",
      "A sequência correta é V – F – F, alternativa B."
    ],
    "alternativasErradas": {
      "A": "Classifica a segunda afirmativa como verdadeira, associando erroneamente recombinação gênica à reprodução assexuada.",
      "C": "Considera todas as afirmativas verdadeiras.",
      "D": "Inverte a primeira (verdadeira) e a terceira (falsa).",
      "E": "Classifica como verdadeira apenas a segunda afirmativa, que é falsa."
    }
  },
  "2026_p3_q20": {
    "status": "verificada",
    "ideiaChave": "A ligação peptídica é uma ligação amida formada por condensação entre amina e ácido carboxílico com liberação de água; contando os resíduos na cadeia principal da figura, há 7 aminoácidos (não 8).",
    "passos": [
      "1ª afirmativa (V): A ligação peptídica (–CO–NH–) pertence à função orgânica amida.",
      "2ª afirmativa (V): Ela se forma pela reação entre o grupo carboxila (–COOH) de um aminoácido e o grupo amino (–NH2) de outro, com eliminação de uma molécula de H2O.",
      "3ª afirmativa (F): Percorrendo a cadeia principal [–NH–CH(R)–CO–] da esquerda para a direita na figura, identificam-se exatamente 7 resíduos de aminoácidos (Ser, Tyr, Leu, Glu, Gly, Gln, Ala), e não 8.",
      "A sequência correta é V – V – F, alternativa D."
    ],
    "alternativasErradas": {
      "A": "Inverte a segunda e a terceira afirmativas.",
      "B": "Classifica incorretamente a primeira afirmativa como falsa, negando que a ligação peptídica seja uma amida.",
      "C": "Classifica a primeira como falsa e a terceira como verdadeira.",
      "E": "Classifica a segunda afirmativa como falsa, desconsiderando o mecanismo de condensação com eliminação de água."
    }
  },
  "2026_p3_q21": {
    "status": "verificada",
    "ideiaChave": "A hidrogenação quebra ligações π (C=C) por adição de H2, linearizando as cadeias e elevando o ponto de fusão; no triglicerídeo ilustrado há 3 duplas C=C (exigindo 3 mols de H2), e R2 e R3 são isômeros geométricos (cis-trans), não de função.",
    "passos": [
      "Afirmativa I (V): Ao saturar as ligações duplas (especialmente as cis), as cadeias carbônicas tornam-se mais lineares, permitindo melhor empacotamento, interações intermoleculares mais intensas e maior ponto de fusão.",
      "Afirmativa II (V): A hidrogenação é uma reação de adição à dupla ligação C=C na qual se rompe a ligação π (mais fraca) e se formam duas ligações σ C–H.",
      "Afirmativa III (F): O triglicerídeo da figura apresenta apenas 3 ligações duplas C=C (uma em R1, uma em R2 e uma em R3); portanto, consome 3 mols de H2 por mol de triglicerídeo, e não 6 mols (as carbonilas C=O dos ésteres não são hidrogenadas).",
      "Afirmativa IV (F): Os resíduos R2 e R3 pertencem à mesma função orgânica (ésteres de ácidos graxos) e diferem na geometria da dupla ligação (isomeria geométrica cis-trans), não sendo isômeros de função.",
      "Estão corretas apenas I e II, alternativa A."
    ],
    "alternativasErradas": {
      "B": "Inclui a III, que confunde 3 mols de H2 (6 mols de átomos de H) com 6 mols de H2.",
      "C": "Inclui a IV (R2 e R3 não são isômeros de função) e omite a I.",
      "D": "Seleciona justamente as duas afirmativas incorretas (III e IV).",
      "E": "Inclui a IV, que classifica erroneamente a isomeria entre R2 e R3 como de função."
    }
  },
  "2026_p3_q22": {
    "status": "verificada",
    "ideiaChave": "O mapa e a tabela do GBO mostram forte concentração de médicos assalariados formais na Região Sudeste — especialmente no estado de São Paulo, onde se localiza a capital financeira e principal metrópole nacional do país.",
    "passos": [
      "A tabela mostra que a Região Sudeste concentra 80.635 dos 166.183 vínculos formais de médicos clínicos (quase 50% do país).",
      "No mapa de concentração por unidade federativa, o estado de São Paulo aparece na tonalidade mais escura (maior concentração).",
      "Isso reflete a hierarquia urbana brasileira e a polarização exercida por São Paulo, capital financeira do país.",
      "Logo, a alternativa correta é D."
    ],
    "alternativasErradas": {
      "A": "O estado mais escuro no mapa é São Paulo (Região Sudeste), e não um estado da Região Sul.",
      "B": "Os dados mostram o oposto: forte desigualdade e concentração regional (Sudeste com 80.635 vínculos contra 9.336 no Norte).",
      "C": "O próprio título do painel ('Assalariado Formal' e 'Distribuição dos Vínculos') indica que os dados consideram vínculos empregatícios formais.",
      "E": "São Paulo abriga a Grande Metrópole Nacional (não apenas uma metrópole regional), e os dados não tratam de ampliação do capital cultural."
    }
  },
  "2026_p3_q23": {
    "status": "verificada",
    "ideiaChave": "As lentes convergem ou divergem raios luminosos graças à refração da luz ao atravessar interfaces entre meios com índices de refração diferentes (como ar e vidro/resina).",
    "passos": [
      "Quando a luz incide em uma lente esférica, passa do ar para o material transparente da lente e depois retorna ao ar.",
      "Essa mudança de meio altera a velocidade de propagação e desvia a trajetória dos raios luminosos — fenômeno denominado refração.",
      "Portanto, a alternativa correta é A."
    ],
    "alternativasErradas": {
      "B": "Reflexão é o fenômeno básico de funcionamento dos espelhos, não das lentes.",
      "C": "Dispersão é a separação da luz branca em cores por diferença de índice de refração conforme a frequência (como em prismas), sendo um efeito secundário (aberração cromática) em lentes.",
      "D": "Difração é o contorno de obstáculos ou fendas por ondas, não o princípio óptico básico das lentes.",
      "E": "Interferência é a superposição de ondas coerentes, não o mecanismo pelo qual lentes formam imagens."
    }
  },
  "2026_p3_q24": {
    "status": "verificada",
    "ideiaChave": "A cada meia-vida de $6$ horas, a massa radioativamente ativa reduz-se à metade; em $18$ horas transcorrem $3$ meias-vidas, dividindo a massa inicial por $2^{3} = 8$.",
    "passos": [
      "Número de meias-vidas decorridas: $n = \\frac{18\\text{ h}}{6\\text{ h}} = 3$.",
      "Massa restante: $$m = \\frac{m_{0}}{2^{n}} = \\frac{24}{2^{3}} = \\frac{24}{8} = 3\\text{ microgramas}$$",
      "Verificação passo a passo: $24\\,\\mu\\text{g} \\xrightarrow{6\\text{ h}} 12\\,\\mu\\text{g} \\xrightarrow{6\\text{ h}} 6\\,\\mu\\text{g} \\xrightarrow{6\\text{ h}} 3\\,\\mu\\text{g}$.",
      "Logo, a alternativa correta é B."
    ],
    "alternativasErradas": {
      "A": "Corresponderia a mais de $4$ meias-vidas (ou erro de divisão).",
      "C": "Corresponde à massa restante após apenas $2$ meias-vidas ($12$ horas).",
      "D": "Corresponde à massa restante após apenas $1$ meia-vida ($6$ horas).",
      "E": "Corresponde a subtrair $6$ de $24$ (decaimento linear incorreto) em vez de aplicar o decaimento exponencial."
    }
  },
  "2026_p3_q25": {
    "status": "verificada",
    "ideiaChave": "Calcula-se a média aritmética m̄ das cinco taxas regionais de 2022 e aplica-se o modelo de crescimento linear m(t) = m0 + 0,21·t até atingir 3,634.",
    "passos": [
      "Taxas regionais em 2022 (médicos/mil hab.): Norte = 1,34; Nordeste = 1,75; Centro-Oeste = 2,74; Sudeste = 3,22; Sul = 2,82.",
      "Média aritmética em 2022: m̄ = (1,34 + 1,75 + 2,74 + 3,22 + 2,82) / 5 = 11,87 / 5 = 2,374.",
      "Com crescimento linear de 0,21 ao ano: 2,374 + 0,21·t = 3,634.",
      "Resolvendo: 0,21·t = 3,634 − 2,374 = 1,26 → t = 1,26 / 0,21 = 6 anos.",
      "Ano correspondente: 2022 + 6 = 2028, alternativa C."
    ],
    "alternativasErradas": {
      "A": "Em 2026 (t = 4), a média atingiria 2,374 + 4×0,21 = 3,214.",
      "B": "Em 2027 (t = 5), a média atingiria 2,374 + 5×0,21 = 3,424.",
      "D": "Em 2029 (t = 7), a média atingiria 2,374 + 7×0,21 = 3,844.",
      "E": "Em 2030 (t = 8), a média atingiria 2,374 + 8×0,21 = 4,054."
    }
  },
  "2026_p3_q26": {
    "status": "verificada",
    "ideiaChave": "Na 2ª pessoa do singular (tu), o imperativo afirmativo deriva do presente do indicativo sem o 's' final ('cria') e o imperativo negativo deriva integralmente do presente do subjuntivo ('não exponhas'), acompanhados dos possessivos 'teu/teus'.",
    "passos": [
      "Na alternativa C ('Cria diferentes perfis nas redes; não exponhas teus documentos pessoais.'), ambas as orientações reproduzem fielmente dicas presentes no texto.",
      "'Cria' é a forma correta de 2ª pessoa do singular do imperativo afirmativo de 'criar' (tu crias → cria).",
      "'Não exponhas' é a forma correta de 2ª pessoa do singular do imperativo negativo de 'expor' (que tu exponhas → não exponhas).",
      "O pronome possessivo 'teus' mantém a uniformidade de tratamento na 2ª pessoa do singular.",
      "Portanto, a alternativa correta é C."
    ],
    "alternativasErradas": {
      "A": "Além de contrariar o texto (que não proíbe mostrar o cotidiano), emprega formas erradas no imperativo negativo ('não mostra', 'não mente' em vez de 'não mostres', 'não mintas').",
      "B": "Contradiz o texto (que recomenda seguir empresas) e mistura pessoas gramaticais ('adiciona' na 2ª pessoa e 'evite' na 3ª pessoa).",
      "D": "Mistura tratamento: 'pensa' está na 2ª pessoa do singular, mas 'evite' está na 3ª pessoa (o correto seria 'evita').",
      "E": "Mistura pronomes possessivos: usa 'teus' (2ª pessoa) na primeira oração e 'suas' (3ª pessoa) na segunda (o correto seria 'tuas')."
    }
  },
  "2026_p3_q27": {
    "status": "verificada",
    "ideiaChave": "A mecanização e a automação de tarefas produtivas e de atendimento historicamente reduzem a demanda por mão de obra humana em funções repetitivas, como ocorre com operadores de caixa.",
    "passos": [
      "O enunciado contextualiza a extinção ou transformação de profissões pelo avanço tecnológico, exemplificando com operadores de caixa desde os anos 1990 (leitores ópticos, caixas de autoatendimento).",
      "A alternativa D sintetiza corretamente esse processo estrutural: a mecanização das atividades diminui a necessidade de mão de obra.",
      "Portanto, a alternativa correta é D."
    ],
    "alternativasErradas": {
      "A": "Incorreta: leitores de código de barras agilizaram o registro de mercadorias e viabilizaram o autoatendimento, impactando diretamente a profissão.",
      "B": "Exagera o fenômeno: o comércio eletrônico cresceu, mas não ocasionou o fim do comércio físico.",
      "C": "Cartões e Pix são meios de pagamento; por si sós não substituem o trabalho humano, ao contrário da automação dos processos de atendimento.",
      "E": "O ludismo foi um movimento operário do início do século XIX na Inglaterra, e não um movimento da atualidade."
    }
  },
  "2026_p3_q28": {
    "status": "verificada",
    "ideiaChave": "As pirâmides etárias de 1970, 2000 e 2022 evidenciam a Transição Demográfica brasileira: estreitamento da base (menos jovens) e alargamento do topo (mais idosos), reorganizando o mercado de trabalho e criando novas demandas profissionais.",
    "passos": [
      "Afirmativa I (V): A Transição Demográfica brasileira decorre da queda das taxas de mortalidade (melhorias sanitárias, médicas e de higiene) seguida pela queda da natalidade, resultando no envelhecimento populacional.",
      "Afirmativa II (F): Entre 1970 e 2022, houve redução proporcional de jovens (estreitamento da base) e aumento expressivo de idosos (alargamento do topo), e não 'ampliação de jovens e manutenção de idosos'.",
      "Afirmativa III (V): O envelhecimento altera a razão de dependência, o perfil da população economicamente ativa e a organização do mercado formal e previdenciário.",
      "Afirmativa IV (F): Como indica o próprio enunciado, o envelhecimento gera demanda por novas profissões voltadas à saúde, lazer e cuidado de idosos, não mantendo as mesmas demandas de 1970.",
      "Estão corretas apenas I e III, alternativa B."
    ],
    "alternativasErradas": {
      "A": "Inclui a afirmativa II, que contradiz diretamente a leitura das pirâmides etárias.",
      "C": "Seleciona justamente as duas afirmativas incorretas (II e IV).",
      "D": "Inclui a afirmativa IV, que contradiz o próprio texto-base.",
      "E": "Inclui as afirmativas incorretas II e IV e omite a I."
    }
  },
  "2026_p3_q29": {
    "status": "verificada",
    "ideiaChave": "Com base na teoria do espaço geográfico de Milton Santos (fixos e fluxos), a cultura global e o ciberespaço articulam fluxos informacionais, culturais e financeiros que se materializam em metrópoles com alta densidade de infraestrutura.",
    "passos": [
      "1ª afirmativa (V): Os fluxos digitais e culturais (como o fenômeno K-pop/BTS) movimentam capitais, serviços e novas formas de interação espacial.",
      "2ª afirmativa (V): As redes digitais conectam o ciberespaço ao espaço material (por meio de shows, fanmeetings e profissões de mídia/entretenimento), articulando fluxos informacionais, culturais e financeiros.",
      "3ª afirmativa (V): Grandes eventos concentram-se em cidades economicamente dinâmicas e dotadas de densa infraestrutura (transportes, arenas, telecomunicações), conforme o segundo parágrafo do texto.",
      "Todas as afirmativas são verdadeiras (V – V – V), alternativa E."
    ],
    "alternativasErradas": {
      "A": "Classifica erroneamente a primeira e a terceira afirmativas como falsas.",
      "B": "Classifica erroneamente a primeira e a segunda afirmativas como falsas.",
      "C": "Classifica erroneamente a segunda e a terceira afirmativas como falsas.",
      "D": "Classifica a terceira afirmativa como falsa, contradizendo literalmente o segundo parágrafo do texto."
    }
  },
  "2026_p3_q30": {
    "status": "verificada",
    "ideiaChave": "Diferenciam-se orações subordinadas substantivas subjetivas (sujeito de 'é normal' e 'é provável'), adjetiva restritiva (que especifica 'cenário') e substantiva objetiva direta (complemento de 'Descubra').",
    "passos": [
      "Afirmativa I (F): Em 'é normal [que em algum momento haja questionamentos...]', a oração subordinada funciona como sujeito (oração subordinada substantiva subjetiva: '[Isso] é normal'), e não como complemento verbal.",
      "Afirmativa II (V): A oração 'onde 60% dos profissionais estão insatisfeitos com seus empregos atuais' é adjetiva restritiva, especificando/restringindo o substantivo 'cenário'.",
      "Afirmativa III (F): Em 'é provável [que muitos deles já tenham desejado um direcionamento]', a oração também é substantiva subjetiva (sujeito de 'é provável'), e não adjunto.",
      "Afirmativa IV (V): Em 'Descubra [como funciona]', a oração é substantiva objetiva direta, atuando como complemento verbal do verbo transitivo direto 'Descubra'.",
      "Estão corretas apenas II e IV, alternativa D."
    ],
    "alternativasErradas": {
      "A": "Inclui a I, confundindo oração subjetiva com complemento verbal.",
      "B": "Reúne exatamente as duas afirmativas incorretas (I e III).",
      "C": "Inclui a III, confundindo oração subjetiva com adjunto.",
      "E": "Inclui a III (incorreta) e omite a II."
    }
  },
  "2026_p3_q31": {
    "status": "verificada",
    "ideiaChave": "O texto analisa a sociedade do desempenho (e não do pertencimento), afirma que coach e mentor não são profissões regulamentadas e discute a aproximação de seus papéis com processos de criação e revisão de si e do mundo.",
    "passos": [
      "1ª afirmativa (F): O texto refere-se à 'sociedade do desempenho' (Byung-Chul Han), não à sociedade 'com foco em pertencimento', e não menciona religiosos assumindo papéis de coaches ou publicidade da fé.",
      "2ª afirmativa (F): O último parágrafo afirma textualmente que 'Tanto o coach quanto o mentor não são profissões regulamentadas'.",
      "3ª afirmativa (V): Coerente com a discussão do penúltimo parágrafo sobre a articulação de processos de criação e revisão de si e do mundo nas funções contemporâneas.",
      "A sequência correta é F – F – V, alternativa C."
    ],
    "alternativasErradas": {
      "A": "Classifica a segunda afirmativa como verdadeira, contradizendo expressamente a informação de que não são profissões regulamentadas.",
      "B": "Classifica a primeira como verdadeira (extrapolação indevida sobre pertencimento e religiosos) e a terceira como falsa.",
      "D": "Classifica a primeira afirmativa como verdadeira, apesar de não haver menção a pertencimento ou religiosos no texto.",
      "E": "Considera verdadeira apenas a segunda afirmativa, que é explicitamente negada pelo texto."
    }
  },
  "2026_p3_q32": {
    "status": "verificada",
    "ideiaChave": "Tanto a charge ('Eu não durmo') quanto o texto criticam a ideologia do 'empreendedor autônomo' nas plataformas digitais, revelando precarização, ausência de garantias sociais e relação assimétrica favorável às empresas.",
    "passos": [
      "A charge ironiza o discurso de 'ser seu próprio patrão', mostrando entregadores exaustos que nem sequer conseguem dormir.",
      "O texto reforça que não há proteção social nem contratação formal, e que a relação é desigual: o trabalhador apenas aceita ou recusa demandas sob pressão de metas e punições algorítmicas.",
      "A alternativa C traduz fielmente essa crítica: a 'flexibilização' funciona como eufemismo para a perda de direitos e estabilidade, beneficiando unilateralmente as plataformas.",
      "Portanto, a alternativa correta é C."
    ],
    "alternativasErradas": {
      "A": "Contradiz o texto, que descreve o trabalho como intermitente, sob demanda e sem vínculo duradouro.",
      "B": "Contradiz o texto ao afirmar que há mais autonomia e redução da desigualdade; o texto destaca justamente o caráter desigual e controlado dessa relação.",
      "D": "Afirma que os trabalhadores têm autonomia real e estabelecem vínculos empregatícios, quando o texto deixa claro que não há contratação formal nem vínculo patrão-empregado.",
      "E": "Apresenta a precarização como uma 'conquista' histórica por ampliação de direitos, invertendo completamente a tese do texto e da charge."
    }
  },
  "2026_p3_q33": {
    "status": "verificada",
    "ideiaChave": "Na teoria da justiça como equidade de John Rawls, o véu de ignorância é um recurso hipotético para garantir imparcialidade (não alienação capitalista), e a justiça exige igualdade real de oportunidades e atendimento ao princípio da diferença.",
    "passos": [
      "1ª afirmativa (F): O 'véu de ignorância' em Rawls é um exercício mental na 'posição original' para impedir escolhas enviesadas por interesses particulares — não descreve a alienação do trabalhador capitalista (conceito marxista).",
      "2ª afirmativa (V): Sem investimento real em educação básica de qualidade para os mais pobres, há apenas igualdade formal, violando o princípio da igualdade equitativa de oportunidades.",
      "3ª afirmativa (F): Segundo o texto, a precarização e a ausência de direitos trabalhistas na 'uberização' dificilmente passariam pelo crivo do princípio da diferença, não sendo consideradas justas.",
      "A sequência correta é F – V – F, alternativa A."
    ],
    "alternativasErradas": {
      "B": "Inverte todas as afirmativas.",
      "C": "Considera falsa a segunda afirmativa e verdadeira a terceira, contradizendo diretamente o último parágrafo do texto.",
      "D": "Considera todas as afirmativas verdadeiras.",
      "E": "Considera verdadeira apenas a primeira afirmativa, que confunde Rawls com o conceito de alienação."
    }
  },
  "2026_p3_q34": {
    "status": "verificada",
    "ideiaChave": "O valor da arte no mercado contemporâneo depende de validação simbólica e institucional (não apenas de fatores materiais), exige múltiplas competências de gestão do artista e envolve contradições analisadas pela perspectiva decolonial.",
    "passos": [
      "1ª afirmativa (F): O texto explica que o valor econômico e artístico das obras é construído por redes de instituições e especialistas (museus, galerias, curadores, críticos) que detêm poder de consagração simbólica, e não apenas por custos materiais ou antiguidade.",
      "2ª afirmativa (V): No mercado contemporâneo globalizado, o artista precisa conciliar criação artística com gestão de carreira, marketing, redes profissionais e meios digitais.",
      "3ª afirmativa (V): Conforme o último parágrafo, a perspectiva decolonial evidencia a contradição de agentes culturais críticos aos sistemas hegemônicos que dependem desses mesmos sistemas (editais, mercado, instituições) para sobreviver.",
      "A sequência correta é F – V – V, alternativa E."
    ],
    "alternativasErradas": {
      "A": "Classifica a terceira afirmativa como falsa, embora ela reproduza diretamente a análise decolonial do último parágrafo.",
      "B": "Classifica a segunda afirmativa como falsa, desconsiderando a dupla exigência contemporânea sobre o profissional das artes.",
      "C": "Classifica a primeira como verdadeira (ignorando o papel da consagração simbólica e institucional) e a terceira como falsa.",
      "D": "Classifica a primeira como verdadeira e a segunda como falsa."
    }
  },
  "2026_p3_q35": {
    "status": "verificada",
    "ideiaChave": "De acordo com o relatório do Fórum Econômico Mundial e a análise do diretor da FDC, o Brasil enfrenta déficit na formação em STEM e necessita de um plano conjunto entre governo e empresas.",
    "passos": [
      "No 4º e 5º parágrafos, Hugo Tadeu afirma que a formação em STEM 'no Brasil é um grande desafio' (citando que o país não forma tantos engenheiros quanto China, EUA e Dinamarca).",
      "Em seguida, propõe explicitamente: 'Precisamos de um plano de governo, junto com as empresas, para formar mais profissionais na área de STEM'.",
      "A alternativa D sintetiza com precisão essa informação.",
      "Logo, a alternativa correta é D."
    ],
    "alternativasErradas": {
      "A": "O texto não afirma que a IA será responsável pela seleção de funcionários.",
      "B": "Big Data, cibersegurança, IA e machine learning referem-se à digitalização, enquanto a transição para uma 'economia mais verde' é citada como outro fator impulsionador.",
      "C": "O texto diz o contrário: 78% dos trabalhadores buscam qualificação fornecida pelos empregadores, em contraste com o cenário anterior de responsabilidade individual.",
      "E": "O texto diz que 53% dos empregadores priorizarão requalificação tecnológica 'nos próximos cinco anos', e não que a preparação 'precisa de cinco anos' para atender às necessidades."
    }
  },
  "2026_p3_q36": {
    "status": "verificada",
    "ideiaChave": "O emprego das vírgulas no texto envolve diferenciação semântica entre oração reduzida explicativa e restritiva, acúmulo de funções sintáticas de uma vírgula e obrigatoriedade da vírgula após oração adverbial condicional anteposta.",
    "passos": [
      "Afirmativa I (V): A retirada das vírgulas em 'A pesquisa, realizada em 55 países e baseada..., destaca' transformaria a oração reduzida de particípio de explicativa em restritiva, alterando o sentido (passaria a restringir qual pesquisa dentre várias).",
      "Afirmativa II (V): No trecho 'algo que no Brasil é um grande desafio, afirma Hugo Tadeu, diretor do Núcleo de Inovação da FDC', a vírgula após 'desafio' acumula duas funções: encerra o termo explicativo/aposto anterior e separa o discurso da oração de verbo dicendi ('afirma Hugo Tadeu').",
      "Afirmativa III (V): Em 'Se compararmos o Brasil com China, Estados Unidos e Dinamarca, conseguiremos...', a vírgula após 'Dinamarca' é obrigatória por separar uma oração subordinada adverbial condicional anteposta à oração principal.",
      "Afirmativa IV (F): Como as orações coordenadas ligadas por 'e' têm sujeitos diferentes ('Nós precisamos' e 'as empresas precisam'), a gramática normativa prescreve o emprego da vírgula antes do conector 'e'.",
      "Portanto, estão corretas apenas I, II e III, alternativa E."
    ],
    "alternativasErradas": {
      "A": "Considera correta apenas a IV, única afirmativa rejeitada pela análise normativa da questão.",
      "B": "Omite a afirmativa II, que é verdadeira.",
      "C": "Omite a afirmativa I, que é verdadeira (mudança de sentido explicativo para restritivo).",
      "D": "Omite I e III e inclui incorretamente a IV."
    }
  },
  "2026_p3_q37": {
    "status": "verificada",
    "ideiaChave": "O poema de Paulo Leminski utiliza versos livres (não restritos a redondilhas) e constrói um rico campo semântico literário (Camões, Ilíada, Os Lusíadas, Guimarães Rosa, Padre Vieira) com ironia e humor sobre o fazer poético e as batalhas cotidianas.",
    "passos": [
      "Afirmativa I (F): A escansão mostra que o poema não é composto apenas de redondilhas menores (5 sílabas) e maiores (7 sílabas) — por exemplo, 'bi-lhe-tes de fe-li-ci-ta-ções' tem 9 sílabas poéticas e 'fos-sem lu-sí-a-das' tem 4 sílabas (tônica em 'sí'). Trata-se de versos livres.",
      "Afirmativa II (V): O léxico evoca autores e obras consagrados: Camões, Ilíada (Homero), Os Lusíadas, Guimarães Rosa ('rosas'), Padre Antônio Vieira ('vieiras') e seus Sermões.",
      "Afirmativa III (V): O desejo de 'parar de escrever bilhetes de felicitações como se eu fosse camões' e as referências literárias revelam um sujeito lírico poeta (ou aspirante a poeta).",
      "Afirmativa IV (V): 'As ilíadas dos meus dias' remete metaforicamente às lutas e dificuldades cotidianas, aludindo à epopeia sobre a Guerra de Troia.",
      "Estão corretas apenas II, III e IV, alternativa E."
    ],
    "alternativasErradas": {
      "A": "Omite as afirmativas II e III, ambas corretas.",
      "B": "Inclui a afirmativa I (falsa pela métrica irregular dos versos) e omite II e IV.",
      "C": "Omite a afirmativa III, que é correta.",
      "D": "Inclui a afirmativa I (falsa) e omite a IV (verdadeira)."
    }
  },
  "2026_p3_q38_espanhol": {
    "status": "verificada",
    "ideiaChave": "O texto em espanhol destaca que o futuro profissional combina base técnica geral com foco nas competências humanas (soft skills), mas alerta que as distrações da sociedade contemporânea dificultam o pensamento analítico.",
    "passos": [
      "1ª afirmativa (V): O texto aponta a alfabetização técnica como importante, mas enfatiza criatividade, comunicação e empatia, afirmando que a comunicação já é a habilidade mais demandada e que as pessoas sempre precisarão de outras pessoas.",
      "2ª afirmativa (V): O texto ressalta que nem todos precisam dominar programação em profundidade, valorizando quem combina alfabetização técnica geral com criatividade, escuta, empatia e relações humanas.",
      "3ª afirmativa (F): Ao contrário de favorecer, as características contemporâneas (aparelhos, redes sociais, jogos online e anúncios) competem constantemente pela atenção e dificultam o foco necessário ao pensamento analítico.",
      "A sequência correta é V – V – F, alternativa B."
    ],
    "alternativasErradas": {
      "A": "Classifica a segunda afirmativa como falsa, desconsiderando a combinação entre base técnica não excessivamente especializada e forte competência humana descrita no texto.",
      "C": "Classifica a primeira afirmativa como falsa, minimizando o protagonismo dado às soft skills.",
      "D": "Classifica a segunda como falsa e a terceira como verdadeira (invertendo o efeito das redes sociais sobre a atenção).",
      "E": "Classifica a primeira como falsa e a terceira como verdadeira."
    }
  },
  "2026_p3_q39_espanhol": {
    "status": "verificada",
    "ideiaChave": "O texto mostra que os empregos 'verdes' abrangem diversas áreas de forma interdisciplinar e que a agricultura demandará profissionais capazes de unir precisão humana, conhecimento técnico e ferramentas inteligentes, sem prever o desaparecimento das artes pela IA.",
    "passos": [
      "Afirmativa I (V): Na seção 2 ('Trabajos verdes'), a sustentabilidade impulsiona empregos em todos os setores (negócios, ciência, política, direito, arquitetura, urbanismo), valorizando a interdisciplinaridade.",
      "Afirmativa II (F): O texto não restringe o fator humano insubstituível à saúde física; menciona apoio moral, psicoterapeutas, mentores, trabalhos manuais de precisão e narradores de histórias.",
      "Afirmativa III (V): Na seção 4 ('Trabajo manual'), o texto destaca a crescente demanda na agricultura por profissionais (especialmente engenheiros hábeis) que aliem tarefas precisas humanas, aprimoramento técnico constante e domínio de ferramentas inteligentes.",
      "Afirmativa IV (F): Na seção 5 ('Narración de historias'), afirma-se que escritores, poetas, artistas e músicos 'sin duda seguirá siendo necesaria' e 'seguirá siendo esencial', mesmo com os novos desafios trazidos pela IA — não em risco de desaparecimento.",
      "Estão corretas apenas I e III, alternativa C."
    ],
    "alternativasErradas": {
      "A": "Considera correta apenas a II, que restringe indevidamente o fator humano à saúde física.",
      "B": "Omite a afirmativa I, que está claramente respaldada pela seção 2 do texto.",
      "D": "Inclui a IV, que contradiz a seção 5 ao prever risco de desaparecimento das artes narrativas.",
      "E": "Inclui as afirmativas incorretas II e IV e omite a III."
    }
  },
  "2026_p3_q40_espanhol": {
    "status": "verificada",
    "ideiaChave": "Leitura multimodal comparativa em espanhol: aproximação simbólica do Texto 01 (síntese verbo-visual) à 'poesia visual' e do Texto 02 (cena cotidiana reflexiva) à 'crônica'.",
    "passos": [
      "No Texto 01 (Sergio Duce), a relação entre trabalho e indivíduo é condensada em três palavras ('obligación', 'vocación', 'pasión') integradas a um esquema gráfico minimalista, evocando mecanismos da poesia visual.",
      "No Texto 02 (René Merino), um diálogo breve durante o café da manhã transforma um episódio corriqueiro em reflexão irônica sobre o trabalho indesejado, traço aproximado pela banca ao gênero crônica.",
      "Assim, a alternativa oficial é E."
    ],
    "alternativasErradas": {
      "A": "O Texto 01 não constrói uma crítica contundente em contexto de relação interpessoal (mostra apenas um indivíduo em três atitudes diante do trabalho).",
      "B": "O Texto 01 não estrutura um efeito crítico baseado em relação linguística de causa-efeito.",
      "C": "Embora o Texto 01 ilustre a diferença entre obrigação, vocação e paixão, a banca não validou essa alternativa como gabarito oficial.",
      "D": "Nenhuma das publicações apresenta articulação 'totalmente positiva' independentemente dos fatores situacionais."
    },
    "aviso": "Ponto de atenção: a analogia que aproxima o Texto 02 (cartum de quadro único) ao gênero 'crônica' é bastante interpretativa, e a alternativa C também dialoga parcialmente com a progressão ilustrada no Texto 01. O gabarito oficial da UFSM manteve a alternativa E."
  },
  "2026_p3_q38_ingles": {
    "status": "verificada",
    "ideiaChave": "O relatório do WEF projeta 170 milhões de novos empregos (14% do emprego atual), 92 milhões de postos deslocados e um saldo líquido de 78 milhões, sob impacto de tecnologia, transição verde e mudanças econômicas e demográficas.",
    "passos": [
      "Afirmativa I (V): Confirma literalmente o 1º parágrafo ('About 170 million new jobs will be created by global macro trends this decade').",
      "Afirmativa II (V): Confirma literalmente o 2º parágrafo ('driven by technological development, the green transition, economic and demographic shifts, the global labour market is being reshaped').",
      "Afirmativa III (F): Os 170 milhões de empregos criados equivalem a 14% do emprego atual, mas como 92 milhões serão deslocados, não representam um aumento líquido de 14% na taxa de empregabilidade (o aumento líquido é de 78 milhões).",
      "Afirmativa IV (F): Os postos substituídos/deslocados são 92 milhões ('92 million roles will be displaced'), enquanto 78 milhões correspondem ao aumento líquido ('net employment increase').",
      "Estão corretas apenas I e II, alternativa B."
    ],
    "alternativasErradas": {
      "A": "Omite a afirmativa II, que é uma tradução direta do segundo parágrafo.",
      "C": "Inclui a III (confunde criação bruta de 14% com aumento líquido) e omite a I.",
      "D": "Inclui a IV (troca 92 milhões deslocados por 78 milhões de saldo líquido) e omite a I.",
      "E": "Inclui as duas afirmativas incorretas (III e IV) e omite a II."
    }
  },
  "2026_p3_q39_ingles": {
    "status": "verificada",
    "ideiaChave": "O sufixo '-ing' forma verbos no Present Continuous quando acompanhado do auxiliar 'to be' ('are growing', 'is increasing'), mas atua em substantivos compostos/modificadores em 'machine learning specialists' e 'building construction workers'.",
    "passos": [
      "1ª afirmativa (V): Em 'Some jobs are growing fast' (ℓ. 20) e 'demand ... is quickly increasing' (ℓ. 23), há auxiliar 'to be' + verbo com '-ing', formando o tempo Present Continuous.",
      "2ª afirmativa (F): Em 'AI and machine learning specialists' (ℓ. 25), 'learning' não forma Present Continuous (não há verbo 'to be'); compõe o termo 'machine learning' (aprendizado de máquina), que modifica o substantivo 'specialists'.",
      "3ª afirmativa (F): Em 'building construction workers' (ℓ. 40-41), 'workers' é o substantivo núcleo ('trabalhadores'), e 'building construction' atua como modificador/adjetivo (não o contrário).",
      "A sequência correta é V – F – F, alternativa D."
    ],
    "alternativasErradas": {
      "A": "Inverte a primeira e a segunda afirmativas.",
      "B": "Classifica a segunda afirmativa como verdadeira, confundindo o modificador 'machine learning' com um verbo no Present Continuous.",
      "C": "Considera verdadeira apenas a terceira afirmativa, que inverte as classes gramaticais de 'building' e 'workers'.",
      "E": "Classifica a primeira como falsa e a segunda e terceira como verdadeiras."
    }
  },
  "2026_p3_q40_ingles": {
    "status": "verificada",
    "ideiaChave": "Na leitura do gráfico de barras do Fórum Econômico Mundial (2025–2030), 'Completion of apprenticeships' (17%) ocupa exatamente a quinta posição entre os mecanismos de avaliação priorizados pelos empregadores.",
    "passos": [
      "Listando os itens do gráfico em ordem decrescente: 1º Evaluation of work experience (81%), 2º Pre-employment tests (48%), 3º Completion of a university degree (43%), 4º Psychometric profiling (34%), 5º Completion of apprenticeships (17%).",
      "Portanto, a conclusão de estágios/aprendizagens ('Completion of apprenticeships') é o quinto mecanismo mais mensurado/priorizado.",
      "Logo, a alternativa correta é D."
    ],
    "alternativasErradas": {
      "A": "O gráfico trata de mecanismos de avaliação de habilidades pelos empregadores ('skill assessment mechanisms'), e não de autoavaliação ('self-assessment').",
      "B": "A avaliação da experiência no trabalho (81%) é a MAIS priorizada, e não a menos priorizada.",
      "C": "A formação universitária ('Completion of a university degree') corresponde a 43%, enquanto 48% refere-se a testes pré-contratação ('Pre-employment tests').",
      "E": "A taxa de empregadores que não avaliam habilidades ('We do not assess skills') é de 4%, e não 12% (12% corresponde à terceirização para empresas de recrutamento)."
    }
  }
};
