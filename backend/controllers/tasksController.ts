const BadrequestErrorHaddler = require("../errors/index.ts");
const NotfoundErrorHaddler = require('../errors/NotfoundErrorHaddler.ts');
const AuthenticationErrorHaddler = require('../errors/AuthenticationErrorHaddler.ts');
const Tasks = require('../models/taskModels.ts');
const asyncErrorHaddler = require('../utils/asyncHaddler.ts');
const statusCodes = require('http-status-codes');
import type { Request, Response } from "express";

type TaskBody = { title?: String; description?: String; }
type ParamsType = { id: String; }

//get all tasks
export const getAllTasks = asyncErrorHaddler(async (req: Request, res: Response) => {

    const user = req.user
    if (!user) {
        throw new AuthenticationErrorHaddler('User Authentication Error!')
    }

    //select user
    const allTasks = await Tasks.find({ createdBy: user.id }).sort({ createdAt: -1 })
    res.status(statusCodes.OK).send(
        {
            success: true,
            user: { name: user.name, email: user.email },
            data: allTasks, length: allTasks.length
        })
})

//create tasks
export const createTasks = asyncErrorHaddler(async (req: Request<{}, TaskBody>, res: Response) => {

    const { title, description } = req.body;

    if (!req.user) {
        return res.status(statusCodes.NOT_FOUND).send({ success: false, message: "Unauthorized user!" })
    }

    req.body.createdBy = req.user.id;
    if (!title) { throw new BadrequestErrorHaddler('Please Provide a Title for task') }
    if (!description) { throw new BadrequestErrorHaddler('Please Provide a description for task') }

    const createJob = await Tasks.create(req.body);

    res.status(statusCodes.CREATED).json({ success: true, data: createJob })
})

//get single tasks
export const getSingleTasks = asyncErrorHaddler(async (req: Request<ParamsType>, res: Response) => {
    const { id } = req.params

    // find task
    const singleTask = await Tasks.findOne({ _id: id });

    if (!singleTask) { throw new NotfoundErrorHaddler('Task is not found') }

    res.status(statusCodes.OK).json({ success: true, data: singleTask })
})

//update tasks
export const updateTasks = asyncErrorHaddler(async (req: Request<ParamsType>, res: Response) => {
    const { id } = req.params
    const { title, description } = req.body;

    if (!title || !description) {
        throw new BadrequestErrorHaddler('Please Provide values!')
    }
    const update = await Tasks.findOneAndUpdate({ _id: id }, req.body, { new: true, })
    if (!update) {
        throw new BadrequestErrorHaddler('Update Error!')
    }
    res.status(statusCodes.OK).send({ success: true, data: update })
})

//delete tasks
export const deleteTasks = asyncErrorHaddler(async (req: Request<ParamsType>, res: Response) => {
    const { id } = req.params

    // find task
    const deleteTask = await Tasks.findOneAndDelete({ _id: id })
    if (!deleteTask) {
        throw new NotfoundErrorHaddler('Task is not found')
    }
    res.status(statusCodes.OK).json({ success: true, message: `${deleteTask.title} Task is Deleted` })
})


