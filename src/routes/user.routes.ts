import { Router } from "express";
import {
  signUp,
  verifyEmail,
  signIn,
  signOut,
  validateSession
} from "../controllers/user.controller.ts";
import { authenticate } from "../middlewares/auth.middleware.ts";

const userRouter = Router();

userRouter.post("/sign-up", signUp);
userRouter.post("/verify-email", verifyEmail);
userRouter.post("/sign-in", signIn);
userRouter.get("/validate-session", validateSession);

userRouter.post("/sign-out", authenticate, signOut);

export {
  userRouter
};