class Node {
  constructor(visitante, prioridade) {
    this.visitante = visitante
    this.next = null
    this.prioridade = prioridade
  }
}

export default class Fila {
  constructor(atracao) {
    this.primeiro = null
    this.ultimo = null
    this.length = 0
    this.atracao = atracao
  }

  entrarNaFila(visitante, prioridade) {
    const novo = new Node(visitante, prioridade)
    visitante.setFilas(this)
    visitante.historicoVisitas.push(this.atracao)
    if (!this.primeiro) {
      this.primeiro = novo
      this.ultimo = novo
      this.length++
      console.log('Entrei na fila')
      return
    }

    if (prioridade) {
      let proximoNaFila = this.primeiro
      console.log(proximoNaFila.prioridade)
      for (let i = 0; i < this.length; i++) {
        if (!proximoNaFila.prioridade) {
          if (i === 0) {
            novo.next = this.primeiro
            this.primeiro = novo
            this.length++
            console.log('Entrei na fila')
            break
          }
        }
        if (i + 1 == this.length) {
          this.ultimo.next = novo
          this.ultimo = novo
          this.length++
          console.log('Entrei na fila')
          break
        }
        proximoNaFila = proximoNaFila.next
      }
      return
    }

    this.ultimo.next = novo
    this.ultimo = novo
    this.length++
    console.log('Entrei na fila')
    return
  }

  sairDaFila() {
    if (!this.primeiro) return null

    const removido = this.primeiro
    this.primeiro = this.primeiro.next

    if (!this.primeiro) this.ultimo = null

    this.length--
    return removido.visitante
  }

  verPosicao(cpf) {
    let atual = this.primeiro
    let pos = 1

    while (atual) {
      if (atual.visitante.cpf === cpf) return pos
      atual = atual.next
      pos++
    }

    return -1
  }

  listar() {
    let atual = this.primeiro
    const arr = []
    while (atual) {
      arr.push(atual.visitante.nome)
      atual = atual.next
    }
    console.log('Fila atual: ', arr)
    return arr
  }
  getAtracao() {
    return this.atracao
  }
}
