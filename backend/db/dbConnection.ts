const pool = require("./index.ts");

const dbConnection = async () => {
    try{
        const res = await pool.query("SELECT NOW();");
        console.log('Database connected! on: ', res.rows[0].now);
    }
    catch(err){
        pool.end();
        throw new Error(`Database connection failed: ${err}`);
    }
}

module.exports = dbConnection;