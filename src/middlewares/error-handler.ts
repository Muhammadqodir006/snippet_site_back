import {ErrorRequestHandler} from "express";
import { ZodError } from "zod";

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
    if (err instanceof ZodError) {
        res.status(400).json({message: "Noto'g'ri so'rov", issues: err.issues});
        return;
    }
    console.error(err);
    res.status(500).json({message: "Server Xatosi"});
}