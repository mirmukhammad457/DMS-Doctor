import { z } from "zod";

export const loginSchema = z.object({
    email: z
        .string()
        .min(5, "Your email is too short")
        .max(50, "Your email is too long")
        .email("Email must be an email"),
    password: z.string().min(1, "Your password is too short").max(128, "Your password is too long"),
});

export type LoginType = z.infer<typeof loginSchema>;
