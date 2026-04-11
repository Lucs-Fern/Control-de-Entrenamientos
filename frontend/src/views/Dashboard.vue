<template>
  <div class="container">

    <!-- título -->
    <h1>Dashboard</h1>

    <!-- si hay usuario lo mostramos -->
    <div v-if="user" class="user-box">

      <!-- saludo personalizado -->
      <p>Bienvenido, {{ user.name }}</p>

      <!-- correo -->
      <p>{{ user.email }}</p>

    </div>

    <!-- si está cargando -->
    <p v-else>Cargando...</p>

    <!-- acciones principales -->
    <div class="actions">

      <!-- botón crear rutina -->
      <button class="primary" @click="goCreate">
        + Nueva Rutina
      </button>

      <!-- botón logout -->
      <button class="danger" @click="logout">
        Cerrar sesión
      </button>

    </div>

  </div>
</template>

<script setup>

// herramientas de Vue
import { ref, onMounted } from 'vue'

// router para redirecciones
import { useRouter } from 'vue-router'

// instancia router
const router = useRouter()

// variable reactiva donde guardamos el usuario
const user = ref(null)


// =========================
// OBTENER USUARIO DESDE BACKEND
// =========================
const getUser = async () => {

  try {

    // obtenemos token guardado
    const token = localStorage.getItem('token')

    // petición al backend
    const response = await fetch('http://127.0.0.1:4000/api/profile', {

      method: 'GET',

      headers: {
        'Content-Type': 'application/json',

        // enviamos token para autenticación
        'Authorization': `Bearer ${token}`
      }

    })

    // si falla el token (expirado o inválido)
    if (!response.ok) {

      logout() // cerramos sesión automáticamente
      return
    }

    // convertimos respuesta a JSON
    const data = await response.json()

    // guardamos usuario en la variable reactiva
    user.value = data

  } catch (error) {

    console.error('Error al obtener usuario:', error)

    // si hay error también cerramos sesión
    logout()
  }
}


// =========================
// LOGOUT
// =========================
const logout = () => {

  // eliminamos token del navegador
  localStorage.removeItem('token')

  // redirigimos al login
  router.push('/login')
}


// =========================
// IR A CREAR RUTINA
// =========================
const goCreate = () => {

  // navegación a la nueva vista
  router.push('/crear-rutina')
}


// =========================
// CUANDO CARGA EL COMPONENTE
// =========================
onMounted(() => {

  // obtenemos datos del usuario
  getUser()
})

</script>

<style scoped>

/* contenedor general */
.container {
  padding: 30px;
  color: white;
  background: #0f0f0f;
  min-height: 100vh;
}

/* caja de usuario */
.user-box {
  margin: 20px 0;
}

/* contenedor de botones */
.actions {
  margin-top: 20px;
}

/* botón principal (verde neón) */
.primary {
  background: #00ff88;
  border: none;
  padding: 12px 20px;
  margin-right: 10px;
  cursor: pointer;
  font-weight: bold;
}

/* botón logout (rojo) */
.danger {
  background: #ff3b3b;
  border: none;
  padding: 12px 20px;
  cursor: pointer;
  color: white;
}

button:hover {
  opacity: 0.8;
}

</style>