// create router crea el sistema de rutas
// create web history permite usar URLs normales /login
import { createRouter, createWebHistory } from 'vue-router'

// importamos vistas
import CreateRoutine from '../views/CreateRoutine.vue'
import Dashboard from '../views/Dashboard.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'

// importamos pinia store
import { useAuthStore } from '../stores/auth'

// definimos rutas
const routes = [

  // login
  {
    path: '/login',
    component: Login
  },

  // registro
  {
    path: '/register',
    component: Register
  },

  // dashboard (protegido)
  {
    path: '/dashboard',
    component: Dashboard,
    meta: { requiresAuth: true }
  },

  // crear rutina (protegido también)
  {
    path: '/crear-rutina',
    component: CreateRoutine,
    meta: { requiresAuth: true } // 🔥 importante
  },

  // admin
  {
    path: '/admin',
    component: Dashboard,
    meta: { requiresAuth: true, admin: true }
  },

  // ruta raíz
  {
    path: '/',
    redirect: '/login'
  }

]

// creamos router
const router = createRouter({
  history: createWebHistory(),
  routes
})


// =========================
// GUARD DE AUTENTICACION Y ROL
// =========================

router.beforeEach((to, from, next) => {

  const auth = useAuthStore()

  const requiresAuth = to.meta.requiresAuth
  const requiresAdmin = to.meta.admin

  // si necesita login y no hay token
  if (requiresAuth && !auth.token) {
    return next('/login')
  }

  // si necesita admin y no es admin
  if (requiresAdmin && auth.user?.role !== 'admin') {
    return next('/dashboard')
  }

  next()
})


// exportamos router
export default router