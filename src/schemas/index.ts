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

export {
  signUpSchema
};