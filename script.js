const R = "#c8102e",
  K = "#111",
  W = "#fff";

const $ = (id) => document.getElementById(id);

// 1. 8 DICAS COM CATEGORIA
const dicas = [
  {
    categoria: "clareza",
    titulo: "Defina o objetivo",
    texto:
      "Diga exatamente o que você quer: resumir, criar, corrigir, comparar. Pedir “ajuda” sozinho gera resposta solta.",
    exemplo:
      "Reescreva meu resumo profissional para vaga de estágio em desenvolvimento de sistemas, destacando projetos práticos.",
    svg: `<circle cx="160" cy="65" r="50" fill="${W}" stroke="${K}" stroke-width="6"/><circle cx="160" cy="65" r="30" fill="${R}"/><circle cx="160" cy="65" r="10" fill="${K}"/><path d="M160 65L250 15" stroke="${K}" stroke-width="5"/>`,
  },
  {
    categoria: "contexto",
    titulo: "Dê um papel à IA",
    texto:
      "Peça para ela agir como especialista. Isso muda o vocabulário, o rigor e o foco da resposta.",
    exemplo:
      "Aja como um professor de programação paciente e explique funções em JavaScript com exemplos simples.",
    svg: `<circle cx="160" cy="45" r="22" fill="${K}"/><path d="M110 120Q160 55 210 120Z" fill="${R}"/><rect x="132" y="22" width="56" height="10" fill="${W}"/>`,
  },
  {
    categoria: "contexto",
    titulo: "Conte o contexto",
    texto:
      "Quem é você, qual é a situação e o que já foi tentado. Contexto evita respostas fora da realidade.",
    exemplo:
      "Sou estudante de ADS e já sei HTML, CSS e JavaScript básico. Quero estruturar melhor uma página interativa.",
    svg: `<rect x="40" y="20" width="240" height="90" fill="${W}" stroke="${K}" stroke-width="5"/><rect x="60" y="40" width="140" height="10" fill="${R}"/><rect x="60" y="62" width="200" height="10" fill="${K}"/><rect x="60" y="84" width="170" height="10" fill="${K}"/>`,
  },
  {
    categoria: "contexto",
    titulo: "Fale quem vai ler",
    texto:
      "O público define o tom. A mesma explicação muda para iniciante, colega de turma ou cliente.",
    exemplo:
      "Explique o que é uma API REST para um colega iniciante que nunca fez requisição HTTP.",
    svg: `<circle cx="100" cy="50" r="18" fill="${K}"/><circle cx="160" cy="50" r="18" fill="${R}"/><circle cx="220" cy="50" r="18" fill="${K}"/><path d="M70 115Q100 70 130 115ZM130 115Q160 70 190 115ZM190 115Q220 70 250 115Z" fill="${K}"/>`,
  },
  {
    categoria: "formato",
    titulo: "Peça um formato",
    texto:
      "Tabela, lista, passo a passo, e-mail, código. Dizendo o formato, você já recebe mais organizado.",
    exemplo:
      "Compare HTML/CSS/JS puro e React em uma tabela com 3 colunas: curva inicial, manutenção e caso de uso.",
    svg: `<rect x="50" y="20" width="220" height="90" fill="${W}" stroke="${K}" stroke-width="5"/><rect x="50" y="20" width="220" height="24" fill="${R}"/><path d="M123 20V110M197 20V110M50 66H270" stroke="${K}" stroke-width="4"/>`,
  },
  {
    categoria: "clareza",
    titulo: "Dê exemplos",
    texto:
      "Mostre um modelo do que você espera. A IA imita o padrão e acerta o estilo mais rápido.",
    exemplo:
      "Escreva títulos curtos assim: 'Prompt bom, resposta boa'. Agora crie 3 títulos sobre revisar código.",
    svg: `<rect x="40" y="30" width="100" height="70" fill="${W}" stroke="${K}" stroke-width="5"/><path d="M160 65h30m-10-12l12 12-12 12" stroke="${R}" stroke-width="6" fill="none"/><rect x="200" y="30" width="80" height="70" fill="${R}"/>`,
  },
  {
    categoria: "clareza",
    titulo: "Defina limites",
    texto:
      "Tamanho, tom, o que evitar. Limites mantêm a resposta objetiva e dentro do que você precisa.",
    exemplo:
      "Responda em no máximo 120 palavras, tom direto, sem gírias excessivas e sem alterar funções existentes.",
    svg: `<rect x="40" y="35" width="240" height="60" fill="${W}" stroke="${K}" stroke-width="5"/><path d="M40 65H280" stroke="${R}" stroke-width="5" stroke-dasharray="14 8"/><path d="M40 20v90M280 20v90" stroke="${K}" stroke-width="6"/>`,
  },
  {
    categoria: "formato",
    titulo: "Refine em etapas",
    texto:
      "A primeira resposta é um rascunho. Peça ajustes: “mais curto”, “mais claro”, “adicione casos de borda”.",
    exemplo:
      "Boa base. Agora aponte possíveis bugs desse código e mostre apenas o trecho corrigido.",
    svg: `<path d="M60 100H110V75H160V50H210V25H260" stroke="${K}" stroke-width="6" fill="none"/><circle cx="60" cy="100" r="9" fill="${R}"/><circle cx="160" cy="75" r="9" fill="${R}"/><circle cx="260" cy="25" r="11" fill="${R}"/>`,
  },
];

function renderDicas(filtro = "todas") {
  const listaFiltrada =
    filtro === "todas" ? dicas : dicas.filter((d) => d.categoria === filtro);
  $("tips").innerHTML = listaFiltrada
    .map((d) => {
      const idxReal = dicas.indexOf(d);
      return `
        <article class="tip">
          <svg viewBox="0 0 320 130" aria-hidden="true">${d.svg}</svg>
          <div class="tip-body">
            <span class="n">DICA ${String(idxReal + 1).padStart(2, "0")}</span>
            <h3>${d.titulo}</h3>
            <p>${d.texto}</p>
            <div class="ex">${d.exemplo}</div>
            <button class="btn sm copy-btn" type="button" data-text="${d.exemplo.replace(/"/g, "&quot;")}">Copiar exemplo</button>
          </div>
        </article>
      `;
    })
    .join("");
}

$("filtros-dicas").onclick = (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document
    .querySelectorAll("#filtros-dicas .chip")
    .forEach((c) => c.classList.toggle("on", c === btn));
  renderDicas(btn.dataset.filtro);
};

renderDicas();

// 2. PROMPTS PARA PROGRAMAÇÃO
const promptsDev = [
  {
    titulo: "Debug de erro com contexto",
    desc: "Evita respostas chutadas quando o código quebra.",
    prompt:
      "Atue como desenvolvedor experiente. Analise este erro em [LINGUAGEM/FRAMEWORK]: [COLE O ERRO]. Código atual: [COLE O TRECHO]. Explique a causa raiz em até 3 pontos e mostre a correção mínima sem reescrever o arquivo inteiro.",
  },
  {
    titulo: "Refatoração modular",
    desc: "Melhora organização e leitura mantendo o comportamento.",
    prompt:
      "Refatore a função abaixo aplicando separação de responsabilidades e nomes claros, mantendo exatamente a mesma entrada e saída. Liste o que mudou ao final: [COLE O CÓDIGO].",
  },
  {
    titulo: "Casos de borda e testes",
    desc: "Ajuda a enxergar entradas vazias, nulas ou inesperadas.",
    prompt:
      "Liste cenários de teste e casos de borda (inputs vazios, valores extremos, falhas) para esta regra de negócio: [DESCREVA A REGRA]. Responda em tabela com Cenário, Entrada e Resultado esperado.",
  },
  {
    titulo: "README claro para portfólio",
    desc: "Transforma código em documentação legível.",
    prompt:
      "Escreva um README.md objetivo para um projeto chamado [NOME DO PROJETO] que faz [RESUMO]. Inclua: Visão geral, Funcionalidades, Como executar localmente e Próximos passos. Sem floreios.",
  },
];

$("dev-prompts").innerHTML = promptsDev
  .map(
    (item) => `
    <article class="dev-card">
      <span class="n">DEV WORKFLOW</span>
      <h3>${item.titulo}</h3>
      <p>${item.desc}</p>
      <code>${item.prompt}</code>
      <button class="btn sm copy-btn" type="button" data-text="${item.prompt.replace(/"/g, "&quot;")}">Copiar prompt</button>
    </article>
  `,
  )
  .join("");

// Copiar genérico
async function copiarTexto(texto, msgEl) {
  try {
    await navigator.clipboard.writeText(texto);
    if (msgEl) msgEl.textContent = "Copiado para a área de transferência!";
  } catch {
    if (msgEl) msgEl.textContent = "Selecione o texto manualmente para copiar.";
  }
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".copy-btn");
  if (!btn) return;
  const targetId = btn.dataset.copyTarget;
  const texto = targetId ? $(targetId).textContent.trim() : btn.dataset.text;
  copiarTexto(texto);
  const original = btn.textContent;
  btn.textContent = "Copiado!";
  setTimeout(() => (btn.textContent = original), 1400);
});

// 3. MONTADOR GUIADO DE PROMPT
const camposMontador = [
  ["b-papel", "Papel"],
  ["b-objetivo", "Objetivo"],
  ["b-contexto", "Contexto"],
  ["b-publico", "Público"],
  ["b-formato", "Formato"],
  ["b-limites", "Limites e restrições"],
];

function atualizarMontador() {
  const linhas = camposMontador
    .map(([id, rotulo]) => {
      const val = $(id).value.trim();
      return val ? `${rotulo}: ${val}` : null;
    })
    .filter(Boolean);

  $("montador-saida").textContent = linhas.length
    ? linhas.join("\n")
    : "Preencha os campos ao lado para gerar seu prompt estruturado.";
}

camposMontador.forEach(([id]) =>
  $(id).addEventListener("input", atualizarMontador),
);
atualizarMontador();

$("btn-copiar-montador").onclick = () => {
  copiarTexto($("montador-saida").textContent, $("feedback-copia"));
};

// 4. AVALIADOR INTERATIVO
const tem = (re) => (texto) => re.test(texto);

const temas = [
  {
    titulo: "História & Trabalho Escolar",
    chave:
      /(hist[oó]ria|origem|cultura|para[ií]ba|escola|trabalho|pesquisa|evento)/i,
  },
  {
    titulo: "Programação & Debug",
    chave:
      /(c[oó]digo|bug|erro|fun[cç][aã]o|javascript|html|css|api|vari[aá]vel|loop)/i,
  },
  {
    titulo: "Currículo & Estágio",
    chave:
      /(curr[ií]culo|est[aá]gio|vaga|linkedin|experi[eê]ncia|entrevista|portf[oó]lio)/i,
  },
  {
    titulo: "Post & Comunicação",
    chave:
      /(post|legenda|texto|p[uú]blico|campanha|resumo|apresenta[cç][aã]o)/i,
  },
];

const criterios = [
  {
    teste: (t, tema) => tema.chave.test(t),
    acerto: "Deixou claro o assunto ou problema central do tema escolhido.",
    erro: "Faltou deixar explícito o assunto ou problema do cenário escolhido.",
  },
  {
    teste: tem(
      /(explique|escreva|crie|resuma|liste|compare|gere|elabore|fa[cç]a|monte|produza|descreva|organize|corrija|refatore|analise)/i,
    ),
    acerto: "Objetivo claro: você usou um verbo de ação direto.",
    erro: "Faltou o objetivo. Comece com um verbo de ação, como “Explique…”, “Liste…” ou “Refatore…”.",
  },
  {
    teste: tem(
      /(aja como|atue como|haja como|voc[eê] [eé] (um|uma)|na pele de|como um especialista|como um tutor)/i,
    ),
    acerto:
      "Deu um papel à IA, o que ajuda a calibrar o nível técnico e o tom.",
    erro: "Faltou um papel. Tente “Atue como um tutor técnico…” ou “Aja como um revisor…”.",
  },
  {
    teste: tem(
      /(trabalho|projeto|apresenta[cç][aã]o|aula|pesquisa|preciso|estou|sou |quero|vaga|sistema|c[oó]digo|contexto)/i,
    ),
    acerto: "Explicou o contexto da sua necessidade.",
    erro: "Faltou contexto. Diga qual é a situação real ou o que você já fez.",
  },
  {
    teste: tem(
      /(p[uú]blico|alunos|estudantes|iniciantes|jovens|professores|visitantes|leitores|recrutadores|equipe|cliente)/i,
    ),
    acerto: "Definiu quem vai ler ou usar a resposta.",
    erro: "Faltou o público. Diga para quem é a resposta (ex.: iniciantes, recrutadores, colegas).",
  },
  {
    teste: tem(
      /(tabela|lista|t[oó]picos|passo a passo|resumo|par[aá]grafo|linha do tempo|post|roteiro|c[oó]digo|json|exemplo)/i,
    ),
    acerto: "Pediu um formato específico para a resposta.",
    erro: "Faltou o formato. Peça uma tabela, lista em tópicos, passo a passo ou exemplo prático.",
  },
  {
    teste: tem(
      /(\d+\s*(palavras|linhas|par[aá]grafos|t[oó]picos|itens|minutos|caracteres)|no m[aá]ximo|m[aá]ximo de|sem g[ií]rias|evite|tom |linguagem|curto|breve|n[aã]o altere)/i,
    ),
    acerto: "Definiu limites de tamanho, tom ou restrições.",
    erro: "Faltaram limites. Informe tamanho máximo, tom desejado ou restrições.",
  },
  {
    teste: tem(
      /(fontes|refer[eê]ncias|n[aã]o invente|confirme|verifique|se n[aã]o (souber|tiver)|dados reais|casos de borda|teste)/i,
    ),
    acerto: "Cuidou da confiabilidade ou verificação da resposta.",
    erro: "Faltou critério de precisão/verificação (ex.: pedir fontes, não inventar ou checar casos de borda).",
  },
];

const promptsFracos = {
  0: "Me fale sobre a história da Paraíba.",
  1: "Meu código deu erro, arruma aí.",
  2: "Melhora meu currículo para estágio.",
  3: "Faz um post legal sobre o projeto.",
};

async function avaliar(texto, tema) {
  const resultados = criterios.map((c) => ({ ...c, ok: c.teste(texto, tema) }));
  const acertos = resultados.filter((r) => r.ok).map((r) => r.acerto);
  const erros = resultados.filter((r) => !r.ok).map((r) => r.erro);
  const nota = Math.round((acertos.length * 10) / criterios.length);
  return { nota, acertos, erros };
}

const listaHtml = (itens, vazio) =>
  itens.length
    ? itens.map((i) => `<li>${i}</li>`).join("")
    : `<li>${vazio}</li>`;

function mostrar({ nota, acertos, erros }) {
  const [titulo, resumo] =
    nota >= 8
      ? [
          "Mandou bem demais",
          "Seu prompt reúne clareza, estrutura e critérios para uma resposta muito mais útil.",
        ]
      : nota >= 5
        ? [
            "Bom caminho",
            "Você já cobriu parte dos elementos. Ajuste os pontos que faltaram e teste de novo.",
          ]
        : [
            "Vamos afiar esse prompt",
            "Faltaram elementos importantes. Use as pistas e o montador para estruturar melhor.",
          ];

  $("resultado").innerHTML = `
    <h3>Resultado da avaliação</h3>
    <div class="nota"><strong>${nota}</strong><span>/10</span></div>
    <span class="badge-conquista">Nível da rodada</span>
    <h4>${titulo}</h4>
    <p>${resumo}</p>
    <div class="cols">
      <div><h4>✅ O que você acertou</h4><ul>${listaHtml(
        acertos,
        "Nada ainda. Tente incluir objetivo, contexto e formato.",
      )}</ul></div>
      <div class="no"><h4>❌ O que pode melhorar</h4><ul>${listaHtml(
        erros,
        "Nada! Prompt bem completo.",
      )}</ul></div>
    </div>
    <button class="btn sm" type="button" id="btn-limpar-avaliacao">Limpar e tentar novamente</button>
  `;
  $("resultado").hidden = false;
  $("resultado").scrollIntoView({ behavior: "smooth", block: "nearest" });

  $("btn-limpar-avaliacao").onclick = () => {
    $("prompt").value = "";
    $("resultado").hidden = true;
    document.querySelectorAll(".chk").forEach((chk) => (chk.checked = false));
    $("prompt").focus();
  };
}

let temaAtual = temas[0];

$("temas").innerHTML = temas
  .map(
    (t, i) =>
      `<button class="chip ${i === 0 ? "on" : ""}" type="button" data-i="${i}">${t.titulo}</button>`,
  )
  .join("");

function selecionarTema(index) {
  temaAtual = temas[index];
  document
    .querySelectorAll("#temas .chip")
    .forEach((c, i) => c.classList.toggle("on", i === index));
  $("tema-escolhido").textContent = temaAtual.titulo;
  $("desafio").hidden = false;
}

selecionarTema(0);

$("temas").onclick = (e) => {
  const botao = e.target.closest(".chip");
  if (!botao) return;
  selecionarTema(Number(botao.dataset.i));
};

$("btn-sortear").onclick = () => {
  const idx = Math.floor(Math.random() * temas.length);
  selecionarTema(idx);
  $("prompt").focus();
};

$("btn-exemplo-fraco").onclick = () => {
  const idxAtual = temas.indexOf(temaAtual);
  const idx = idxAtual >= 0 ? idxAtual : 0;
  $("prompt").value = promptsFracos[idx] || promptsFracos[0];
  $("prompt").focus();
};

$("enviar").onclick = async () => {
  const texto = $("prompt").value.trim();
  if (texto.split(/\s+/).filter(Boolean).length < 3) {
    alert("Escreva um prompt com pelo menos 3 palavras antes de avaliar.");
    return;
  }
  mostrar(await avaliar(texto, temaAtual));
};
