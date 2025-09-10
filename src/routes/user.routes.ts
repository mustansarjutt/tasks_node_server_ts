import { Router } from "express";
import { signUp, verifyEmail } from "../controllers/user.controller.ts";

const userRouter = Router();

userRouter.post("/sign-up", signUp);
userRouter.post("/verify-email", verifyEmail);

export {
  userRouter
};