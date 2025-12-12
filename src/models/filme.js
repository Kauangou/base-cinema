class Filme {
  constructor(titulo, sinopse, genero, classificacao, duracao, elenco, dataIncio, dataFim) {
    this.id = crypto.randomUUID();
    this.titulo = titulo;
    this.sinopse = sinopse;
    this.genero = genero;
    this.classificacao = classificacao;
    this.duracao = duracao;
    this.elenco = elenco;
    this.dataIncio = dataIncio;
    this.dataFim = dataFim;
  }
}
