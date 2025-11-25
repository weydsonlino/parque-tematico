<template>
  <div>
    <main class="main-container">
      <h1>Cadastrar Nova Atração</h1>

      <form @submit.prevent="salvar" class="form-atracao">
        <div class="form-group">
          <label>Nome da Atração</label>
          <input v-model="nome" required placeholder="Digite o nome da atração" />
        </div>

        <div class="form-group">
          <label>Tipo</label>
          <input v-model="tipo" required placeholder="Ex: Montanha-russa, Teatro..." />
        </div>

        <div class="form-group">
          <label>Horário</label>
          <input type="time" v-model="horario" required />
        </div>

        <div class="form-group">
          <label>Capacidade</label>
          <input
            type="number"
            v-model.number="capacidade"
            required
            placeholder="Número de pessoas por sessão"
          />
        </div>

        <div class="form-group">
          <label>Faixa Etária Mínima</label>
          <input type="number" v-model.number="faixaEtaria" required placeholder="Idade mínima" />
        </div>

        <div class="form-group">
          <label>Prioridade (opcional)</label>
          <input v-model="prioridadeInput" placeholder="Separar por vírgula, ex: VIP,Anual" />
        </div>

        <button type="submit">Cadastrar Atração</button>
      </form>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useParqueStore } from '../stores/parque.js'
import Header from '../components/Header.vue'
import router from '@/router/index.js'

const parqueStore = useParqueStore()

// Campos do formulário
const nome = ref('')
const tipo = ref('')
const capacidade = ref(0)
const horario = ref('')
const faixaEtaria = ref(0)
const prioridadeInput = ref('')

function salvar() {
  const prioridade = prioridadeInput.value
    ? prioridadeInput.value.split(',').map((p) => p.trim())
    : []

  console.log(nome.value, tipo.value, capacidade.value, faixaEtaria.value, prioridade)

  parqueStore.cadastrarAtracao(
    nome.value,
    tipo.value,
    capacidade.value,
    horario.value,
    faixaEtaria.value,
    prioridade,
  )
  parqueStore.filas.push(parqueStore.atracoes[parqueStore.atracoes.length - 1].fila)
  alert(`Atração "${nome.value}" cadastrada com sucesso!`)
  router.push('/')
}
</script>

<style scoped>
.main-container {
  max-width: 600px;
  margin: 2rem auto;
  padding: 0 1rem;
}

h1 {
  text-align: center;
  margin-bottom: 2rem;
  color: #333;
}

.form-atracao {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background-color: #f9f9f9;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  margin-bottom: 0.5rem;
  font-weight: bold;
  color: #555;
}

.form-group input {
  padding: 0.5rem;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 1rem;
  transition: 0.2s;
}

.form-group input:focus {
  outline: none;
  border-color: #4caf50;
  box-shadow: 0 0 5px rgba(76, 175, 80, 0.5);
}

button {
  padding: 0.8rem;
  background-color: #4caf50;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: 0.2s;
}

button:hover {
  background-color: #45a049;
}
</style>
