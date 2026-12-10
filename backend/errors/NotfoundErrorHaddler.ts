const CustomErrorHaddler = require("./CustomErrorHaddler.ts");
const statusCodes = require('http-status-codes')

class NotfoundErrorHaddler extends CustomErrorHaddler{
    constructor(message: string){
        super(message, statusCodes.NOT_FOUND ,'NOT_FOUND');
    }
}

module.exports = NotfoundErrorHaddler;