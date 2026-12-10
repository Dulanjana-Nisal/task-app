import { Request, Response } from "express";
const statusCodes = require('http-status-codes')

const notfoundMiddleware = (req: Request, res: Response, next: any)=>{
    res.status(statusCodes.NOT_FOUND).send('Route not found')
}

module.exports = notfoundMiddleware;