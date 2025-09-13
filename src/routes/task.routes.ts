import { Router } from "express";
import {
  createTask,
  markAsComplete,
  deleteTask,
  getTasks,
  updateTask,
  updateDueDate
} from "../controllers/task.controller.ts";
import { authenticate } from "../middlewares/auth.middleware.ts";

const taskRouter = Router();

taskRouter.post("/create-task", authenticate, createTask);
taskRouter.patch("/mark-complete", authenticate, markAsComplete);
taskRouter.delete("/delete-task/:taskId", authenticate, deleteTask);
taskRouter.get("/get-tasks", authenticate, getTasks);
taskRouter.patch("/update-task/:taskId", authenticate, updateTask);
taskRouter.patch("/update-due-date", authenticate, updateDueDate);

export { taskRouter };