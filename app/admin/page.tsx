"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

// This is a simple admin page to view contacts
// In a real app, you would add proper authentication
export default function AdminPage() {
  const [contacts, setContacts] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [apiKey, setApiKey] = useState("")

  const fetchContacts = async () => {
    if (!apiKey) {
      setError("API key is required")
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await fetch("/api/contacts", {
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to fetch contacts")
      }

      const data = await response.json()
      setContacts(data.contacts || [])
    } catch (err: any) {
      setError(err.message || "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Authentication</CardTitle>
          <CardDescription>Enter your API key to view contact submissions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Input
              type="password"
              placeholder="Enter API key"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="flex-1"
            />
            <Button onClick={fetchContacts} disabled={loading}>
              {loading ? "Loading..." : "Fetch Contacts"}
            </Button>
          </div>
          {error && <p className="text-red-500 mt-2">{error}</p>}
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Contact Submissions</h2>

        {contacts.length === 0 ? (
          <p className="text-gray-500">No contacts found</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {contacts.map((contact, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{contact.email}</CardTitle>
                  <CardDescription>{new Date(contact.timestamp).toLocaleString()}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{contact.message || "No message provided"}</p>
                </CardContent>
                <CardFooter>
                  <p className="text-xs text-gray-500">Status: {contact.status}</p>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

