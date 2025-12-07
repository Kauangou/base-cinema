const filmes = JSON.parse(localStorage.getItem("filmes")) || [];

class Sala {
    constructor(nome, capacidade, tipo){
        this.nome = nome;
        this.capacidade = capacidade;
        this.tipo = tipo;
    }
}

const form = document.querySelector("form");
const listaSalasDiv = document.getElementById("listaSalas");

function listarSalas() {
    const salas = JSON.parse(localStorage.getItem("salas")) || [];
    listaSalasDiv.innerHTML = "<h4>Salas Cadastradas:</h4>";
    
    if (salas.length === 0) {
        listaSalasDiv.innerHTML += "<p>Nenhuma sala cadastrada.</p>";
        return;
    }
    
    salas.forEach(sala => {
        listaSalasDiv.innerHTML += `<p>${sala.nome} - Capacidade: ${sala.capacidade} - Tipo: ${sala.tipo}</p>`;
    });
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const sala = new Sala(
        document.getElementById("nomeSala").value,
        document.getElementById("capacidade").value,
        document.getElementById("tipoSala").value
    );
    
    const salas = JSON.parse(localStorage.getItem("salas")) || [];
    salas.push(sala);
    localStorage.setItem("salas", JSON.stringify(salas));
    
    form.reset();
    listarSalas();
    alert("Sala cadastrada com sucesso!");
});

listarSalas();