const AuthenticationErrorHaddler = require("./AuthenticationErrorHaddler.ts");
const BadrequestErrorHaddler = require("./BadrequestErrorHadder.ts");
const CustomErrorHaddler = require("./CustomErrorHaddler.ts");
const NotfoundErrorHaddler = require("./NotfoundErrorHaddler.ts");

module.exports = {
    CustomErrorHaddler,
    BadrequestErrorHaddler,
    AuthenticationErrorHaddler,
    NotfoundErrorHaddler
}