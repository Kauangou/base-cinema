const sessaoSelect = document.getElementById("sessao");
const sessoes = JSON.parse(localStorage.getItem("sessoes")) || [];
const sessaoSelecionada = sessionStorage.getItem("sessaoSelecionada");

// Preencher select com sessões
sessoes.forEach((sessao, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = `${sessao.filme.titulo} - Sala: ${sessao.sala.nome} - ${sessao.dataHora} - ${sessao.formato} - R$${sessao.preco}`;
    if (sessaoSelecionada && parseInt(sessaoSelecionada) === index) {
        option.selected = true;
    }
    sessaoSelect.appendChild(option);
});

document.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault();
    const ingresso = {
        sessao: sessaoSelect.value,
        nomeCliente: document.getElementById("nomeCliente").value,
        cpf: document.getElementById("cpf").value,
        assento: document.getElementById("assento").value,
        pagamento: document.getElementById("pagamento").value
    };

    let ingressos = JSON.parse(localStorage.getItem("ingressos")) || [];
    ingressos.push(ingresso);
    localStorage.setItem("ingressos", JSON.stringify(ingressos));

    alert("Ingresso vendido com sucesso!");
    e.target.reset();
});
