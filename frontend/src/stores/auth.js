// importamos defineStore de pinia
import { defineStore } from 'pinia'

// importamos axios configurado
import api from '../services/api'

// creamos store
export const useAuthStore = defineStore('auth', {

  // estado global
  state: () => ({
    user: null,
    token: localStorage.getItem('token') || null
  }),

  // acciones (funciones)
  actions: {

    // funcion login
    async login(email, password) {

      try {

        // hacemos peticion al backend
        const response = await api.post('/login', {
          email,
          password
        })

        const data = response.data

        // guardamos token
        this.token = data.token
        localStorage.setItem('token', data.token)

        // obtenemos perfil del usuario
        await this.getProfile()

        return data

      } catch (error) {
        throw error
      }

    },

    // obtener datos del usuario
    async getProfile() {

      try {

        // llamamos ruta protegida
        const response = await api.get('/perfil')

        // guardamos usuario
        this.user = response.data.user

      } catch (error) {

        console.error(error)

      }

    },

    // cerrar sesion
    logout() {

      this.user = null
      this.token = null

      localStorage.removeItem('token')
    }

  }

})