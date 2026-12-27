import pool from ".";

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

export default dbConnection;