
import { z } from "zod";

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/;

export const changePasswordSchema = z
  .object({
    password: z
      .string()
      .min(1, "Current password is required.")
      .regex(
        passwordRegex,
        "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character."
      ),
    newPassword: z
      .string()
      .min(1, "New password is required.")
      .min(6, "Password must be at least 6 characters long.")
      .max(100, "Password must not exceed 100 characters.")
      .regex(
        passwordRegex,
        "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character."
      ),
    confirmPassword: z.string().min(1, "Please confirm your password."),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });