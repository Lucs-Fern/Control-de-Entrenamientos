// importamos axios
import axios from 'axios'

// creamos una instancia de axios con configuración base
const api = axios.create({

  // URL base del backend
  baseURL: 'http://127.0.0.1:4000/api'

})


//interceptro de request

// este interceptor se ejecuta antes de cada petición
api.interceptors.request.use(

  (config) => {

    // obtenemos el token del localStorage
    const token = localStorage.getItem('token')

    // si existe token lo enviamos en los headers
    if (token) {
      config.headers.Authorization = 'Bearer ${token}'
    }

    // devolvemos la configuración modificada
    return config
  },

  (error) => {
    return Promise.reject(error)
  }

)


// exportamos la instancia para usarla en todo el proyecto
export default api