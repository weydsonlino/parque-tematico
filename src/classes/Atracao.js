import Fila from './Fila.js'
export default class Atracao {
  constructor(nome, tipo, capacidade, horario, faixaEtaria, passesPrioridade) {
    this.nome = nome
    this.tipo = tipo
    this.capacidade = capacidade
    this.horario = horario
    this.faixaEtaria = faixaEtaria
    this.passesPrioridade = passesPrioridade
    this.fila = new Fila(this, [])
  }

  entrarNaFila(visitante) {
    let prioridade = false
    if (this.passesPrioridade.includes(visitante.tipoIngresso)) {
      prioridade = true
    } else {
      prioridade = false
    }
    visitante.historicoVisitas.push(this.nome)
    console.log('Entrando na fila! com prioridade?' + prioridade)
    this.fila.entrarNaFila(visitante, prioridade)
  }

  getNome() {
    return this.nome
  }
  setNome(nome) {
    this.nome = nome
  }
  getTipo() {
    return this.tipo
  }
  setTipo(tipo) {
    this.tipo = tipo
  }
  getCapacidade() {
    return this.capacidade
  }
  setCapacidade(capacidade) {
    this.capacidade = capacidade
  }
  getHorario() {
    return this.horario
  }
  setHorario(horario) {
    this.horario = horario
  }
  getFaixaEtaria() {
    return this.faixaEtaria
  }
  setFaixaEtaria(faixaEtaria) {
    this.faixaEtaria = faixaEtaria
  }
  getPassesPrioridade() {
    return this.passesPrioridade
  }
  setPassesPrioridade(passesPrioridade) {
    this.passesPrioridade = passesPrioridade
  }
}
