// Puxar sessões do localStorage
const sessoes = JSON.parse(localStorage.getItem("sessoes")) || [];
const listaSessoes = document.getElementById("listaSessoes");

if (sessoes.length === 0) {
    listaSessoes.innerHTML = "<p>Nenhuma sessão cadastrada.</p>";
} else {
    sessoes.forEach((sessao, index) => {
        const div = document.createElement("div");
        div.classList.add("list-group-item", "d-flex", "justify-content-between", "align-items-center");

        const info = document.createElement("div");
        info.innerHTML = `
            <strong>Filme:</strong> ${sessao.filme.titulo} <br>
            <strong>Sala:</strong> ${sessao.sala.nome} <br>
            <strong>Data e Hora:</strong> ${sessao.dataHora} <br>
            <strong>Preço:</strong> R$ ${sessao.preco.toFixed(2)}
        `;

        const botao = document.createElement("button");
        botao.classList.add("btn", "btn-success");
        botao.textContent = "Comprar Ingresso";

        // Ao clicar, salva o índice da sessão no sessionStorage e redireciona
        botao.addEventListener("click", () => {
            sessionStorage.setItem("sessaoSelecionada", index);
            window.location.href = "venda-ingressos.html";
        });

        div.appendChild(info);
        div.appendChild(botao);
        listaSessoes.appendChild(div);
    });
}
