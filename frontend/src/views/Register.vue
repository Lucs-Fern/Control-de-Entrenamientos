<script setup>

//importamos ref
import { ref } from 'vue'

// 🔥 importamos router para redirigir
import { useRouter } from 'vue-router'

const router = useRouter()

//variables para guardar datos del formulario
const name = ref('')
const email = ref('')
const password = ref('')

//función para registrar usuario
const handleRegister = async () => {

  try {

    //petición al backend
    const response = await fetch('http://127.0.0.1:4000/api/register', {

      method: 'POST',

      headers: {
        'Content-Type': 'application/json'
      },

      body: JSON.stringify({
        name: name.value,
        email: email.value,
        password: password.value
      })

    })

    //convertimos respuesta
    const data = await response.json()

    //mostramos resultado
    console.log('Respuesta:', data)

    alert(data.message)

    // 🔥 si todo sale bien → ir al login
    if (response.ok) {
      router.push('/login')
    }

  } catch (error) {

    console.error('Error:', error)
  }
}

</script>

<template>
  <div class="background">

    <!-- capa oscura -->
    <div class="overlay">

      <div class="content">

        <h1>FitTrack</h1>

        <p>Crea tu cuenta y comienza</p>

        <div class="form">

          <input 
            type="text"
            placeholder="Nombre"
            v-model="name"
          />
          
          <input 
            type="email" 
            placeholder="Correo"
            v-model="email"
          />

          <input 
            type="password" 
            placeholder="Contraseña"
            v-model="password"
          />

          <button @click="handleRegister">
            Registrarse
          </button>

          <!-- 🔥 volver al login -->
          <span>
            ¿Ya tienes cuenta?
            <router-link to="/login">Inicia sesión</router-link>
          </span>

        </div>

      </div>

    </div>

  </div>
</template>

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

/* texto */
span {
  margin-top: 15px;
  font-size: 14px;
}

/* link */
a {
  color: #00c853;
  text-decoration: none;
}

/* responsive */
@media (max-width: 768px) {
  h1 {
    font-size: 40px;
  }

  .form {
    width: 280px;
  }
}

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