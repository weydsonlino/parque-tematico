<template>
  <div>
    <main class="main-container">
      <h1>Atrações Disponíveis</h1>

      <div v-if="atracoes.length === 0" class="vazio">Nenhuma atração cadastrada.</div>

      <div class="atracoes-grid">
        <div v-for="atracao in atracoes" :key="atracao.nome" class="atracao-card">
          <h2>{{ atracao.nome }}</h2>
          <p><strong>Tipo:</strong> {{ atracao.tipo }}</p>
          <p><strong>Horário De Abertura:</strong> {{ atracao.horario }}</p>
          <p><strong>Capacidade:</strong> {{ atracao.capacidade }}</p>
          <p><strong>Faixa Etária:</strong> {{ atracao.faixaEtaria }} anos</p>
          <p v-if="atracao.passesPrioridade.length > 0">
            <strong>Prioridade:</strong> {{ atracao.passesPrioridade.join(', ') }}
          </p>
          <RouterLink
            :to="{ name: 'atracao', params: { nome: atracao.nome } }"
            class="text-blue-600 underline mt-2 inline-block"
          >
            Ver detalhes
          </RouterLink>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useParqueStore } from '../stores/parque.js'
import { RouterLink } from 'vue-router'

const parqueStore = useParqueStore()
const { atracoes } = storeToRefs(parqueStore)
</script>

<style scoped>
.main-container {
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 1rem;
}

h1 {
  text-align: center;
  margin-bottom: 2rem;
  color: #333;
}

.vazio {
  text-align: center;
  font-size: 1.2rem;
  color: #777;
}

.atracoes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
}

.atracao-card {
  background-color: #f9f9f9;
  border-radius: 10px;
  padding: 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition:
    transform 0.2s,
    box-shadow 0.2s;
}

.atracao-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.atracao-card h2 {
  margin-top: 0;
  margin-bottom: 0.5rem;
  color: #4caf50;
}
</style>
