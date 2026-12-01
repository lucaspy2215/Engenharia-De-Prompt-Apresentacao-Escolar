
const $ = (id) => document.getElementById(id);

const paraiba =
  /(para[ií]ba|paraiban[oa]s?|campina grande|jo[aã]o pessoa|cabaceiras|areia|sousa|patos|cajazeiras|nordeste)/i;
const tem = (re) => (texto) => re.test(texto);

const temas = [
  {
    titulo: "História da Paraíba e marcos políticos",
    chave:
      /(hist[oó]ria|funda[cç][aã]o|1930|revolu[cç][aã]o|jo[aã]o pessoa|bandeira|nego|capitania|prov[ií]ncia|independ[eê]ncia|marco)/i,
    exemploRef: `Aja como um historiador especialista no Nordeste. Estou preparando uma apresentação escolar e preciso que você escreva um resumo de até 160 palavras sobre os principais marcos da história da Paraíba (da fundação à Revolução de 1930), para estudantes do ensino médio, em formato de linha do tempo e com tom didático. Siga o modelo: "Ano – fato histórico". Cite fontes confiáveis e, se não souber algo, avise em vez de inventar.`,
  },
  {
    titulo: "Personalidades e nomes famosos",
    chave:
      /(famos[oa]s?|personalidade|ariano suassuna|augusto dos anjos|celso furtado|epit[aá]cio pessoa|jackson do pandeiro|elba ramalho|chico c[eé]sar|pedro am[eé]rico|n[ií]sia|biografia|nome)/i,
    exemploRef: `Aja como um biógrafo e pesquisador cultural. Estou montando um painel para feira estudantil e quero que você liste 5 personalidades famosas nascidas na Paraíba (como Ariano Suassuna, Augusto dos Anjos e Celso Furtado), explicando a área de atuação e o legado de cada uma, para jovens de 15 a 18 anos, em tópicos objetivos de no máximo 180 palavras no total. Use o formato: "Nome (Área) – principal contribuição". Baseie-se apenas em fatos comprovados.`,
  },
  {
    titulo: "Jogadores e destaques no esporte",
    chave:
      /(jogador|jogadores|futebol|esporte|atleta|hulk|givanildo|matheus cunha|douglas santos|kaio jorge|tiquinho|sele[cç][aã]o|olimp[ií]ada|campe[aã]o)/i,
    exemploRef: `Aja como um jornalista esportivo. Estou criando um conteúdo para apresentação na escola e preciso que você compare a trajetória de 4 jogadores de futebol paraibanos que ganharam destaque nacional e internacional (como Hulk, Matheus Cunha e Douglas Santos), para público jovem, em uma tabela com colunas: Jogador, Cidade natal, Clubes/Seleção e Principal conquista. Limite a 150 palavras, tom informativo, sem inventar estatísticas.`,
  },
  {
    titulo: "Artistas, música e cultura popular",
    chave:
      /(artista|artistas|cultura|m[uú]sica|literatura|cordel|cinema|arte|forr[oó]|xilogravura|teatro|chico c[eé]sar|elba|jackson|sivuca|z[eé] ramalho|juliette)/i,
    exemploRef: `Aja como um curador cultural da Paraíba. Preciso elaborar um roteiro curto de até 150 palavras sobre a riqueza artística da Paraíba na música, literatura e cinema, destinado a visitantes de uma mostra cultural, em 4 tópicos claros e tom envolvente. Siga o exemplo: "Expressão cultural – artistas e impacto". Cite referências reais e avise caso algum dado precise de confirmação.`,
  },
  {
    titulo: "O Maior São João do Mundo e tradições",
    chave:
      /(s[aã]o jo[aã]o|junin[oa]|quadrilha|forr[oó]|parque do povo|campina grande|festa|tradi[cç][aã]o|culin[aá]ria|arraial)/i,
    exemploRef: `Aja como um pesquisador de cultura popular nordestina. Estou fazendo um trabalho sobre turismo e identidade cultural e quero que você explique como surgiu e cresceu O Maior São João do Mundo em Campina Grande, na Paraíba, para estudantes e turistas, em 3 parágrafos curtos (máximo de 160 palavras) com tom acolhedor. Use o padrão: "Origem / Estrutura / Impacto cultural". Não invente números sem fonte.`,
  },
  {
    titulo: "Projetos e criações que ganharam o mundo",
    chave:
      /(projeto|projetos|fora|internacional|mundo|tecnologia|cinema|cabaceiras|hollywood|pesquisa|inova[cç][aã]o|ufcg|ufpb|exporta|pr[eê]mio)/i,
    exemploRef: `Aja como um jornalista de ciência, cultura e inovação. Estou preparando uma palestra estudantil e quero que você liste 4 projetos, polos ou produções nascidas na Paraíba que ganharam projeção fora do estado e no exterior (como o polo audiovisual de Cabaceiras e pesquisas tecnológicas de Campina Grande), para alunos do ensino médio, em lista numerada de até 170 palavras. Modelo: "Projeto/Iniciativa – alcance fora da Paraíba". Cite fontes verificáveis.`,
  },
];

const criterios = [
  {
    nome: "Recorte da Paraíba",
    teste: (t, tema) => paraiba.test(t) && tema.chave.test(t),
    acerto: "Conectou claramente o pedido à Paraíba e ao tema escolhido.",
    erro: "Cite a Paraíba (ou uma cidade paraibana) e palavras ligadas ao tema escolhido para evitar respostas genéricas.",
  },
  {
    nome: "Objetivo",
    teste: tem(
      /(explique|escreva|crie|resuma|liste|compare|gere|elabore|fa[cç]a|monte|produza|conte|descreva|organize|apresente)/i,
    ),
    acerto: "Disse com clareza o que a IA deve fazer.",
    erro: "Comece com um verbo de ação direto, como “Explique…”, “Liste…” ou “Compare…”.",
  },
  {
    nome: "Papel",
    teste: tem(
      /(aja como|atue como|haja como|voc[eê] [eé] (um|uma)|na pele de|como um especialista)/i,
    ),
    acerto: "Deu um papel à IA, melhorando a profundidade e o vocabulário.",
    erro: "Atribua um papel à IA. Tente “Aja como um historiador paraibano…” ou “Atue como jornalista cultural…”.",
  },
  {
    nome: "Contexto",
    teste: tem(
      /(trabalho|projeto|apresenta[cç][aã]o|aula|pesquisa|preciso|estou|sou |quero|feira|semin[aá]rio|mostra|palestra|roteiro)/i,
    ),
    acerto: "Explicou o contexto em que a resposta será usada.",
    erro: "Explique a situação real (trabalho escolar, feira cultural, apresentação em sala).",
  },
  {
    nome: "Público",
    teste: tem(
      /(p[uú]blico|alunos|estudantes|crian[cç]as|jovens|professores|visitantes|leitores|turma|ensino m[eé]dio|ensino fundamental|comunidade|turistas|banca)/i,
    ),
    acerto: "Definiu quem vai ler ou assistir à resposta.",
    erro: "Informe quem é o público (estudantes do ensino médio, visitantes, colegas de turma…).",
  },
  {
    nome: "Formato",
    teste: tem(
      /(tabela|lista|t[oó]picos|passo a passo|resumo|par[aá]grafo|linha do tempo|post|roteiro|e-?mail|entrevista|texto|slides|cartaz|mapa)/i,
    ),
    acerto: "Especificou o formato de saída desejado.",
    erro: "Peça um formato estruturado: linha do tempo, tabela, lista em tópicos ou parágrafos curtos.",
  },
  {
    nome: "Exemplo",
    teste: tem(
      /(exemplo|por exemplo|modelo|no estilo|igual a|assim:|padr[aã]o:|siga o)/i,
    ),
    acerto: "Mostrou um exemplo ou modelo para guiar a resposta.",
    erro: "Inclua um modelo curto de como cada item deve aparecer (ex.: “Nome – contribuição”).",
  },
  {
    nome: "Limites",
    teste: tem(
      /(\d+\s*(palavras|linhas|par[aá]grafos|t[oó]picos|itens|minutos|caracteres)|no m[aá]ximo|m[aá]ximo de|sem g[ií]rias|evite|tom |linguagem|curto|breve|objetiv)/i,
    ),
    acerto: "Definiu limites de tamanho, estrutura ou tom.",
    erro: "Defina restrições claras, como máximo de palavras, quantidade de tópicos ou tom didático.",
  },
  {
    nome: "Precisão",
    teste: tem(
      /(fontes|refer[eê]ncias|n[aã]o invente|confirme|verifique|se n[aã]o (souber|tiver)|dados reais|fatos|comprovad)/i,
    ),
    acerto:
      "Cuidou da confiabilidade, pedindo fontes ou que a IA não invente dados.",
    erro: "Peça fontes reais e diga “se não souber, avise em vez de inventar”.",
  },
];

async function avaliar(texto, tema) {
  const itens = criterios.map((c) => {
    const ok = c.teste(texto, tema);
    return { nome: c.nome, ok, msg: ok ? c.acerto : c.erro };
  });
  const nota = Math.round(
    (itens.filter((i) => i.ok).length * 10) / itens.length,
  );
  return { nota, itens };
}

const passo = (n) =>
  document
    .querySelectorAll(".passos li")
    .forEach((li, i) => li.classList.toggle("on", i < n));

function mostrar({ nota, itens }) {
  const [titulo, resumo] =
    nota >= 8
      ? [
          "Mestre do Prompt Paraibano",
          "Excelente! Seu prompt tem contexto regional, clareza e critérios sólidos.",
        ]
      : nota >= 5
        ? [
            "Bom começo",
            "Você acertou parte dos fundamentos. Ajuste os pontos em vermelho e teste novamente.",
          ]
        : [
            "Vamos afiar esse prompt",
            "Ainda faltam elementos essenciais. Abra as pistas acima e tente de novo.",
          ];
  const resultado = `Tirei ${nota}/10 no Desafio do Prompt sobre a Paraíba! Teste você também: ${location.href}`;

  $("resultado").innerHTML = `
    <h2>Sua avaliação</h2>
    <div class="topo">
      <div class="anel">
        <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54"/><circle id="arco" cx="60" cy="60" r="54"/></svg>
        <strong>${nota}<small>/10</small></strong>
      </div>
      <div><h3>${titulo}</h3><p>${resumo}</p></div>
    </div>
    <ul class="itens">${itens.map((i) => `<li class="${i.ok ? "ok" : "no"}"><b>${i.nome}</b><span>${i.msg}</span></li>`).join("")}</ul>
    <h3>Um prompt de referência para este tema</h3>
    <blockquote>${temaAtual.exemploRef}</blockquote>
    <div class="acoes">
      <button class="btn" id="de-novo">Melhorar meu prompt</button>
      <button class="btn alt" id="novo-tema">Escolher outro tema</button>
      <button class="btn alt" id="copiar">Copiar resultado</button>
      <a class="btn alt" target="_blank" rel="noopener" href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(location.href)}">Compartilhar no LinkedIn</a>
    </div>`;
  $("resultado").hidden = false;
  passo(3);
  setTimeout(
    () => ($("arco").style.strokeDashoffset = 339.3 * (1 - nota / 10)),
    50,
  );
  $("resultado").scrollIntoView({ behavior: "smooth" });

  $("de-novo").onclick = () => {
    $("resultado").hidden = true;
    passo(2);
    $("prompt").focus();
  };
  $("novo-tema").onclick = () => {
    $("resultado").hidden = $("desafio").hidden = true;
    $("prompt").value = "";
    $("contador").textContent = "0 palavras";
    document.querySelectorAll(".chip").forEach((c) => c.classList.remove("on"));
    passo(1);
    $("jogo").scrollIntoView({ behavior: "smooth" });
  };
  $("copiar").onclick = async (e) => {
    try {
      await navigator.clipboard.writeText(resultado);
      e.target.textContent = "Copiado!";
    } catch {
      e.target.textContent = "Não foi possível copiar";
    }
  };
}

let temaAtual;
$("temas").innerHTML = temas
  .map((t, i) => `<button class="chip" data-i="${i}">${t.titulo}</button>`)
  .join("");

$("temas").onclick = (e) => {
  const botao = e.target.closest(".chip");
  if (!botao) return;
  temaAtual = temas[botao.dataset.i];
  document
    .querySelectorAll(".chip")
    .forEach((c) => c.classList.toggle("on", c === botao));
  $("tema-escolhido").textContent = temaAtual.titulo;
  $("desafio").hidden = false;
  $("resultado").hidden = true;
  passo(2);
};

$("prompt").oninput = () => {
  const texto = $("prompt").value.trim();
  $("contador").textContent =
    `${texto ? texto.split(/\s+/).length : 0} palavras`;
};

$("enviar").onclick = async () => {
  const texto = $("prompt").value.trim();
  if (texto.split(/\s+/).filter(Boolean).length < 3)
    return alert(
      "Escreva seu prompt com pelo menos 3 palavras antes de avaliar.",
    );
  mostrar(await avaliar(texto, temaAtual));
};

