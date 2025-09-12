import { Router } from "express";
import {
  createTask,
  markAsComplete,
  deleteTask,
  getTasks
} from "../controllers/task.controller.ts";
import { authenticate } from "../middlewares/auth.middleware.ts";

const taskRouter = Router();

taskRouter.post("/create-task", authenticate, createTask);
taskRouter.patch("/mark-complete", authenticate, markAsComplete);
taskRouter.delete("/delete-task/:taskId", authenticate, deleteTask);
taskRouter.get("/get-tasks", authenticate, getTasks);

export { taskRouter };