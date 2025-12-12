// Elementos DOM
const form = document.querySelector("form");
const sessaoSelect = document.getElementById("sessao");
const tipoSelect = document.getElementById("tipo");
const quantidadeInput = document.getElementById("quantidade");
const valorUnitarioSpan = document.getElementById("valorUnitario");
const valorTotalSpan = document.getElementById("valorTotal");
const listaIngressosDiv = document.getElementById("listaIngressos");

// Valores pré-cadastrados (podem ser movidos para localStorage futuramente)
const VALOR_INTEIRA = 28.0;
const VALOR_MEIA = 14.0;

// LocalStorage
function obterSessoes() {
  return JSON.parse(localStorage.getItem("sessoes")) || [];
}

function obterIngressos() {
  return JSON.parse(localStorage.getItem("ingressos")) || [];
}

function salvarIngressos(ingressos) {
  localStorage.setItem("ingressos", JSON.stringify(ingressos));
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
  return `${dia}/${mes}/${ano} às ${hora}:${minuto}`;
}

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// Preencher select de sessões
function preencherSessoes() {
  const sessoes = obterSessoes();
  const sessaoSelecionada = sessionStorage.getItem("sessaoSelecionada");

  sessaoSelect.innerHTML = '<option value="">Selecione uma sessão</option>';
  sessoes.forEach((sessao, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = `${sessao.filme.titulo} - ${formatarDataHora(sessao.dataHora)} - Sala ${
      sessao.sala.nome
    }`;

    if (sessaoSelecionada && parseInt(sessaoSelecionada) === index) {
      option.selected = true;
    }

    sessaoSelect.appendChild(option);
  });

  // Limpar sessionStorage após uso
  if (sessaoSelecionada) {
    sessionStorage.removeItem("sessaoSelecionada");
  }
}

// Cálculo de valores
function calcularValores() {
  const tipo = tipoSelect.value;
  const quantidade = parseInt(quantidadeInput.value) || 0;

  if (!tipo || quantidade <= 0) {
    valorUnitarioSpan.textContent = "-";
    valorTotalSpan.textContent = "-";
    return;
  }

  const valorUnitario = tipo === "inteira" ? VALOR_INTEIRA : VALOR_MEIA;
  const valorTotal = valorUnitario * quantidade;

  valorUnitarioSpan.textContent = formatarMoeda(valorUnitario);
  valorTotalSpan.textContent = formatarMoeda(valorTotal);
}

// Renderização
function criarCardIngresso(ingresso, index) {
  const tipoTexto = ingresso.tipo === "inteira" ? "Inteira" : "Meia";
  const valorUnitario = ingresso.tipo === "inteira" ? VALOR_INTEIRA : VALOR_MEIA;

  return `
    <div class="card shadow-sm">
      <div class="card-header bg-light">
        <div class="d-flex align-items-center justify-content-between">
          <div class="flex-grow-1">
            <div><strong>${ingresso.sessao.filme.titulo}</strong></div>
            <div class="text-muted small">${formatarDataHora(ingresso.sessao.dataHora)} - Sala ${
    ingresso.sessao.sala.nome
  }</div>
          </div>
          <div class="d-flex gap-2">
            <button class="btn btn-md btn-danger" onclick="deletar(${index})">Excluir</button>
          </div>
        </div>
      </div>
      <div class="card-body">
        <div class="row">
          <div class="col-4">
            <p class="mb-2"><strong>Tipo:</strong></p>
            <p class="mb-0">${tipoTexto}</p>
          </div>
          <div class="col-4">
            <p class="mb-2"><strong>Quantidade:</strong></p>
            <p class="mb-0">${ingresso.quantidade}x ${formatarMoeda(valorUnitario)}</p>
          </div>
          <div class="col-4">
            <p class="mb-2"><strong>Total:</strong></p>
            <p class="text-success fs-5 mb-0">${formatarMoeda(ingresso.valorTotal)}</p>
          </div>
        </div>
      </div>
    </div>`;
}

function listarIngressos() {
  const ingressos = obterIngressos();

  if (ingressos.length === 0) {
    listaIngressosDiv.innerHTML = "<p>Nenhum ingresso comprado.</p>";
    return;
  }

  const cards = ingressos.map((ingresso, index) => criarCardIngresso(ingresso, index)).join("");
  listaIngressosDiv.innerHTML = cards;
}

// Manipulação de dados do formulário
function obterDadosFormulario() {
  const sessoes = obterSessoes();
  const sessaoIndex = parseInt(sessaoSelect.value);
  const tipo = tipoSelect.value;
  const quantidade = parseInt(quantidadeInput.value);
  const valorUnitario = tipo === "inteira" ? VALOR_INTEIRA : VALOR_MEIA;
  const valorTotal = valorUnitario * quantidade;

  return {
    tipo,
    quantidade,
    valorTotal,
    sessao: sessoes[sessaoIndex],
  };
}

// CRUD
function comprarIngresso(dados) {
  if (!dados.sessao) {
    alert("Por favor, selecione uma sessão!");
    return;
  }

  if (!dados.tipo) {
    alert("Por favor, selecione o tipo de ingresso!");
    return;
  }

  const ingresso = new Ingresso(VALOR_INTEIRA, VALOR_MEIA, dados.sessao);
  ingresso.tipo = dados.tipo;
  ingresso.quantidade = dados.quantidade;
  ingresso.valorTotal = dados.valorTotal;

  const ingressos = obterIngressos();
  ingressos.push(ingresso);
  salvarIngressos(ingressos);
  alert("Compra realizada com sucesso!");
}

function deletar(index) {
  if (!confirm("Tem certeza que deseja excluir este ingresso?")) return;

  const ingressos = obterIngressos();
  ingressos.splice(index, 1);
  salvarIngressos(ingressos);
  listarIngressos();
  alert("Ingresso excluído com sucesso!");
}

function limparIngressos() {
  if (
    !confirm("Tem certeza que deseja excluir TODOS os ingressos?\nEsta ação não pode ser desfeita.")
  )
    return;

  localStorage.removeItem("ingressos");
  listarIngressos();
  alert("Todos os ingressos foram removidos!");
}

// Event Listeners
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const dados = obterDadosFormulario();
  comprarIngresso(dados);

  form.reset();
  valorUnitarioSpan.textContent = "-";
  valorTotalSpan.textContent = "-";
  listarIngressos();
});

// Recalcular valores ao mudar tipo ou quantidade
tipoSelect.addEventListener("change", calcularValores);
quantidadeInput.addEventListener("input", calcularValores);

// Inicialização
preencherSessoes();
listarIngressos();
