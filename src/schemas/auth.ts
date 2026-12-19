import { z }from "zod";
 
export const loginFormSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .min(1, "Email is required")
    .max(254, "Email is too long")
    .email("Please enter a valid email"),
 
  password: z
    .string()
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters")
    .max(64, "Password must be at most 64 characters")
    .regex(/[a-z]/, "Password must include a lowercase letter")
    .regex(/[A-Z]/, "Password must include an uppercase letter")
    .regex(/[0-9]/, "Password must include a number")
    .regex(/[^A-Za-z0-9]/, "Password must include a special character")
    .refine((v) => !/\s/.test(v), "Password must not contain spaces"),
});

export type LoginFormData = z.infer<typeof loginFormSchema>

const passwordSchema = z
    .string()
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters")
    .max(64, "Password must be at most 64 characters")
    .regex(/[a-z]/, "Password must include a lowercase letter")
    .regex(/[A-Z]/, "Password must include an uppercase letter")
    .regex(/[0-9]/, "Password must include a number")
    .regex(/[^A-Za-z0-9]/, "Password must include a special character")
    .refine((v) => !/\s/.test(v), "Password must not contain spaces")

export const registerFormSchema = z.object({
    name: z.string().trim().min(1, "Name is required").max(100, "Name is too long"),
    email: z
        .string()
        .trim()
        .toLowerCase()
        .min(1, "Email is required")
        .max(254, "Email is too long")
        .email("Please enter a valid email"),
    password: passwordSchema,
    confirmPassword: z.string().min(1, "Please confirm your password"),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
})

export type RegisterFormData = z.infer<typeof registerFormSchema>








export const forgotPasswordFormSchema = z.object({
    email: z
        .string()
        .trim()
        .toLowerCase()
        .min(1, "Email is required")
        .max(254, "Email is too long")
        .email("Please enter a valid email"),
})

export type ForgotPasswordFormData = z.infer<typeof forgotPasswordFormSchema>

export const resetPasswordFormSchema = z.object({
    password: passwordSchema,
    confirmPassword: z.string().min(1, "Please confirm your password"),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
})

export type ResetPasswordFormData = z.infer<typeof resetPasswordFormSchema>
