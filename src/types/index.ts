import { Document, Schema } from "mongoose";
import type { Request, Response, NextFunction } from "express";
import type { ParamsDictionary } from "express-serve-static-core";
import type { JwtPayload } from "jsonwebtoken";
import type { ParsedQs } from "qs";

interface AuthPayload extends JwtPayload {
  _id: string;
  username: string;
  email: string;
}

interface User extends Document  {
  username: string;
  email: string;
  password: string;
  otp: string | null;
  otpExpiry: Date | null;
  isVerified: boolean;
  isPasswordCorrect(password: string): Promise<boolean>;
  isOtpCorrect(otp: string): Promise<boolean>;
  generateAccessToken(): string;
}

interface Task extends Document {
  title: string;
  description: string;
  dueDate: Date;
  createdAt: Date;
  createdBy: Schema.Types.ObjectId;
  isCompleted: boolean;
}

interface ApiErrorOptions {
  statusCode: number;
  message?: string;
  errors?: unknown[];
  stack?: string;
}

interface ApiResponseOptions {
  statusCode: number;
  message: string;
  data: unknown;
}

type AsyncMiddleware<TReq extends Request = Request> = (
  req: TReq,
  res: Response,
  next: NextFunction
) => Promise<any>;

interface MailOptions {
  to: string;
  subject: string;
  html: string;
}

interface OtpHtmlOptions {
  username: string;
  otp: string;
}

interface SignInRequestBody {
  emailOrUsername: string;
  password: string;
}
type SignInRequest = Request<{}, {}, SignInRequestBody>;

interface CreateTaskRequestBody {
  title: string;
  description: string;
  dueDate: string;
}
type CreateTaskRequest = Request<{}, {}, CreateTaskRequestBody>;

interface MarkAsCompleteTask {
  taskId: string;
}
type MarkAsCompleteRequest = Request<{}, {}, MarkAsCompleteTask>;

interface DeleteTaskParam extends ParamsDictionary {
  taskId: string 
}
type DeleteTaskRequest = Request<DeleteTaskParam>;

interface GetTaskQuery extends ParsedQs {
  page?: string;
  limit?: string;
  q?: string;
  completed?: "true" | "false";
}
type GetTaskRequest = Request<{}, {}, {}, GetTaskQuery>;

interface UpdateTaskBody {
  title?: string;
  description?: string;
}
interface UpdateTaskParams extends ParamsDictionary {
  taskId: string;
}
type UpdateTaskRequest = Request<UpdateTaskParams, {}, UpdateTaskBody>;

interface ChangeDueDateBody {
  newDueDate: string;
}
type ChangeDueDateRequest = Request<{}, {}, ChangeDueDateBody>;

declare module "express-serve-static-core" {
  interface Request {
    user?: User;
  }
}

export type {
  User,
  Task,
  ApiErrorOptions,
  ApiResponseOptions,
  AsyncMiddleware,
  MailOptions,
  OtpHtmlOptions,
  AuthPayload,
  SignInRequest,
  CreateTaskRequest,
  MarkAsCompleteRequest,
  DeleteTaskRequest,
  GetTaskRequest,
  UpdateTaskRequest,
  ChangeDueDateRequest
}