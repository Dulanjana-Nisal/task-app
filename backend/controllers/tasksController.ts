const { BadrequestErrorHaddler, NotfoundErrorHaddler, AuthenticationErrorHaddler } = require("../errors/index.ts");
const asyncErrorHaddler = require('../utils/asyncHaddler.ts');
const statusCodes = require('http-status-codes');
import type { Request, Response } from "express";
const pool = require('../db/index.ts');

type NoParams = Record<string, never>
type ParamsType = { id: String; }
type TaskBody = { title: String; description: String; createdBy: number | string }

// get all tasks
export const getAllTasks = asyncErrorHaddler(async (req: Request<NoParams, unknown, unknown, unknown>, res: Response) => {

    const user = req.user
    if (!user) {
        throw new AuthenticationErrorHaddler('User Authentication Error!')
    }

    //select user
    const { rows } = await pool.query("SELECT * FROM tasks WHERE create_by=$1 ORDER BY created_at", [user.id])

    return res.status(statusCodes.OK).send(
        {
            success: true,
            user: { name: user.name, email: user.email },
            data: rows, length: rows.length
        }
    )
})

//create tasks
export const createTasks = asyncErrorHaddler(async (req: Request<NoParams, unknown, TaskBody>, res: Response) => {

    const { title, description } = req.body;

    if (!req.user) {
        return res.status(statusCodes.NOT_FOUND).send({ success: false, message: "Unauthorized user!" })
    }

    const createdBy = req.user.id;

    if (!createdBy) {
        throw NotfoundErrorHaddler("Please login or register!")
    }

    if (!title) { throw new BadrequestErrorHaddler('Please Provide a Title for task') }
    if (!description) { throw new BadrequestErrorHaddler('Please Provide a description for task') }

    const { rows } = await pool.query("INSERT INTO tasks(title,description,create_by) VALUES($1,$2,$3) RETURNING *;", [title, description, createdBy]);

    return res.status(statusCodes.CREATED).json({ success: true, data: rows });
})

//get single tasks
export const getSingleTasks = asyncErrorHaddler(async (req: Request<ParamsType, unknown, unknown, unknown>, res: Response) => {
    const { id } = req.params;

    const createdBy = req.user?.id;

    if (!createdBy) {
        throw NotfoundErrorHaddler("Please login or register!")
    }

    // find task
    const { rows } = await pool.query("SELECT * FROM tasks WHERE _id=$1 AND create_by=$2;", [id, createdBy]);

    if (!rows) { throw new NotfoundErrorHaddler('Task is not found') }

    return res.status(statusCodes.OK).json({ success: true, data: rows });
})

//update tasks
type UpdateTasksType = Omit<TaskBody, 'createdBy'> & { is_done: boolean | undefined }
export const updateTasks = asyncErrorHaddler(async (req: Request<ParamsType, unknown, UpdateTasksType>, res: Response) => {
    const { id } = req.params;
    const { title, description, is_done } = req.body;

    if (!title || !description) {
        throw new BadrequestErrorHaddler('Please Provide values!')
    }

    const createdBy: string | number | undefined = req.user?.id;

    if (!createdBy) {
        throw NotfoundErrorHaddler("Please login or register!")
    }

    const { rows } = await pool.query("UPDATE tasks SET title=$1, description=$2, is_done=$3 WHERE _id=$4 AND create_by=$5 RETURNING *;", [title, description, is_done, id, createdBy]);

    if (!rows) {
        throw new BadrequestErrorHaddler('Update Error!')
    }
    return res.status(statusCodes.OK).send({ success: true, data: rows[0] })
})

//delete tasks
export const deleteTasks = asyncErrorHaddler(async (req: Request<ParamsType, unknown, unknown, unknown>, res: Response) => {
    const { id } = req.params

    const createdBy = req.user?.id;

    if (!createdBy) {
        throw NotfoundErrorHaddler("Please login or register!")
    }

    // find task
    const { rows } = await pool.query("DELETE FROM tasks WHERE _id=$1 AND create_by=$2 RETURNING title;", [id, createdBy]);

    if (!rows) {
        throw new NotfoundErrorHaddler('Task is not found')
    }

    return res.status(statusCodes.OK).json({ success: true, message: `${rows[0].title} Task is Deleted` })
})


