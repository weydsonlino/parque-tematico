import Cartao from './Cartao'
export default class Visitante {
  constructor(nome, cpf, dataNascimento, email, tipoIngresso) {
    this.nome = nome
    this.cpf = cpf
    this.dataNascimento = dataNascimento
    this.email = email
    this.tipoIngresso = tipoIngresso || 'Regular'
    this.cartao = null
    this.filas = []
    this.historicoVisitas = []
  }

  getFilas() {
    console.log(this.filas)
    return this.filas
  }
  setFilas(filas) {
    this.filas.push(filas)
  }

  getNome() {
    return this.nome
  }
  setNome(nome) {
    this.nome = nome
  }
  getCpf() {
    return this.cpf
  }
  setCpf(cpf) {
    this.cpf = cpf
  }
  getDataNascimento() {
    return this.dataNascimento
  }
  setDataNascimento(dataNascimento) {
    this.dataNascimento = dataNascimento
  }
  getEmail() {
    return this.email
  }
  setEmail(email) {
    this.email = email
  }
  getTipoIngresso() {
    return this.tipoIngresso
  }
  setTipoIngresso(tipoIngresso) {
    this.tipoIngresso = tipoIngresso
  }
  setCartao(numero, validade, cvv, nomeTitular) {
    this.cartao = new Cartao(numero, validade, cvv, nomeTitular)
  }
  getCartao() {
    return this.cartao
  }
}
