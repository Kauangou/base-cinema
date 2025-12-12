// Elementos DOM
const form = document.querySelector("form");
const listaFilmesDiv = document.getElementById("listaFilmes");
const generoSelect = document.getElementById("genero");
const botaoSubmit = document.querySelector("button[type='submit']");

// Constantes
const GENEROS_FILMES = [
  "Ação",
  "Aventura",
  "Comédia",
  "Drama",
  "Ficção Científica",
  "Romance",
  "Terror",
  "Suspense",
  "Animação",
  "Documentário",
];

// Estado da aplicação
let filmeEditandoId = null;

// Utilidades
function formatarData(dataString) {
  if (!dataString) return "N/A";
  const data = new Date(dataString + "T00:00:00");
  const dia = String(data.getDate()).padStart(2, "0");
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const ano = data.getFullYear();
  return `${dia}/${mes}/${ano}`;
}

function getCorClassificacao(classificacao) {
  const cores = {
    L: "success",
    10: "primary",
    12: "warning",
    14: "orange",
    16: "danger",
    18: "dark",
  };
  return cores[classificacao] || "secondary";
}

function preencherGeneros() {
  generoSelect.innerHTML = "";
  GENEROS_FILMES.forEach((genero) => {
    const option = document.createElement("option");
    option.value = genero;
    option.textContent = genero;
    generoSelect.appendChild(option);
  });
}

// LocalStorage
function obterFilmes() {
  return JSON.parse(localStorage.getItem("filmes")) || [];
}

function salvarFilmes(filmes) {
  localStorage.setItem("filmes", JSON.stringify(filmes));
}

// Renderização
function criarAccordionFilme(filme, index) {
  const corBadge = getCorClassificacao(filme.classificacao);
  return `
    <div class="accordion-item">
      <h2 class="accordion-header">
        <button class="accordion-button collapsed fs-5" type="button" data-bs-toggle="collapse" data-bs-target="#collapse${index}">
          <div class="d-flex align-items-start w-100">
            <span class="badge bg-${corBadge} me-3">${filme.classificacao}</span>
            <div class="flex-grow-1">
              <div><strong>${filme.titulo}</strong></div>
              <div class="text-muted small">${filme.genero}</div>
            </div>
          </div>
        </button>
      </h2>
      <div id="collapse${index}" class="accordion-collapse collapse" data-bs-parent="#accordionFilmes">
        <div class="accordion-body">
          <p class="mb-3"><em>${filme.sinopse || "Sem sinopse"}</em></p>
          <p class="mb-1"><strong>Elenco:</strong> ${filme.elenco || "N/A"}</p>
          <p class="mb-1"><strong>Duração:</strong> ${filme.duracao} min</p>
          <p class="mb-3"><strong>Período:</strong> ${formatarData(
            filme.dataIncio
          )} a ${formatarData(filme.dataFim)}</p>
          <div class="d-flex justify-content-end">
            <button class="btn btn-md btn-primary me-2" onclick="editar('${
              filme.id
            }')">Editar</button>
            <button class="btn btn-md btn-danger" onclick="deletar('${filme.id}')">Excluir</button>
          </div>
        </div>
      </div>
    </div>`;
}

function listarFilmes() {
  const filmes = obterFilmes();

  if (filmes.length === 0) {
    listaFilmesDiv.innerHTML = "<p>Nenhum filme cadastrado.</p>";
    return;
  }

  const accordions = filmes.map((filme, index) => criarAccordionFilme(filme, index)).join("");
  listaFilmesDiv.innerHTML = `<div class="accordion" id="accordionFilmes">${accordions}</div>`;
}

// Manipulação de dados do formulário
function obterDadosFormulario() {
  return {
    titulo: document.getElementById("titulo").value,
    sinopse: document.getElementById("sinopse").value,
    genero: document.getElementById("genero").value,
    classificacao: document.getElementById("classificacao").value,
    duracao: document.getElementById("duracao").value,
    elenco: document.getElementById("elenco").value,
    dataIncio: document.getElementById("dataIncio").value,
    dataFim: document.getElementById("dataFim").value,
  };
}

function preencherFormulario(filme) {
  document.getElementById("titulo").value = filme.titulo;
  document.getElementById("sinopse").value = filme.sinopse || "";
  document.getElementById("genero").value = filme.genero;
  document.getElementById("classificacao").value = filme.classificacao;
  document.getElementById("duracao").value = filme.duracao;
  document.getElementById("elenco").value = filme.elenco || "";
  document.getElementById("dataIncio").value = filme.dataIncio || "";
  document.getElementById("dataFim").value = filme.dataFim || "";
}

function configurarBotaoSubmit(texto, classeRemover, classeAdicionar) {
  botaoSubmit.textContent = texto;
  botaoSubmit.classList.remove(classeRemover);
  botaoSubmit.classList.add(classeAdicionar);
}

// CRUD
function criarFilme(dados) {
  const filmes = obterFilmes();
  const filme = new Filme(
    dados.titulo,
    dados.sinopse,
    dados.genero,
    dados.classificacao,
    dados.duracao,
    dados.elenco,
    dados.dataIncio,
    dados.dataFim
  );
  filmes.push(filme);
  salvarFilmes(filmes);
  alert("Filme cadastrado com sucesso!");
}

function atualizarFilme(id, dados) {
  const filmes = obterFilmes();
  const index = filmes.findIndex((f) => f.id === id);

  if (index !== -1) {
    filmes[index] = { id, ...dados };
    salvarFilmes(filmes);
    alert("Filme atualizado com sucesso!");
  }
}

function deletar(id) {
  if (!confirm("Tem certeza que deseja excluir este filme?")) return;

  const filmes = obterFilmes().filter((filme) => filme.id !== id);
  salvarFilmes(filmes);
  listarFilmes();
  alert("Filme excluído com sucesso!");
}

function editar(id) {
  const filmes = obterFilmes();
  const filme = filmes.find((f) => f.id === id);

  if (!filme) {
    alert("Filme não encontrado!");
    return;
  }

  preencherFormulario(filme);
  filmeEditandoId = id;
  configurarBotaoSubmit("Atualizar Filme", "btn-primary", "btn-warning");
  form.scrollIntoView({ behavior: "smooth" });
}

function limparFilmes() {
  if (!confirm("Tem certeza que deseja excluir TODOS os filmes?\nEsta ação não pode ser desfeita."))
    return;

  localStorage.removeItem("filmes");
  listarFilmes();
  alert("Todos os filmes foram removidos!");
}

// Event Listeners
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const dados = obterDadosFormulario();

  if (filmeEditandoId) {
    atualizarFilme(filmeEditandoId, dados);
    filmeEditandoId = null;
    configurarBotaoSubmit("Cadastrar Filme", "btn-warning", "btn-primary");
  } else {
    criarFilme(dados);
  }

  form.reset();
  listarFilmes();
});

// Inicialização
preencherGeneros();
listarFilmes();
