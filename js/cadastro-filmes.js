const salas = JSON.parse(localStorage.getItem("salas")) || [];

class Filme {
  constructor(titulo, descricao, genero, classificacao, duracao, estreia) {
    this.titulo = titulo;
    this.descricao = descricao;
    this.genero = genero;
    this.classificacao = classificacao;
    this.duracao = duracao;
    this.estreia = estreia;
  }
}

const form = document.querySelector("form");
const listaFilmesDiv = document.getElementById("listaFilmes");

function listarFilmes() {
  const filmes = JSON.parse(localStorage.getItem("filmes")) || [];
  listaFilmesDiv.innerHTML = "<h4>Filmes Cadastrados:</h4>";
  if (filmes.length === 0) {
    listaFilmesDiv.innerHTML += "<p>Nenhum filme cadastrado.</p>";
    return;
  }
  filmes.forEach((filme) => {
    listaFilmesDiv.innerHTML += `<p>${filme.titulo} - ${filme.genero} - ${filme.classificacao}</p>`;
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const filme = new Filme(
    document.getElementById("titulo").value,
    document.getElementById("descricao").value,
    document.getElementById("genero").value,
    document.getElementById("classificacao").value,
    document.getElementById("duracao").value,
    document.getElementById("estreia").value
  );
  const filmes = JSON.parse(localStorage.getItem("filmes")) || [];
  filmes.push(filme);
  localStorage.setItem("filmes", JSON.stringify(filmes));
  form.reset();
  listarFilmes();
  alert("Filme cadastrado com sucesso!");
});

listarFilmes();
