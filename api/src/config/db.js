const {Pool} = require('pg');
require('dotenv').config({path: '../.env'});

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: Number(process.env.DB_PORT),
});

module.exports = pool;

pool.connect()
    .then(() => console.log('Connected to the database'))
    .catch((err) => console.error('Database connection error:', err.stack));


// pool.query('Select * from users', (err, res) => {
//     if (err) {
//         console.error('Error executing query:', err.stack);
//     } else {
//         console.log('Query result:', res.rows);
//     }
//     pool.end();
// });