import express from "express";
import type { Request, Response, NextFunction } from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import helmet from "helmet";
import { ApiError } from "./helpers/apiError.ts";

const app = express();

app.use(cors({
  origin: process.env.CORS_ORIGIN,
  credentials: true
}));
app.use(express.json({
  limit: "10kb"
}));
app.use(express.urlencoded({
  extended: true,
  limit: "10kb"
}));
app.use(cookieParser());
app.use(helmet());

import { userRouter } from "./routes/user.routes.ts";
import { taskRouter } from "./routes/task.routes.ts";
app.use("/api/user", userRouter);
app.use("/api/task", taskRouter);

app.use(
  (
    err: any,
    _req: Request,
    res: Response,
    _next: NextFunction
  ) => {
    if (err instanceof ApiError) {
      return res
        .status(err.statusCode)
        .json({
          message: err.message,
          success: false
        });
    }

    if (err.status === 429) {
      return res
        .status(429)
        .json({
          message: "Too many requests, please try again latter",
          success: false
        });
    }

    console.log(err);
    return res
      .status(500)
      .json({
        message: err?.message || "Internal server error",
        success: false
      });
  });

export { app };