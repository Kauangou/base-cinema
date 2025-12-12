// Elementos DOM
const form = document.querySelector("form");
const listaSalasDiv = document.getElementById("listaSalas");
const botaoSubmit = document.querySelector("button[type='submit']");

// Estado da aplicação
let salaEditandoId = null;

// LocalStorage
function obterSalas() {
  return JSON.parse(localStorage.getItem("salas")) || [];
}

function salvarSalas(salas) {
  localStorage.setItem("salas", JSON.stringify(salas));
}

// Utilidades
function getClasseBadgeTipo(tipo) {
  const classes = {
    "2D": "bg-secondary",
    "3D": "bg-primary",
    IMAX: "bg-imax",
  };
  return classes[tipo] || "bg-secondary";
}

// Renderização
function criarCardSala(sala) {
  const classeBadge = getClasseBadgeTipo(sala.tipo);
  return `
    <div class="card mb-3 shadow-sm">
      <div class="card-header bg-light">
        <div class="d-flex align-items-center justify-content-between">
          <div class="d-flex align-items-start flex-grow-1">
            <span class="badge ${classeBadge} me-3" style="min-width: 50px; text-align: center;">${sala.tipo}</span>
            <div class="flex-grow-1">
              <div><strong>${sala.nome}</strong></div>
              <div class="text-muted small">Capacidade: ${sala.capacidade} pessoas</div>
            </div>
          </div>
          <div class="d-flex gap-2">
            <button class="btn btn-md btn-primary" onclick="editar('${sala.id}')">Editar</button>
            <button class="btn btn-md btn-danger" onclick="deletar('${sala.id}')">Excluir</button>
          </div>
        </div>
      </div>
    </div>`;
}

function listarSalas() {
  const salas = obterSalas();

  if (salas.length === 0) {
    listaSalasDiv.innerHTML = "<p>Nenhuma sala cadastrada.</p>";
    return;
  }

  const cards = salas.map((sala) => criarCardSala(sala)).join("");
  listaSalasDiv.innerHTML = cards;
}

// Manipulação de dados do formulário
function obterDadosFormulario() {
  return {
    nome: document.getElementById("nomeSala").value,
    capacidade: document.getElementById("capacidade").value,
    tipo: document.getElementById("tipoSala").value,
  };
}

function preencherFormulario(sala) {
  document.getElementById("nomeSala").value = sala.nome;
  document.getElementById("capacidade").value = sala.capacidade;
  document.getElementById("tipoSala").value = sala.tipo;
}

function configurarBotaoSubmit(texto, classeRemover, classeAdicionar) {
  botaoSubmit.textContent = texto;
  botaoSubmit.classList.remove(classeRemover);
  botaoSubmit.classList.add(classeAdicionar);
}

// CRUD
function criarSala(dados) {
  const salas = obterSalas();
  const sala = new Sala(dados.nome, dados.capacidade, dados.tipo);
  salas.push(sala);
  salvarSalas(salas);
  alert("Sala cadastrada com sucesso!");
}

function atualizarSala(id, dados) {
  const salas = obterSalas();
  const index = salas.findIndex((s) => s.id === id);

  if (index !== -1) {
    salas[index] = { id, ...dados };
    salvarSalas(salas);
    alert("Sala atualizada com sucesso!");
  }
}

function deletar(id) {
  if (!confirm("Tem certeza que deseja excluir esta sala?")) return;

  const salas = obterSalas().filter((sala) => sala.id !== id);
  salvarSalas(salas);
  listarSalas();
  alert("Sala excluída com sucesso!");
}

function editar(id) {
  const salas = obterSalas();
  const sala = salas.find((s) => s.id === id);

  if (!sala) {
    alert("Sala não encontrada!");
    return;
  }

  preencherFormulario(sala);
  salaEditandoId = id;
  configurarBotaoSubmit("Atualizar Sala", "btn-primary", "btn-warning");
  form.scrollIntoView({ behavior: "smooth" });
}

function limparSalas() {
  if (!confirm("Tem certeza que deseja excluir TODAS as salas?\nEsta ação não pode ser desfeita."))
    return;

  localStorage.removeItem("salas");
  listarSalas();
  alert("Todas as salas foram removidas!");
}

// Event Listeners
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const dados = obterDadosFormulario();

  if (salaEditandoId) {
    atualizarSala(salaEditandoId, dados);
    salaEditandoId = null;
    configurarBotaoSubmit("Cadastrar Sala", "btn-warning", "btn-primary");
  } else {
    criarSala(dados);
  }

  form.reset();
  listarSalas();
});

// Inicialização
listarSalas();
