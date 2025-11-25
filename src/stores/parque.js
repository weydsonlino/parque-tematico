import { defineStore } from 'pinia'
import Atracao from '../classes/Atracao.js'
import Visitante from '../classes/Visitante.js'
import Fila from '../classes/Fila.js'

export const useParqueStore = defineStore('parque', {
  state: () => ({
    atracoes: [],
    visitantes: [],
    logado: null,
    filas: [],
  }),

  actions: {
    cadastrarAtracao(nome, tipo, capacidade, horario, faixaEtaria, passesPrioridade) {
      const atracao = new Atracao(nome, tipo, capacidade, horario, faixaEtaria, passesPrioridade)

      this.atracoes.push(atracao)
    },

    cadastrarVisitante(nome, cpf, dataNasc, email, tipoIngresso) {
      const visitante = new Visitante(nome, cpf, dataNasc, email, tipoIngresso)
      this.visitantes.push(visitante)
    },
  },
})
