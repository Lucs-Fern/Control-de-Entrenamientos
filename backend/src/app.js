// importamos la libreria express para crear el servidor
const express = require('express')

// importamos cors permite que el frontend se conecte al backend 
const cors = require('cors')

// creamos nuestro servidor
const app = express()

// activamos cors para poder hacer peticiones del front al back
app.use(cors())

// permite que el servidor entienda datos en formato Json
app.use(express.json())

// importamos rutas de autenticacion (login y register)
const authRoutes = require('./routes/auth.routes')

// importamos rutas de profile
const profileRoutes = require('./routes/profile')

// usamos las rutas
app.use('/api', authRoutes)
app.use('/api', profileRoutes)

// ruta de prueba para verificar que el servidor funciona
app.get('/', (req, res) => {
    res.send('API funcionando :=)')
})

// encendemos el servidor en el puerto 4000
app.listen(4000, () => {
  console.log('Servidor corriendo en http://127.0.0.1:4000')
})