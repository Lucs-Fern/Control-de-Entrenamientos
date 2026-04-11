const jwt = require('jsonwebtoken')

// funcion que se ejecuta antes de entrar a la ruta protegida
const verifyToken = (req, res, next) => {

    console.log('Middleware ejecutándose')

    // obtenemos el header Authorization completo
    const authHeader = req.headers.authorization

    // si no hay header se bloquea el acceso
    if (!authHeader) {
        return res.status(401).json({ message: 'no hay token' })
    }

    // el formato esperado es: "Bearer TOKEN"
    const token = authHeader.split(' ')[1]

    // si no se pudo extraer el token
    if (!token) {
        return res.status(401).json({ message: 'token mal formado' })
    }

    try {
        // verificamos si el token es valido usando la misma clave secreta
        const decoded = jwt.verify(token, 'secreto')

        // guardamos la info del usuario dentro de la peticion
        req.user = decoded

        // permitimos continuar hacia la ruta protegida
        next()

    } catch (error) {

        // si el token no sirve lo bloquea
        return res.status(401).json({ message: 'token invalido' })
    }
}

// exportamos la funcion para usar en otras partes
module.exports = verifyToken