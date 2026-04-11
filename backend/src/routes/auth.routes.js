// importamos la conexión a la base de datos
const pool = require('../config/db')

// importamos middleware para rutas protegidas
const verifyToken = require('../middlewares/auth')

// importamos express
const express = require('express')

// creamos el router
const router = express.Router()

// importamos bcrypt para encriptar contraseñas
const bcrypt = require('bcrypt')

// importamos jsonwebtoken para crear tokens
const jwt = require('jsonwebtoken')





//register
router.post('/register', async (req, res) => {

    // obtenemos datos del frontend
    const { email, password, name } = req.body

    try{

        // verificamos si el usuario ya existe
        const userExist = await pool.query(
            'SELECT * FROM users WHERE email = $1',
            [email]
        )
        
        // si existe, bloqueamos registro
        if(userExist.rows.length > 0){
            return res.status(400).json({message: 'El usuario ya existe'})
        }

        // generamos salt para encriptación
        const salt = await bcrypt.genSalt(10)

        // encriptamos la contraseña
        const hashedPassword = await bcrypt.hash(password, salt)

        // insertamos el usuario en la base de datos
        await pool.query(
            'INSERT INTO users (email, password, name, role_id) VALUES ($1, $2, $3, $4)',
            [email, hashedPassword, name, 2] // 2 = user
        )

        // respuesta exitosa
        res.json({ message: 'Usuario registrado en la base de datos' })

    }catch(error){

        console.error(error)

        res.status(500).json({message: 'Error en el servidor'})
    }

})




//login
router.post('/login', async (req, res) => {

    // obtenemos datos del frontend
    const { email, password } = req.body

    try {

        //buscamos usuario + rol jOIN
        const result = await pool.query(
            `SELECT users.*, roles.name AS role
             FROM users
             JOIN roles ON users.role_id = roles.id
             WHERE users.email = $1`,
            [email]
        )

        // obtenemos el usuario
        const user = result.rows[0]

        // si no existe
        if (!user) {
            return res.status(400).json({ message: 'Usuario no existe' })
        }

        // comparamos contraseña
        const validPassword = await bcrypt.compare(password, user.password)

        // si no coincide
        if (!validPassword) {
            return res.status(400).json({ message: 'Contraseña incorrecta' })
        }

        //creamos token incluyendo el rol
        const token = jwt.sign(
            {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role //ahora si viene del JOIN
            },
            'secreto',
            { expiresIn: '1h' }
        )

        // enviamos respuesta
        res.json({
            message: 'Login exitoso',
            token: token,
            role: user.role // opcional pero útil para frontend
        })

    } catch (error) {

        console.error(error)

        res.status(500).json({ message: 'Error en el servidor' })
    }

})





// ruta protegida
router.get('/perfil', verifyToken, (req, res) =>{

    console.log('entro a ruta protegida')

    res.json({
        message: 'Acceso permitido',
        user: req.user
    })
})




// exportamos el router
module.exports = router