const statusCodes = require('http-status-codes')

const notfoundMiddleware = (req: any, res: any, next: any)=>{
    res.status(statusCodes.NOT_FOUND).send('Route not found')
}

module.exports = notfoundMiddleware;