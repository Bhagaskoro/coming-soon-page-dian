// lib/validations.ts
import { z } from "zod";
 
// Kita membuat sebuah 'skema' atau cetakan aturan untuk form kita.
export const waitlistSchema = z.object({
  // Untuk field 'email':
  email: z
    .string() // Harus berupa string
    .min(1, { message: "Email is required." }) // Aturan 1: Tidak boleh kosong
    .email({ message: "Invalid email address." }), // Aturan 2: Harus format email

  // Untuk field 'name':
  name: z
    .string() // Harus berupa string
    .min(1, { message: "Name is required." }), // Aturan 1: Tidak boleh kosong

  // For checkbox
  terms: z.literal(true).refine((val) => val === true, {
    message: "You must agree to the Terms & Conditions",
  }),
});
 
// Ini akan menghasilkan tipe TypeScript secara otomatis dari skema kita.
// Sangat berguna untuk type-safety!
export type WaitlistFormValues = z.infer<typeof waitlistSchema>;