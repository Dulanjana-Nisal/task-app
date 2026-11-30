const CustomErrorHaddler = require("./CustomErrorHaddler.ts");
const statusCodes = require('http-status-codes')

class AuthenticationErrorHaddler extends CustomErrorHaddler{
    constructor(message: any){
        super(message)
        this.status = statusCodes.UNAUTHORIZED
        this.code = 'UNAUTHORIZED'
    } 
}

module.exports = AuthenticationErrorHaddler;