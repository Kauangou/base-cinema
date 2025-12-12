class Sala {
  constructor(nome, capacidade, tipo) {
    this.id = crypto.randomUUID();
    this.nome = nome;
    this.capacidade = capacidade;
    this.tipo = tipo;
  }
}
