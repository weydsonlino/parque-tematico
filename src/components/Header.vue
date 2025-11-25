<template>
  <header class="header">
    <div class="logo">
      <RouterLink :to="{ name: 'painel' }" class="no-underline">🎢 Parque de Diversão</RouterLink>
    </div>
    <nav>
      <router-link to="/">Home</router-link>
      <router-link to="/cadastro-visitante" v-if="!logado">Cadastrar Visitante</router-link>
      <router-link to="/login" v-if="!logado">Login</router-link>
    </nav>
  </header>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useParqueStore } from '../stores/parque.js'
import { RouterLink } from 'vue-router'
const parqueStore = useParqueStore()
const { logado } = storeToRefs(parqueStore)
</script>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #4caf50;
  padding: 1rem 2rem;
  color: white;
  font-weight: bold;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
  border-radius: 0 0 8px 8px;
}

.header .logo {
  font-size: 1.5rem;
}

.header nav a {
  color: white;
  margin-left: 1.5rem;
  text-decoration: none;
  font-weight: normal;
  transition: 0.2s;
}

.header nav a:hover {
  text-decoration: underline;
}
</style>
