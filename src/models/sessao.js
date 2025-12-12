class Sessao {
  constructor(filme, sala, dataHora) {
    this.id = crypto.randomUUID();
    this.filme = filme;
    this.sala = sala;
    this.dataHora = dataHora;
  }
}
