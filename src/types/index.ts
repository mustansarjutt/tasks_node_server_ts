import { Document } from "mongoose";
import type { Request, Response, NextFunction } from "express";
import type { JwtPayload } from "jsonwebtoken";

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

type AsyncMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => Promise<any>;

interface MailOptions {
  to: string;
  subject: string;
  html: string;
}

interface otpHtmlOptions {
  username: string;
  otp: string;
}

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
  otpHtmlOptions,
  AuthPayload
}