require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
    connectionString: process.env.POSTGRES_URI
});

pool.on('error', (err: unknown) => console.error("Postgres pool connection error: ", err));

module.exports = pool;