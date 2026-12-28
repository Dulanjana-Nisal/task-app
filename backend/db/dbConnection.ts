const pool = require("./index.ts");

const dbConnection = async () => {
    try{
        const res = await pool.query("SELECT NOW();");
        console.log('Database connected! on: ', res.rows[0].now);
    }
    catch(err){
        throw new Error(`Database connection failed: ${err}`);
    }
    finally{
        pool.end();
    }
}

module.exports = dbConnection;