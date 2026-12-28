const { BadrequestErrorHaddler, NotfoundErrorHaddler } = require('../errors/index.ts');
const asyncErrorHaddler = require('../utils/asyncHaddler.ts');
const statusCodes = require('http-status-codes');
import { Request, Response } from "express";
const pool = require("../db/index.ts");
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

type NoParams = Record<string, never>
type BodyTypes = {
    email: String;
    name: String;
    password: String;
}

//user register
const userRegisterController = asyncErrorHaddler(async (req: Request<NoParams, unknown, BodyTypes>, res: Response) => {
    const { email, name, password } = req.body;

    if (!name || !email || !password) { throw new BadrequestErrorHaddler('Please provide name, email and password!') }

    const hashPass: string = await bcrypt.hash(password, 10);

    const { rows } = await pool.query("INSERT INTO users(name, email, password) VALUES($1, $2, $3) RETURNING *;", [name, email, hashPass]);

    return res.status(200).send({ success: true, name: rows[0].name, email: rows[0].email });
});

//login users
type LoginBody = Omit<BodyTypes, 'name'>
const userLoginController = asyncErrorHaddler(async (req: Request<NoParams, unknown, LoginBody>, res: Response) => {
    const { email, password } = req.body;

    //check email and password
    if (!email || !password) { throw new BadrequestErrorHaddler('Please provide email and password!') }

    // const userLogin = await Users.findOne({ email: email });

    const { rows } = await pool.query("SELECT * FROM users WHERE email=$1;", [email]);
    console.log(rows)

    // check email is in db
    if (!rows || rows[0].length == 0) { throw new NotfoundErrorHaddler('Email not Found!') }

    //check password
    const checkPass: boolean = await bcrypt.compare(password, rows[0].password)
    if (!checkPass) { throw new BadrequestErrorHaddler('Password incorrect!') }

    // User Login
    const token = jwt.sign({ id: rows[0]._id, name: rows[0].name, email: rows[0].email }, process.env.JWT_SECRET, { expiresIn: '10h' })

    return res.status(statusCodes.OK).json({
        success: true,
        data: {
            _id: rows[0]._id,
            name: rows[0].name,
            email: rows[0].email,
            created_at: rows[0].created_at
        },
        token: token
    });
});

module.exports = {
    userRegisterController,
    userLoginController
}