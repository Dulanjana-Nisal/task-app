const Users = require('../models/userModels.ts');
const asyncErrorHaddler = require('../utils/asyncHaddler.ts');
const BadrequestErrorHaddler = require('../errors/BadrequestErrorHadder.ts');
const NotfoundErrorHaddler = require('../errors/NotfoundErrorHaddler.ts');
const statusCodes = require('http-status-codes');
import { Request, Response } from "express";

type BodyTypes = {
    email?: String;
    name?: String;
    password?: String;
}

//user register
const userRegisterController = asyncErrorHaddler(async (req: Request<BodyTypes>, res: Response) => {
    const { email, name, password } = req.body;

    if (!name || !email || !password) { throw new BadrequestErrorHaddler('Please provide name, email and password!') }

    const registerUser = await Users.create(req.body);

    res.status(200).send({ success: true, name: registerUser.name, email: registerUser.email });
});

//login users
const userLoginController = asyncErrorHaddler(async (req: Request<BodyTypes>, res: Response) => {
    const { email, password } = req.body;

    //check email and password
    if (!email || !password) { throw new BadrequestErrorHaddler('Please provide email and password!') }

    const userLogin = await Users.findOne({ email: email });

    // check email is in db
    if (!userLogin) { throw new NotfoundErrorHaddler('Email not Found!') }

    //check password
    if (!(await userLogin.dehashPassword(password))) { throw new BadrequestErrorHaddler('Password incorrect!') }

    //userlogin
    const token = await userLogin.createJWT(userLogin);
    res.status(statusCodes.OK).json({ success: true, data: userLogin, token: token });
});

module.exports = {
    userRegisterController,
    userLoginController
}