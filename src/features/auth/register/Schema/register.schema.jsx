import * as z from "zod";

export const registerSchema = z
  .object({
    name: z
      .string()
      .min(5, "Name must be at least 5 characters long.")
      .max(50, "Name must not exceed 50 characters."),
    username: z
      .string()
      .min(5, "Username must be at least 5 characters long.")
      .max(30, "Username must not exceed 30 characters."),
    email: z
      .string()
      .nonempty("Email is required.")
      .email("Please enter a valid email address."),
    password: z
      .string()
      .min(6, "Password must be at least 6 characters long.")
      .max(100, "Password must not exceed 100 characters.")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/,
        "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character."
      ),
    rePassword: z.string().nonempty("Please confirm your password."),
    gender: z.enum(["male", "female"], {
      errorMap: () => ({ message: "Please select a valid gender." }),
    }),
    dateOfBirth: z
      .string()
      .nonempty("Date of birth is required.")
      .refine((value) => {
        const birthYear = new Date(value).getFullYear();
        const currentYear = new Date().getFullYear();
        return currentYear - birthYear >= 15;
      }, "You must be at least 15 years old."),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match.",
    path: ["rePassword"],
  });