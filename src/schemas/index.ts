import { z } from "zod";

const signUpSchema = z.object({
  username: z
    .string()
    .min(3, "Username must be at least 3 characters")
    .max(15, "Username can't exceed 15 characters")
    .regex(/^[a-z][a-z0-9_]*$/, "Username must start with lowercase letter. Only letters, numbers, and underscore allowed."),
  email: z.email({ message: "Invalid email format" }),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .regex(
      /^(?=.*[A-Z])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{6,}$/,
      "Password must include one uppercase letter and one special character"
    )
});

const titleSchema = z.string().min(5, "Title must be at least 5 characters");
const descriptionSchema = z
  .string()
  .min(10, "Description must be at least 10 characters")
  .max(100, "Description can't exceed 100 characters");

const dueDateSchema = z
  .coerce
  .date()
  .refine(
    d => d > new Date(),
    { message: "Due date must be in a future" }
  );

const createTaskSchema = z.object({
  title: titleSchema,
  description: descriptionSchema,
  dueDate: dueDateSchema
});

const updateTaskSchema = z.object({
  title: titleSchema,
  description: descriptionSchema
});

export {
  signUpSchema,
  createTaskSchema,
  updateTaskSchema,
  dueDateSchema
};