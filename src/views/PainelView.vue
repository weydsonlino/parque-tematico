<script setup>
import { computed } from 'vue'
import { useParqueStore } from '../stores/parque'
import Header from '../components/Header.vue'

const parque = useParqueStore()

const estatisticas = computed(() => {
  return parque.atracoes.map((a) => {
    const fila = a.fila

    return {
      nome: a.nome,
      capacidade: a.capacidade || 20,
      quantidade: fila.length,
      proximo: fila.head ? fila.head.visitante.nome : 'Ninguém',
      pessoas: fila.listar(),
    }
  })
})
</script>

<template>
  <div>
    <main class="main-container">
      <h1>Painel de Controle do Parque</h1>

      <div class="grid">
        <div v-for="(e, index) in estatisticas" :key="index" class="card">
          <h2>{{ e.nome }}</h2>

          <div class="info">
            <p><strong>Capacidade:</strong> {{ e.capacidade }} pessoas</p>
            <p><strong>Na fila:</strong> {{ e.quantidade }}</p>
            <p>
              <strong>Próximo:</strong>
              <span class="highlight">{{ e.proximo }}</span>
            </p>
          </div>

          <h3>Fila completa</h3>

          <ul v-if="e.pessoas.length > 0" class="fila-lista">
            <li v-for="(p, i) in e.pessoas" :key="i">
              <span class="pos">{{ i + 1 }}º</span> {{ p }}
            </li>
          </ul>

          <p v-else class="empty">Fila vazia</p>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.main-container {
  max-width: 900px;
  margin: 2rem auto;
  padding: 0 1rem;
}

h1 {
  text-align: center;
  margin-bottom: 2rem;
  color: #333;
  font-size: 2rem;
  font-weight: 800;
}

.grid {
  display: grid;
  gap: 1.5rem;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
}

.card {
  background: #ffffff;
  padding: 1.5rem;
  border-radius: 14px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.1);
  transition: 0.2s;
}

.card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
}

.card h2 {
  font-size: 1.4rem;
  margin-bottom: 0.8rem;
  color: #2c3e50;
  font-weight: 700;
}

.info p {
  margin: 0.3rem 0;
  color: #444;
  font-size: 0.95rem;
}

.highlight {
  color: #4caf50;
  font-weight: bold;
}

h3 {
  margin-top: 1.2rem;
  font-size: 1.1rem;
  font-weight: 700;
  color: #333;
}

.fila-lista {
  margin-top: 0.6rem;
  padding-left: 1rem;
}

.fila-lista li {
  margin: 0.3rem 0;
  list-style: none;
  padding: 0.3rem 0.4rem;
  background: #f2f2f2;
  border-radius: 6px;
}

.pos {
  font-weight: bold;
  color: #4caf50;
  margin-right: 6px;
}

.empty {
  color: #888;
  font-style: italic;
  margin-top: 0.5rem;
}
</style>
