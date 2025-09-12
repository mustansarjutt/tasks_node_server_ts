import mongoose, { Schema } from "mongoose";
import type { Task } from "../types/index.ts";

const taskSchema: Schema<Task> = new Schema({
  title: {
    type: String,
    required: [true, "Task title is required"]
  },
  description: {
    type: String,
    required: [true, "Task description is required"],
    minLength: [10, "Description must be at least 20 characters long"],
    maxLength: [100, "Description cannot exceed 100 characters"]
  },
  dueDate: {
    type: Date,
    required: [true, "Due date is required"]
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  createdBy: {
    type: mongoose.Schema.ObjectId,
    ref: "User",
    required: [true, "Creator of task is required"]
  },
  isCompleted: {
    type: Boolean,
    default: false
  }
});

const TaskModel = mongoose.model<Task>("Task", taskSchema);

export { TaskModel };