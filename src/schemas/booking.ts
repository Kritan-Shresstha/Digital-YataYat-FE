import { z } from "zod";

export const bookingFormSchema = z.object({
  passengerName: z
    .string()
    .trim()
    .min(2, "Enter the passenger name")
    .max(100, "Name is too long"),
  phone: z
    .string()
    .trim()
    .regex(/^(\+977[- ]?)?9[78]\d{8}$/, "Enter a valid Nepali mobile number"),
});

export type BookingFormData = z.infer<typeof bookingFormSchema>
