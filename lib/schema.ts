import { z } from "zod";

/**
 * Shared validation schema used by both the React Hook Form client
 * and the `/api/contact` Next.js Route Handler.
 */
export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(80, "Name must be 80 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(120, "Email must be 120 characters or fewer."),
  subject: z
    .string()
    .trim()
    .min(3, "Subject should be at least 3 characters.")
    .max(120, "Subject must be 120 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Tell me a bit more — at least 10 characters please.")
    .max(2000, "Message must be 2,000 characters or fewer."),
  // Honeypot anti-spam field; must remain empty for legitimate submissions
  website: z.string().max(0).optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
