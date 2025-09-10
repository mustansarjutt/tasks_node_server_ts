import { Router } from "express";
import {
  signUp,
  verifyEmail,
  signIn,
  signOut
} from "../controllers/user.controller.ts";
import { authenticate } from "../middlewares/auth.middleware.ts";

const userRouter = Router();

userRouter.post("/sign-up", signUp);
userRouter.post("/verify-email", verifyEmail);
userRouter.post("/sign-in", signIn);

userRouter.post("/sign-out", authenticate, signOut);

export {
  userRouter
};