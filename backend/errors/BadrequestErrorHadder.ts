const CustomErrorHaddler = require("./CustomErrorHaddler.ts");
const statusCodes = require('http-status-codes')

class BadrequestErrorHaddler extends CustomErrorHaddler{
    constructor(message: string){
        super(message, statusCodes.BAD_REQUEST, 'BAD_REQUEST');
    }
}

module.exports = BadrequestErrorHaddler;