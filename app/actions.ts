"use server"

import { z } from "zod"
import { storeContactSubmission } from "@/lib/kv"

// Define validation schema
const ContactFormSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  message: z.string().optional(),
})

export async function submitContactForm(formData: FormData) {
  try {
    // Extract and validate form data
    const email = formData.get("email") as string
    const message = (formData.get("message") as string) || ""

    // Validate the data
    const result = ContactFormSchema.safeParse({ email, message })

    if (!result.success) {
      return {
        success: false,
        error: result.error.errors[0]?.message || "Invalid form data",
      }
    }

    // Store in Vercel KV
    const storeResult = await storeContactSubmission(email, message)

    if (!storeResult.success) {
      return {
        success: false,
        error: storeResult.error || "Failed to store contact information",
      }
    }

    return {
      success: true,
      message: "Thank you for your interest in EntangledX. We'll get back to you soon.",
    }
  } catch (error) {
    console.error("Error in submitContactForm:", error)
    return {
      success: false,
      error: "An unexpected error occurred. Please try again later.",
    }
  }
}

