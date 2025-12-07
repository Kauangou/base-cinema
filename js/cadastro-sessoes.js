// Puxar filmes e salas
const filmes = JSON.parse(localStorage.getItem("filmes")) || [];
const salas = JSON.parse(localStorage.getItem("salas")) || [];

// Selecionar selects
const selectFilme = document.getElementById("filme");
const selectSala = document.getElementById("sala");

// Preencher filmes
filmes.forEach((filme, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = filme.titulo;
    selectFilme.appendChild(option);
});

// Preencher salas
salas.forEach((sala, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = sala.nome;
    selectSala.appendChild(option);
});

// Classe Sessão
class Sessao {
    constructor(filme, sala, idioma, preco, dataHora, formato){
        this.filme = filme;
        this.sala = sala;
        this.idioma = idioma;
        this.preco = preco;
        this.dataHora = dataHora;
        this.formato = formato;
    }
}

const form = document.querySelector("form");
const listaSessoesDiv = document.getElementById("listaSessoes");

function listarSessoes() {
    const sessoes = JSON.parse(localStorage.getItem("sessoes")) || [];
    listaSessoesDiv.innerHTML = "<h4>Sessões Cadastradas:</h4>";
    if (sessoes.length === 0) {
        listaSessoesDiv.innerHTML += "<p>Nenhuma sessão cadastrada.</p>";
        return;
    }
    sessoes.forEach(sessao => {
        listaSessoesDiv.innerHTML += `<p>${sessao.filme.titulo} - Sala: ${sessao.sala.nome} - ${sessao.dataHora} - ${sessao.formato} - R$${sessao.preco}</p>`;
    });
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const sessao = new Sessao(
        filmes[selectFilme.value],
        salas[selectSala.value],
        document.getElementById("idioma").value,
        document.getElementById("preco").value,
        document.getElementById("dataHora").value,
        document.getElementById("formato").value
    );
    let sessoes = JSON.parse(localStorage.getItem("sessoes")) || [];
    sessoes.push(sessao);
    localStorage.setItem("sessoes", JSON.stringify(sessoes));
    form.reset();
    listarSessoes();
    alert("Sessão cadastrada com sucesso!");
});

listarSessoes();
