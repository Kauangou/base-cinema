const listaSessoesDiv = document.getElementById("listaSessoes");

// LocalStorage
function obterSessoes() {
  return JSON.parse(localStorage.getItem("sessoes")) || [];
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

// Renderização
function criarCardSessao(sessao, index) {
  return `
    <div class="card shadow-sm">
      <div class="card-header bg-light">
        <div class="d-flex align-items-center justify-content-between flex-wrap gap-3">
          <div class="sessao-info flex-grow-1">
            <div class="sessao-titulo">${sessao.filme.titulo}</div>
            <div class="sessao-detalhes">
              <span><i class="bi bi-calendar-event"></i>${formatarDataHora(sessao.dataHora)}</span>
              <span><i class="bi bi-door-open"></i>Sala ${sessao.sala.nome}</span>
              <span><i class="bi bi-people"></i>${sessao.sala.capacidade} lugares</span>
            </div>
          </div>
          <div>
            <button class="btn btn-success btn-comprar" onclick="comprarIngresso(${index})">
              <i class="bi bi-ticket-perforated me-2"></i>Comprar Ingresso
            </button>
          </div>
        </div>
      </div>
    </div>`;
}

function mostrarSessoes() {
  const sessoes = obterSessoes();

  if (sessoes.length === 0) {
    listaSessoesDiv.innerHTML = `
      <div class="empty-state">
        <i class="bi bi-film"></i>
        <p class="mb-0">Nenhuma sessão disponível no momento.</p>
      </div>`;
    return;
  }

  const cards = sessoes.map((sessao, index) => criarCardSessao(sessao, index)).join("");
  listaSessoesDiv.innerHTML = cards;
}

// Navegação
function comprarIngresso(index) {
  sessionStorage.setItem("sessaoSelecionada", index);
  window.location.href = "../ingressos/venda-ingressos.html";
}

// Inicialização
mostrarSessoes();
