<template>
  <div>
    <main class="container">
      <h1>{{ atracao.nome }}</h1>

      <section class="infos">
        <p><strong>Tipo:</strong> {{ atracao.tipo }}</p>
        <p><strong>Capacidade:</strong> {{ atracao.capacidade }} pessoas</p>
        <p><strong>Faixa Etária:</strong> {{ atracao.faixaEtaria }}+</p>
        <p><strong>Horário:</strong> {{ atracao.horario }}</p>
        <p>
          <strong>Entradas Prioritárias:</strong>
          {{ atracao.passesPrioridade?.join(', ') || 'Nenhum' }}
        </p>
      </section>

      <hr />

      <section class="fila-section">
        <h2>Fila</h2>

        <p>
          Total na fila: <strong>{{ filaSize }}</strong>
        </p>

        <ul class="fila-list">
          <li v-for="(nome, index) in filaNomes" :key="index">{{ index + 1 }}. {{ nome }}</li>
        </ul>

        <div v-if="logado">
          <p class="posicao" v-if="minhaPosicao > 0">
            Sua posição na fila: <strong>{{ minhaPosicao }}</strong>
          </p>

          <button @click="entrarFila" class="btn-entrar">Entrar na Fila</button>
        </div>

        <div v-else class="aviso">Você precisa estar logado para entrar na fila.</div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useParqueStore } from '../stores/parque.js'
import Header from '../components/Header.vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const parqueStore = useParqueStore()

// Encontrar atração pelo nome da rota
const atracao = parqueStore.atracoes.find((a) => a.nome === route.params.nome)
const fila = atracao.fila

const logado = computed(() => parqueStore.logado)

// Lista de nomes da fila
const filaNomes = computed(() => fila.listar())

const filaSize = computed(() => fila.length)

// Posição do usuário logado
const minhaPosicao = computed(() => {
  if (!logado.value) return -1
  return fila.verPosicao(logado.value.cpf)
})

function entrarFila() {
  if (!logado.value) {
    alert('Você precisa estar logado.')
    return
  }

  let prioridade = false

  // Se o ingresso for VIP / Prioritário
  if (logado.value.tipoIngresso === 'VIP' || logado.value.tipoIngresso === 'Prioritário') {
    prioridade = true
  }

  fila.entrarNaFila(logado.value, prioridade)

  alert('Você entrou na fila!')
}
</script>

<style scoped>
.container {
  max-width: 700px;
  margin: 2rem auto;
  padding: 1rem;
}

.infos {
  background: #f8f8f8;
  padding: 1rem;
  border-radius: 10px;
  margin-bottom: 1.5rem;
}

.fila-list {
  background: #f0f0f0;
  padding: 1rem;
  border-radius: 10px;
  list-style: none;
}

.fila-list li {
  padding: 0.4rem 0;
}

.btn-entrar {
  margin-top: 1rem;
  background: #4caf50;
  color: white;
  padding: 0.7rem 1.2rem;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-size: 1rem;
}

.btn-entrar:hover {
  background: #45a049;
}

.aviso {
  margin-top: 1rem;
  color: #c00;
  font-weight: bold;
}

.posicao {
  margin-top: 1rem;
  font-size: 1.2rem;
}
</style>
