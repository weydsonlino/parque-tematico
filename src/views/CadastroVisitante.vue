<template>
  <div>
    <main class="main-container">
      <h1>Cadastrar Visitante</h1>

      <form @submit.prevent="salvar" class="form-visitante">
        <div class="form-group">
          <label>Nome Completo</label>
          <input v-model="nome" required placeholder="Digite o nome" />
        </div>

        <div class="form-group">
          <label>CPF</label>
          <input v-model="cpf" required placeholder="Digite o CPF" />
        </div>

        <div class="form-group">
          <label>Data de Nascimento</label>
          <input type="date" v-model="dataNasc" required />
        </div>

        <div class="form-group">
          <label>Email</label>
          <input type="email" v-model="email" required placeholder="Digite o email" />
        </div>

        <div class="form-group">
          <label>Tipo de Ingresso</label>
          <select v-model="tipoIngresso">
            <option value="Regular">Regular</option>
            <option value="VIP">VIP</option>
            <option value="Anual">Anual</option>
            <option value="Prioritário">Prioritário</option>
          </select>
        </div>

        <button type="submit">Cadastrar Visitante</button>
      </form>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useParqueStore } from '../stores/parque.js'
import router from '@/router/index.js'
import Visitante from '@/classes/Visitante.js'

const parqueStore = useParqueStore()

const nome = ref('')
const cpf = ref('')
const dataNasc = ref('')
const email = ref('')
const tipoIngresso = ref('Regular')

function salvar() {
  parqueStore.cadastrarVisitante(
    nome.value,
    cpf.value,
    dataNasc.value,
    email.value,
    tipoIngresso.value,
  )

  alert(`Visitante "${nome.value}" cadastrado com sucesso!`)
  parqueStore.logado = new Visitante(
    nome.value,
    cpf.value,
    dataNasc.value,
    email.value,
    tipoIngresso.value,
  )
  router.push({ name: 'home' })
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

.form-visitante {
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

.form-group input,
.form-group select {
  padding: 0.5rem;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 1rem;
  transition: 0.2s;
}

.form-group input:focus,
.form-group select:focus {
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
