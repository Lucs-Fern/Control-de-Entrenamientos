<template>
  <div class="background">

    <!-- capa oscura -->
    <div class="overlay">

      <div class="content">

        <!-- nombre de la app -->
        <h1>FitTrack</h1>

        <!-- frase -->
        <p>Tu progreso empieza hoy</p>

        <!-- formulario -->
        <div class="form">

          <!-- input email -->
          <input 
            type="email"
            placeholder="Correo"
            v-model="email"
          />

          <!-- input password -->
          <input 
            type="password"
            placeholder="Contraseña"
            v-model="password"
          />

          <!-- botón login -->
          <button @click="handleLogin">
            Iniciar sesión
          </button>

          <!-- link a register -->
          <span>
            ¿No tienes cuenta?
            <router-link to="/register">Regístrate</router-link>
          </span>

        </div>

      </div>

    </div>

  </div>
</template>

<script setup>
import { useAuthStore } from '../stores/auth.js'
const auth = useAuthStore()
// importamos ref para variables reactivas
import { ref } from 'vue'

// importamos router para redirección
import { useRouter } from 'vue-router'

// importamos axios configurado
import api from '../services/api'

// inicializamos router
const router = useRouter()

// variable para guardar email
const email = ref('')

// variable para guardar contraseña
const password = ref('')

// función login

const handleLogin = async () => {

  try {

    // usamos pinia para hacer login
    const data = await auth.login(email.value, password.value)

    // redirigimos al dashboard
    router.push('/dashboard')

    // mostramos mensaje del backend
    alert(data.message)

  } catch (error) {

    console.error('error en login:', error)

  }
}

</script>

<style scoped>

/* fondo con imagen */
.background {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;

  background: url('@/assets/gym.jpg');
  background-size: cover;
  background-position: center 65%;
  background-repeat: no-repeat;
}

/* capa oscura */
.overlay {
  height: 100%;
  background: linear-gradient(
    rgba(0,0,0,0.85),
    rgba(0,0,0,0.6)
  );
}

/* contenedor centrado */
.content {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: white;
}

/* título */
h1 {
  font-size: 55px;
  margin-bottom: 10px;
}

/* frase */
p {
  margin-bottom: 30px;
  color: #ccc;
}

/* formulario */
.form {
  width: 320px;
  display: flex;
  flex-direction: column;

  backdrop-filter: blur(8px);
  background: rgba(0,0,0,0.4);
  padding: 25px;
  border-radius: 12px;
}

/* inputs */
input {
  margin: 10px 0;
  padding: 12px;
  border: none;
  border-radius: 6px;
}

/* botón */
button {
  margin-top: 10px;
  padding: 12px;
  background: #00c853;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

/* hover */
button:hover {
  background: #00b44a;
}

/* texto inferior */
span {
  margin-top: 15px;
  font-size: 14px;
}

/* link */
a {
  color: #00c853;
  text-decoration: none;
}

/* tablets */
@media (max-width: 768px) {
  h1 {
    font-size: 40px;
  }

  .form {
    width: 280px;
  }
}

/* celulares */
@media (max-width: 480px) {
  h1 {
    font-size: 32px;
  }

  p {
    font-size: 14px;
  }

  .form {
    width: 90%;
    padding: 20px;
  }
}

</style>