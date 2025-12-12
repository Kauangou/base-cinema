// Elementos DOM
const form = document.querySelector("form");
const listaSessoesDiv = document.getElementById("listaSessoes");
const selectFilme = document.getElementById("filme");
const selectSala = document.getElementById("sala");
const botaoSubmit = document.querySelector("button[type='submit']");

// Estado da aplicação
let sessaoEditandoId = null;

// LocalStorage
function obterFilmes() {
  return JSON.parse(localStorage.getItem("filmes")) || [];
}

function obterSalas() {
  return JSON.parse(localStorage.getItem("salas")) || [];
}

function obterSessoes() {
  return JSON.parse(localStorage.getItem("sessoes")) || [];
}

function salvarSessoes(sessoes) {
  localStorage.setItem("sessoes", JSON.stringify(sessoes));
}

// Utilidades
function formatarDataHora(dataHoraString) {
  if (!dataHoraString) return "N/A";
  const data = new Date(dataHoraString);
  const dia = String(data.getDate()).padStart(2, "0");
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const ano = data.getFullYear();
  const hora = String(data.getHours()).padStart(2, "0");
  const minuto = String(data.getMinutes()).padStart(2, "0");
  return `${dia}/${mes}/${ano} ${hora}:${minuto}`;
}

// Preencher selects
function preencherSelects() {
  const filmes = obterFilmes();
  const salas = obterSalas();

  selectFilme.innerHTML = '<option value="">Selecione um filme</option>';
  filmes.forEach((filme, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = filme.titulo;
    selectFilme.appendChild(option);
  });

  selectSala.innerHTML = '<option value="">Selecione uma sala</option>';
  salas.forEach((sala, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = `${sala.nome} (${sala.capacidade} lugares)`;
    selectSala.appendChild(option);
  });
}

// Renderização
function criarCardSessao(sessao, index) {
  return `
    <div class="card mb-3 shadow-sm">
      <div class="card-header bg-light">
        <div class="d-flex align-items-center justify-content-between">
          <div class="flex-grow-1">
            <div><strong>${sessao.filme.titulo}</strong></div>
            <div class="text-muted small">${formatarDataHora(sessao.dataHora)} - Sala ${
    sessao.sala.nome
  }</div>
          </div>
          <div class="d-flex gap-2">
            <button class="btn btn-md btn-primary" onclick="editar(${index})">Editar</button>
            <button class="btn btn-md btn-danger" onclick="deletar(${index})">Excluir</button>
          </div>
        </div>
      </div>
    </div>`;
}

function listarSessoes() {
  const sessoes = obterSessoes();

  if (sessoes.length === 0) {
    listaSessoesDiv.innerHTML = "<p>Nenhuma sessão cadastrada.</p>";
    return;
  }

  const cards = sessoes.map((sessao, index) => criarCardSessao(sessao, index)).join("");
  listaSessoesDiv.innerHTML = cards;
}

// Manipulação de dados do formulário
function obterDadosFormulario() {
  const filmes = obterFilmes();
  const salas = obterSalas();

  return {
    filme: filmes[selectFilme.value],
    sala: salas[selectSala.value],
    dataHora: document.getElementById("dataHora").value,
  };
}

function preencherFormulario(sessao, index) {
  const filmes = obterFilmes();
  const salas = obterSalas();

  // Encontrar o índice do filme e sala
  const filmeIndex = filmes.findIndex((f) => f.titulo === sessao.filme.titulo);
  const salaIndex = salas.findIndex((s) => s.nome === sessao.sala.nome);

  selectFilme.value = filmeIndex;
  selectSala.value = salaIndex;
  document.getElementById("dataHora").value = sessao.dataHora;
}

function configurarBotaoSubmit(texto, classeRemover, classeAdicionar) {
  botaoSubmit.textContent = texto;
  botaoSubmit.classList.remove(classeRemover);
  botaoSubmit.classList.add(classeAdicionar);
}

// CRUD
function criarSessao(dados) {
  if (!dados.filme || !dados.sala) {
    alert("Por favor, selecione um filme e uma sala!");
    return;
  }

  const sessoes = obterSessoes();
  sessoes.push(dados);
  salvarSessoes(sessoes);
  alert("Sessão cadastrada com sucesso!");
}

function atualizarSessao(index, dados) {
  if (!dados.filme || !dados.sala) {
    alert("Por favor, selecione um filme e uma sala!");
    return;
  }

  const sessoes = obterSessoes();
  if (index >= 0 && index < sessoes.length) {
    sessoes[index] = dados;
    salvarSessoes(sessoes);
    alert("Sessão atualizada com sucesso!");
  }
}

function deletar(index) {
  if (!confirm("Tem certeza que deseja excluir esta sessão?")) return;

  const sessoes = obterSessoes();
  sessoes.splice(index, 1);
  salvarSessoes(sessoes);
  listarSessoes();
  alert("Sessão excluída com sucesso!");
}

function editar(index) {
  const sessoes = obterSessoes();
  const sessao = sessoes[index];

  if (!sessao) {
    alert("Sessão não encontrada!");
    return;
  }

  preencherFormulario(sessao, index);
  sessaoEditandoId = index;
  configurarBotaoSubmit("Atualizar Sessão", "btn-primary", "btn-warning");
  form.scrollIntoView({ behavior: "smooth" });
}

function limparSessoes() {
  if (
    !confirm("Tem certeza que deseja excluir TODAS as sessões?\nEsta ação não pode ser desfeita.")
  )
    return;

  localStorage.removeItem("sessoes");
  listarSessoes();
  alert("Todas as sessões foram removidas!");
}

// Event Listeners
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const dados = obterDadosFormulario();

  if (sessaoEditandoId !== null) {
    atualizarSessao(sessaoEditandoId, dados);
    sessaoEditandoId = null;
    configurarBotaoSubmit("Cadastrar Sessão", "btn-warning", "btn-primary");
  } else {
    criarSessao(dados);
  }

  form.reset();
  listarSessoes();
});

// Inicialização
preencherSelects();
listarSessoes();
