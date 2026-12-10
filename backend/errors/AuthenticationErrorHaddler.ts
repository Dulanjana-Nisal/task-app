const CustomErrorHaddler = require("./CustomErrorHaddler.ts");
const statusCodes = require('http-status-codes')

class AuthenticationErrorHaddler extends CustomErrorHaddler{
    constructor(message: String){
        super(message, statusCodes.UNAUTHORIZED, 'UNAUTHORIZED');
    } 
}

module.exports = AuthenticationErrorHaddler;