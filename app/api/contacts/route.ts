import { NextResponse } from "next/server"
import { getContactSubmissions } from "@/lib/kv"

// This is a protected API route to view all contacts
// In a real app, you would add authentication here
export async function GET(request: Request) {
  try {
    // Check for authorization (this is a simple example - use proper auth in production)
    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // In a real app, validate the token properly
    const token = authHeader.split(" ")[1]
    if (token !== process.env.ADMIN_API_KEY) {
      return NextResponse.json({ error: "Invalid token" }, { status: 403 })
    }

    const contacts = await getContactSubmissions()
    return NextResponse.json({ contacts })
  } catch (error) {
    console.error("Error in contacts API:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

