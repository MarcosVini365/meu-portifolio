const projetos = [
  {
    nome: "Gestão de Ativos e Demandas TI",
    ano: "2026",
    descricao: "Ferramenta web para controlar os ativos de TI e acompanhar as demandas da área. Cada chamado passa por aprovação e guarda o próprio histórico.",
    tecnologias: ["PHP", "SQL", "HTML5", "CSS3", "JavaScript", "Bootstrap", "Ubuntu Server"],
    imagens: [
      ["ativos-001", "Tela de login"],
      ["ativos-002", "Tela inicial"],
      ["ativos-003", "Inventário com busca, filtros e paginação"],
      ["ativos-004", "Cadastro de um novo ativo"],
      ["ativos-005", "Detalhes e identificação visual do ativo"],
      ["ativos-006", "Lista de demandas"],
      ["ativos-007", "Registro de uma demanda"],
      ["ativos-008", "Demanda com histórico de andamento"]
    ]
  },
  {
    nome: "Gestão Web de Ativos de TI",
    ano: "2025",
    descricao: "Sistema web para monitorar à distância os equipamentos das lojas, como PDVs, impressoras e balanças. O mapa da loja mostra em verde o que está online e em vermelho o que caiu.",
    tecnologias: ["PHP", "SQL", "HTML5", "CSS3", "JavaScript", "Ubuntu Server"],
    imagens: [
      ["remote-001", "Tela de login"],
      ["remote-002", "Tela principal"],
      ["remote-003", "Menu lateral"]
      ["remote-004", "Acessos remotos: equipamentos online e offline"],
    ]
  },
  {
    nome: "ScalyPy",
    ano: "2025",
    descricao: "Assistente de composição musical. Escolhendo a tonalidade, o programa gera as escalas maiores e menores. Tem modo escuro.",
    tecnologias: ["Python", "Flet"],
    imagens: [
      ["scaly-002", "Escala de Dó maior no tema claro"],
      ["scaly-003", "Tema escuro"],
      ["scaly-001", "Aplicativo rodando a partir do editor"]
    ]
  },
  {
    nome: "Gestor Escolar PYEDU",
    ano: "2022",
    descricao: "Aplicativo desktop para a administração de uma escola, com cadastro e consulta de alunos e professores. Foi meu primeiro sistema com interface gráfica.",
    tecnologias: ["Python", "PyQt5", "SQLite"],
    imagens: [
      ["pyedu-001", "Janela principal do PYEDU"]
    ]
  }
];

const trajetoria = [
  { data: "Jan 2020", titulo: "Início em Análise e Desenvolvimento de Sistemas" },
  { data: "Jan 2022", titulo: "Conclusão do curso de ADS" },
  { data: "Dez 2022", titulo: "Primeiro emprego em TI", detalhe: "Auxiliar de CPD / Mix Mateus" },
  { data: "Jul 2025", titulo: "Início do bacharelado em Ciência da Computação" },
  { data: "Set 2026", titulo: "Nova Vaga", detalhe: "Assistente de TI / Economart" },
  { data: "Jul 2029", titulo: "Formatura", detalhe: "Previsão", previsto: true }
];

// ---------- montagem da página ----------

const listaProjetos = document.getElementById("lista-projetos");
const listaTrajetoria = document.getElementById("lista-trajetoria");

function criar(tag, classe, texto) {
  const el = document.createElement(tag);
  if (classe) el.className = classe;
  if (texto) el.textContent = texto;
  return el;
}

function caminho(nome) {
  return "../assets/img/" + nome + ".webp";
}

function montarProjeto(projeto) {
  const artigo = criar("article", "projeto");

  // coluna de texto
  const info = criar("div", "info");
  info.appendChild(criar("span", "ano", projeto.ano));
  info.appendChild(criar("h3", "", projeto.nome));
  info.appendChild(criar("p", "", projeto.descricao));

  const tec = criar("p", "tec");
  projeto.tecnologias.forEach(function (t) {
    tec.appendChild(criar("span", "", t));
  });
  info.appendChild(tec);

  // coluna da galeria
  const galeria = criar("div", "galeria");
  const botaoPrincipal = criar("button", "principal");
  botaoPrincipal.type = "button";
  const imgPrincipal = document.createElement("img");
  botaoPrincipal.appendChild(imgPrincipal);

  const legenda = criar("p", "legenda");
  const textoLegenda = criar("span");
  const contagem = criar("span", "contagem");
  legenda.appendChild(textoLegenda);
  legenda.appendChild(contagem);

  let atual = 0;

  function mostrar(i) {
    atual = i;
    const item = projeto.imagens[i];
    imgPrincipal.src = caminho(item[0]);
    imgPrincipal.alt = item[1];
    textoLegenda.textContent = item[1];
    contagem.textContent = (i + 1) + "/" + projeto.imagens.length;
    miniaturas.querySelectorAll("button").forEach(function (b, n) {
      b.setAttribute("aria-current", n === i ? "true" : "false");
    });
  }

  const miniaturas = criar("div", "miniaturas");
  projeto.imagens.forEach(function (item, i) {
    const b = criar("button");
    b.type = "button";
    b.setAttribute("aria-label", item[1]);
    const im = document.createElement("img");
    im.src = caminho(item[0]);
    im.alt = "";
    im.loading = "lazy";
    b.appendChild(im);
    b.addEventListener("click", function () { mostrar(i); });
    miniaturas.appendChild(b);
  });

  botaoPrincipal.addEventListener("click", function () {
    abrirVisualizador(projeto, atual);
  });

  galeria.appendChild(botaoPrincipal);
  galeria.appendChild(legenda);
  // com uma imagem só não precisa de miniaturas
  if (projeto.imagens.length > 1) galeria.appendChild(miniaturas);

  artigo.appendChild(info);
  artigo.appendChild(galeria);
  mostrar(0);
  return artigo;
}

projetos.forEach(function (p) {
  listaProjetos.appendChild(montarProjeto(p));
});

trajetoria.forEach(function (item) {
  const li = criar("li", item.previsto ? "previsto" : "");
  const tempo = criar("time", "", item.data);
  const bloco = criar("div");
  bloco.appendChild(criar("span", "titulo", item.titulo));
  if (item.detalhe) bloco.appendChild(criar("span", "detalhe", item.detalhe));
  li.appendChild(tempo);
  li.appendChild(bloco);
  listaTrajetoria.appendChild(li);
});

document.getElementById("ano").textContent = new Date().getFullYear();

// ---------- visualizador de imagem ----------

const visualizador = document.getElementById("visualizador");
const visImg = document.getElementById("visualizador-img");
const visLegenda = document.getElementById("visualizador-legenda");
let visProjeto = null;
let visIndice = 0;

function mostrarNoVisualizador(i) {
  const total = visProjeto.imagens.length;
  visIndice = (i + total) % total;
  const item = visProjeto.imagens[visIndice];
  visImg.src = caminho(item[0]);
  visImg.alt = item[1];
  visLegenda.textContent = visProjeto.nome + " · " + item[1] + " (" + (visIndice + 1) + "/" + total + ")";
}

function abrirVisualizador(projeto, i) {
  visProjeto = projeto;
  mostrarNoVisualizador(i);
  if (typeof visualizador.showModal === "function") visualizador.showModal();
  else visualizador.setAttribute("open", "");
}

document.getElementById("vis-fechar").addEventListener("click", function () { visualizador.close(); });
document.getElementById("vis-anterior").addEventListener("click", function () { mostrarNoVisualizador(visIndice - 1); });
document.getElementById("vis-proximo").addEventListener("click", function () { mostrarNoVisualizador(visIndice + 1); });

// clicar fora da imagem fecha
visualizador.addEventListener("click", function (e) {
  if (e.target === visualizador || e.target.classList.contains("palco")) visualizador.close();
});

document.addEventListener("keydown", function (e) {
  if (!visualizador.open) return;
  if (e.key === "ArrowLeft") mostrarNoVisualizador(visIndice - 1);
  if (e.key === "ArrowRight") mostrarNoVisualizador(visIndice + 1);
});

// Pequenas entradas ao rolar a página (respeita a preferência por menos movimento).
(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const elementos = document.querySelectorAll(".apresentacao, .secao, .projeto, .rodape");
  elementos.forEach(el => el.classList.add("revelar"));
  if (!("IntersectionObserver" in window)) {
    elementos.forEach(el => el.classList.add("visivel"));
    return;
  }
  const observador = new IntersectionObserver((entradas, obs) => {
    entradas.forEach(entrada => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visivel");
        obs.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });
  elementos.forEach(el => observador.observe(el));
})();