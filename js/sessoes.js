const listaSessoesDiv = document.getElementById("listaSessoes");
const sessoes = JSON.parse(localStorage.getItem("sessoes")) || [];

function mostrarSessoes() {
    listaSessoesDiv.innerHTML = "";
    if (sessoes.length === 0) {
        listaSessoesDiv.innerHTML = "<p>Nenhuma sessão cadastrada.</p>";
        return;
    }

    sessoes.forEach((sessao, index) => {
        const div = document.createElement("div");
        div.classList.add("list-group-item", "d-flex", "justify-content-between", "align-items-center");
        div.innerHTML = `
            <div>
                <strong>${sessao.filme.titulo}</strong> - Sala: ${sessao.sala.nome} - ${sessao.dataHora} - ${sessao.formato} - R$${sessao.preco}
            </div>
            <button class="btn btn-success btn-sm">Comprar Ingresso</button>
        `;
        div.querySelector("button").addEventListener("click", () => {
            sessionStorage.setItem("sessaoSelecionada", index);
            window.location.href = "venda-ingressos.html";
        });
        listaSessoesDiv.appendChild(div);
    });
}

mostrarSessoes();
