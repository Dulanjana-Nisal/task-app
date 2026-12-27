require('dotenv').config();
import { Pool } from 'pg';

const pool = new Pool({
    connectionString: process.env.POSTGRES_URI
});

pool.on('error', (err) => console.error("Postgres pool connection error: ", err));

export default pool;