import type { AsyncMiddleware } from "../types/index.ts";
import type { Request, Response, NextFunction } from "express";

const asyncHandler = (asyncFunction: AsyncMiddleware) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    Promise.resolve(asyncFunction(req, res, next)).catch((err) => next(err));
  }
}

export { asyncHandler };