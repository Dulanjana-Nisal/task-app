const CustomErrorHaddler = require("./CustomErrorHaddler.ts");
const statusCodes = require('http-status-codes')

class NotfoundErrorHaddler extends CustomErrorHaddler{
    constructor(message: string){
        super(message)
        this.status = statusCodes.NOT_FOUND
        this.code = 'NOT_FOUND'
    }
}

module.exports = NotfoundErrorHaddler;