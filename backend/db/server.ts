const mongoose = require('mongoose');

const dbConnection = async (url: string)=>{
    await mongoose
        .connect(url)
        .then(()=>{console.log('Database connected!')})
        .catch((err: any)=>{console.log(err)})
}

module.exports = dbConnection;    