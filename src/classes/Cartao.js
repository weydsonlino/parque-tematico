export default class Cartao {
  constructor(numero, validade, cvv, nomeTitular) {
    this.numero = numero
    this.validade = validade
    this.cvv = cvv
    this.nomeTitular = nomeTitular
  }
  getDadosCartao() {
    return {
      numero: this.numero,
      validade: this.validade,
      cvv: this.cvv,
      nomeTitular: this.nomeTitular,
    }
  }
}
