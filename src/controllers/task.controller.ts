import { TaskModel } from "../models/task.model.ts";
import { ApiError } from "../helpers/apiError.ts";
import { ApiResponse } from "../helpers/apiResponse.ts";
import { asyncHandler } from "../helpers/asyncHandler.ts";
import { z } from "zod";
import type {
  CreateTaskRequest,
  MarkAsCompleteRequest,
  DeleteTaskRequest,
  GetTaskRequest,
  UpdateTaskRequest,
  ChangeDueDateRequest
} from "../types/index.ts";
import {
  createTaskSchema,
  updateTaskSchema,
  dueDateSchema
} from "../schemas/index.ts";

const createTask = asyncHandler<CreateTaskRequest>(async (req, res) => {
  const data = req.body;

  const result = createTaskSchema.safeParse(data);
  if (!result.success) {
    const errorMessage = JSON.parse(result.error?.message as string)
      .map((item: any) => item.message)
      .join(", ");
    throw new ApiError(400, errorMessage);
  }

  const { title, description, dueDate } = result.data;
  const task = new TaskModel({
    title,
    description,
    dueDate,
    createdAt: new Date(),
    createdBy: req.user?._id
  });
  await task.save();

  return res
    .status(201)
    .json(
      new ApiResponse(201, task, "Task is created successfully")
    );
});

const markAsComplete = asyncHandler<MarkAsCompleteRequest>(async (req, res) => {
  const { taskId } = req.body;

  const task = await TaskModel.findOne({
    _id: taskId,
    createdBy: req.user?._id
  });
  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  if (task.isCompleted) {
    throw new ApiError(400, "Task is already completed");
  }

  task.isCompleted = true;
  await task.save();

  return res
    .status(200)
    .json(
      new ApiResponse(200, task, "Task mark as completed successfully")
    );
});

const deleteTask = asyncHandler<DeleteTaskRequest>(async (req, res) => {
  const { taskId } = req.params;
  const task = await TaskModel.findOneAndDelete(
    {
      _id: taskId,
      createdBy: req.user?._id
    }
  );

  if (!task) {
    throw new ApiError(404, "Task is not found");
  }

  return res
    .status(200)
    .json(
      new ApiResponse(200, task, "Task deleted successfully")
    );
});

const getTasks = asyncHandler<GetTaskRequest>(async (req, res) => {
  const page = parseInt(req.query.page || "1");
  const limit = parseInt(req.query.limit || "10");
  const q = req.query.q || "";
  const completed = req.query.completed;

  const filter: any = { createdBy: req.user?._id }

  if (q || q.length > 0) {
    filter.$or = [
      { title: { $regex: q, $options: "i" } },
      { description: { $regex: q, $options: "i" } }
    ];
  }
  
  if (completed) {
    if (completed === "true") {
      filter.isCompleted = true;
    } else if (completed === "false") {
      filter.isCompleted = false;
    }
  }
  const tasks = await TaskModel.find(filter)
    .skip((page - 1) * limit)
    .limit(limit)
    .sort({ createdAt: -1 });

  return res
    .status(200)
    .json(
      new ApiResponse(200, { tasks, total: tasks.length }, "Tasks fetch successfully")
    );
});

const updateTask = asyncHandler<UpdateTaskRequest>(async (req, res) => {
  const data = req.body;
  const { taskId } = req.params;
  
  const result = updateTaskSchema.safeParse(data);
  if (!result.success) {
    // const errorMessage = JSON.parse(result.error.message as string)
    //   .map((item: any) => item.message)
    //   .join(", ");
    const errorObject = z.treeifyError(result.error).properties;
    const errorMessage = Object.values(errorObject!).flatMap(e => e.errors).join(", ");
    throw new ApiError(400, errorMessage);
  }

  const { title, description } = result.data;
  const updatedTask = await TaskModel.findByIdAndUpdate(
    {
      _id: taskId,
      createdBy: req.user?._id
    },
    {
      title,
      description
    },
    {
      new: true
    }
  );

  if (!updatedTask) {
    throw new ApiError(404, "Task not found");
  }

  return res
    .status(200)
    .json(
      new ApiResponse(200, updatedTask, "Task updated successfully")
    );
});

const updateDueDate = asyncHandler<ChangeDueDateRequest>(async (req, res) => {
  const { newDueDate } = req.body;

  const result = dueDateSchema.safeParse(newDueDate);
  if (!result.success) {
    const errorMessage = z.treeifyError(result.error).errors[0];
    throw new ApiError(400, errorMessage!);
  }
  
  console.log(result.data);

  return res
    .status(200)
    .json(
      new ApiResponse(200, {}, "Due updated successfully")
    );
});

export {
  createTask,
  markAsComplete,
  deleteTask,
  getTasks,
  updateTask,
  updateDueDate
};