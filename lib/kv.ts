import { kv } from "@vercel/kv"

export async function storeContactSubmission(email: string, message: string) {
  try {
    const timestamp = new Date().toISOString()
    const id = `contact:${timestamp}:${Math.random().toString(36).substring(2, 15)}`

    await kv.set(id, {
      email,
      message,
      timestamp,
      status: "new",
    })

    // Also add to a list of all contacts for easier retrieval
    await kv.lpush("contacts", id)

    return { success: true }
  } catch (error) {
    console.error("Error storing contact submission:", error)
    return { success: false, error: "Failed to store contact information" }
  }
}

export async function getContactSubmissions(limit = 100) {
  try {
    // Get the most recent contact IDs
    const contactIds = await kv.lrange("contacts", 0, limit - 1)

    if (!contactIds.length) {
      return []
    }

    // Get all contact data in a batch
    const contacts = await Promise.all(contactIds.map((id) => kv.get(id)))

    return contacts
  } catch (error) {
    console.error("Error retrieving contact submissions:", error)
    return []
  }
}

