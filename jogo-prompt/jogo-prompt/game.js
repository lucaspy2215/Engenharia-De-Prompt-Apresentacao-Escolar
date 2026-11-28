const $ = (id) => document.getElementById(id);

const escola = /(elp[ií]dio|prata|col[ée]gio)/i;
const tem = (re) => (texto) => re.test(texto);

const temas = [
  { titulo: "Origem e fundação do colégio", chave: /(funda|origem|in[ií]cio|inaugura|cria[cç][aã]o|surgi|come[cç]o)/i },
  { titulo: "A origem do nome Elpídio de Almeida", chave: /(elp[ií]dio|nome|patrono|homenage)/i },
  { titulo: "O prédio e a arquitetura", chave: /(pr[eé]dio|arquitet|constru|instala[cç][oõ]es|espa[cç]o)/i },
  { titulo: "Tradições, eventos e projetos", chave: /(tradi[cç]|evento|projeto|festa|feira|gincana|desfile|cultura)/i },
  { titulo: "Ex-alunos e personagens marcantes", chave: /(ex-?alunos|alunos|professores|personagens|diretor|egressos|marcante)/i },
];

const criterios = [
  { nome: "Tema", teste: (t, tema) => escola.test(t) && tema.chave.test(t),
    acerto: "Citou o colégio e o tema escolhido.",
    erro: "Cite o colégio e o tema. A IA precisa saber de qual escola e de qual assunto você fala." },
  { nome: "Objetivo", teste: tem(/(explique|escreva|crie|resuma|liste|compare|gere|elabore|fa[cç]a|monte|produza|conte|descreva|organize)/i),
    acerto: "Disse com clareza o que a IA deve fazer.",
    erro: "Comece com um verbo de ação, como “Escreva…” ou “Resuma…”." },
  { nome: "Papel", teste: tem(/(aja como|atue como|haja como|voc[eê] [eé] (um|uma)|na pele de)/i),
    acerto: "Deu um papel à IA, o que melhora o tom e a profundidade.",
    erro: "Dê um papel à IA. Tente “Aja como um historiador local…”." },
  { nome: "Contexto", teste: tem(/(trabalho|projeto|apresenta[cç][aã]o|aula|pesquisa|preciso|estou|sou |quero|feira|semin[aá]rio|prova)/i),
    acerto: "Explicou o contexto da sua necessidade.",
    erro: "Diga para que você precisa da resposta (trabalho, aula, apresentação)." },
  { nome: "Público", teste: tem(/(p[uú]blico|alunos|estudantes|crian[cç]as|jovens|professores|visitantes|leitores|turma|ensino m[eé]dio|ensino fundamental|comunidade|pais)/i),
    acerto: "Definiu quem vai ler a resposta.",
    erro: "Diga quem vai ler: alunos do 1º ano, visitantes, a comunidade…" },
  { nome: "Formato", teste: tem(/(tabela|lista|t[oó]picos|passo a passo|resumo|par[aá]grafo|linha do tempo|post|roteiro|e-?mail|entrevista|texto|slides|cartaz)/i),
    acerto: "Pediu um formato para a resposta.",
    erro: "Peça um formato: linha do tempo, lista, texto curto…" },
  { nome: "Exemplo", teste: tem(/(exemplo|por exemplo|modelo|no estilo|igual a|assim:)/i),
    acerto: "Usou um exemplo para guiar a IA.",
    erro: "Mostre um modelo do que você espera. Isso ajuda a IA a acertar o estilo." },
  { nome: "Limites", teste: tem(/(\d+\s*(palavras|linhas|par[aá]grafos|t[oó]picos|itens|minutos|caracteres)|no m[aá]ximo|m[aá]ximo de|sem g[ií]rias|evite|tom |linguagem|curto|breve)/i),
    acerto: "Definiu limites de tamanho ou tom.",
    erro: "Diga o tamanho (ex.: 150 palavras) ou o tom (ex.: formal)." },
  { nome: "Precisão", teste: tem(/(fontes|refer[eê]ncias|n[aã]o invente|confirme|verifique|se n[aã]o (souber|tiver)|dados reais|fatos)/i),
    acerto: "Cuidou da precisão, pedindo fontes ou que a IA não invente.",
    erro: "Em história, peça fontes e diga “se não souber, avise”." },
];

const referencia = (t) =>
  `Aja como um historiador local. Estou fazendo um trabalho escolar e preciso que você escreva um texto de até 150 palavras sobre "${t.titulo}" no Colégio Estadual Doutor Elpídio de Almeida (Estadual da Prata), para alunos do ensino médio, em formato de linha do tempo e com tom formal. Siga este exemplo: "Ano – acontecimento". Cite as fontes e, se não souber algo, avise em vez de inventar.`;

// Para usar uma IA, troque o corpo desta função por uma chamada ao seu backend,
// mantendo o retorno { nota, itens: [{ nome, ok, msg }] }.
async function avaliar(texto, tema) {
  const itens = criterios.map((c) => {
    const ok = c.teste(texto, tema);
    return { nome: c.nome, ok, msg: ok ? c.acerto : c.erro };
  });
  const nota = Math.round((itens.filter((i) => i.ok).length * 10) / itens.length);
  return { nota, itens };
}

const passo = (n) => document.querySelectorAll(".passos li").forEach((li, i) => li.classList.toggle("on", i < n));

function mostrar({ nota, itens }) {
  const [titulo, resumo] =
    nota >= 8 ? ["Mestre do Prompt", "Você entendeu os fundamentos de um bom prompt."] :
    nota >= 5 ? ["Quase lá", "Você entendeu parte dos fundamentos. Ajuste o que faltou e tente de novo."] :
                ["Vamos treinar", "Ainda faltam fundamentos. Use as pistas e tente de novo."];
  const resultado = `Tirei ${nota}/10 no Desafio do Prompt! Teste você também: ${location.href}`;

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
    <h3>Um prompt de referência</h3>
    <blockquote>${referencia(temaAtual)}</blockquote>
    <div class="acoes">
      <button class="btn" id="de-novo">Melhorar meu prompt</button>
      <button class="btn alt" id="novo-tema">Novo tema</button>
      <button class="btn alt" id="copiar">Copiar resultado</button>
      <a class="btn alt" target="_blank" rel="noopener" href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(location.href)}">Compartilhar no LinkedIn</a>
    </div>`;
  $("resultado").hidden = false;
  passo(3);
  setTimeout(() => ($("arco").style.strokeDashoffset = 339.3 * (1 - nota / 10)), 50);
  $("resultado").scrollIntoView({ behavior: "smooth" });

  $("de-novo").onclick = () => { $("resultado").hidden = true; passo(2); $("prompt").focus(); };
  $("novo-tema").onclick = () => {
    $("resultado").hidden = $("desafio").hidden = true;
    $("prompt").value = "";
    $("contador").textContent = "0 palavras";
    document.querySelectorAll(".chip").forEach((c) => c.classList.remove("on"));
    passo(1);
    $("jogo").scrollIntoView({ behavior: "smooth" });
  };
  $("copiar").onclick = async (e) => {
    try { await navigator.clipboard.writeText(resultado); e.target.textContent = "Copiado!"; }
    catch { e.target.textContent = "Não foi possível copiar"; }
  };
}

let temaAtual;

$("temas").innerHTML = temas.map((t, i) => `<button class="chip" data-i="${i}">${t.titulo}</button>`).join("");

$("temas").onclick = (e) => {
  const botao = e.target.closest(".chip");
  if (!botao) return;
  temaAtual = temas[botao.dataset.i];
  document.querySelectorAll(".chip").forEach((c) => c.classList.toggle("on", c === botao));
  $("tema-escolhido").textContent = temaAtual.titulo;
  $("desafio").hidden = false;
  $("resultado").hidden = true;
  passo(2);
};

$("prompt").oninput = () => {
  const texto = $("prompt").value.trim();
  $("contador").textContent = `${texto ? texto.split(/\s+/).length : 0} palavras`;
};

$("enviar").onclick = async () => {
  const texto = $("prompt").value.trim();
  if (texto.split(/\s+/).length < 3) return alert("Escreva seu prompt antes de avaliar.");
  mostrar(await avaliar(texto, temaAtual));
};
