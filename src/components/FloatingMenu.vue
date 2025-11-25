<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useParqueStore } from '../stores/parque'

const router = useRouter()
const store = useParqueStore()

const aberto = ref(false)

const rotas = [
  { nome: 'Home', path: '/' },
  { nome: 'Cadastrar Atração', path: '/cadastro' },
  { nome: 'Cadastrar Usuário', path: '/registrar' },
  { nome: 'Painel do Parque', path: '/painel' },
  { nome: 'Login', path: '/login' },
]
</script>

<template>
  <div class="floating-wrapper">
    <!-- MENU -->
    <div v-if="aberto" class="menu">
      <p class="menu-title">Rotas de Teste</p>

      <button
        v-for="r in rotas"
        :key="r.path"
        class="menu-item"
        @click="(router.push(r.path), (aberto = false))"
      >
        {{ r.nome }}
      </button>

      <button
        class="menu-item logout"
        v-if="store.logado"
        @click="((store.logado = null), (aberto = false))"
      >
        Logout (DEV)
      </button>
    </div>

    <!-- BOTÃO FLUTUANTE -->
    <button class="float-btn" @click="aberto = !aberto">☰</button>
  </div>
</template>

<style scoped>
.floating-wrapper {
  position: fixed;
  bottom: 20px;
  right: 20px;
}

.float-btn {
  background: #4caf50;
  color: white;
  border: none;
  border-radius: 50%;
  width: 60px;
  height: 60px;
  font-size: 1.8rem;
  font-weight: bold;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
  transition: 0.2s;
}

.float-btn:hover {
  transform: scale(1.08);
  background: #43a047;
}

/* MENU */
.menu {
  position: absolute;
  bottom: 75px;
  right: 0;
  background: white;
  padding: 1rem;
  border-radius: 14px;
  width: 200px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
}

.menu-title {
  font-weight: bold;
  font-size: 1rem;
  margin-bottom: 0.5rem;
  text-align: center;
  color: #333;
}

.menu-item {
  width: 100%;
  padding: 0.5rem;
  margin: 0.25rem 0;
  background: #eeeeee;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: 0.15s;
}

.menu-item:hover {
  background: #dcdcdc;
}

.logout {
  background: #ff4b4b;
  color: white;
}

.logout:hover {
  background: #e53935;
}
</style>
