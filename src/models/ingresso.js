class Ingresso {
  constructor(valorInteira, valorMeia, sessao) {
    this.id = crypto.randomUUID();
    this.valorInteira = valorInteira;
    this.valorMeia = valorMeia;
    this.sessao = sessao;
  }
}
