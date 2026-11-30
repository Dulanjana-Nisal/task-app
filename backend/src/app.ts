require('dotenv').config();
const dbConnection = require('../db/server.ts');
const errorHaddlerMiddleware = require('../middleware/errorHaddlerMiddlewre.ts');
const notfoundMiddleware = require('../middleware/notfoundMiddleware.ts');
const userRouters = require('../routers/usersRouter.ts')
const taskRouters = require('../routers/tasksRouter.ts')
const cors = require('cors')

//import express
const express = require('express');
const app = express();

//middleware
app.use(express.json());
app.use(cors());

//routers
app.use('/api/v1/user', userRouters);
app.use('/api/v1/tasks', taskRouters);

app.get('/api/v1/data', (req: any, res: any) => {
    res.send('Task App')
})

//errors haddler
app.use(errorHaddlerMiddleware);
app.use(notfoundMiddleware)

//connections
const PORT = process.env.PORT || 5001;
const connection = async () => {
    try {
        await dbConnection(process.env.mongo_URI)
        app.listen(PORT, () => { console.log(`Server running from port ${PORT}`) });
    }
    catch (error) {
        console.log(error)
    }
}

connection();