const { Pool } = require('pg')

//configuracion de conexoin a postgresql
const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'postgres',
    password: '123',
    port: 5432
})

//expotamos la conexion
module.exports = pool