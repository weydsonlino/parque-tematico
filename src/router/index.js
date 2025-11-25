import { createRouter, createWebHistory } from 'vue-router'
import Cadastro from '../views/Cadastro.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue'),
    },
    {
      path: '/cadastro',
      name: 'cadastro',
      component: Cadastro,
    },
    {
      path: '/cadastro-visitante',
      name: 'cadastro-visitante',
      component: () => import('../views/CadastroVisitante.vue'),
    },
    {
      path: '/atracao/:nome',
      name: 'atracao',
      component: () => import('../views/AtracaoView.vue'),
      props: true,
    },
    {
      path: '/painel',
      name: 'painel',
      component: () => import('../views/PainelView.vue'),
    },
  ],
})

export default router
