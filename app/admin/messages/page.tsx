import { createClient } from "@/lib/supabase/server"
import type { ContactMessage } from "@/lib/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Mail, MailOpen, Trash2, Reply } from "lucide-react"

async function getMessages(): Promise<ContactMessage[]> {
  const supabase = createClient()

  const { data: messages, error } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching messages:", error)
    return []
  }

  return messages || []
}

export default async function AdminMessagesPage() {
  const messages = await getMessages()
  const unreadCount = messages.filter((msg) => !msg.is_read).length

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-zinc-100">Messages</h1>
          <p className="text-zinc-400 mt-2">Contact form submissions {unreadCount > 0 && `(${unreadCount} unread)`}</p>
        </div>
      </div>

      {/* Messages List */}
      <div className="space-y-4">
        {messages.map((message) => (
          <Card
            key={message.id}
            className={`bg-zinc-900 border-zinc-800 ${!message.is_read ? "border-l-4 border-l-blue-500" : ""}`}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  {message.is_read ? (
                    <MailOpen className="h-5 w-5 text-zinc-400" />
                  ) : (
                    <Mail className="h-5 w-5 text-blue-400" />
                  )}
                  <div>
                    <CardTitle className="text-zinc-100 text-lg">{message.name}</CardTitle>
                    <p className="text-sm text-zinc-400">{message.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {!message.is_read && <Badge className="bg-blue-500">New</Badge>}
                  <span className="text-xs text-zinc-500">
                    {new Date(message.created_at).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {message.subject && (
                  <div>
                    <h4 className="font-medium text-zinc-200 mb-1">Subject:</h4>
                    <p className="text-zinc-300">{message.subject}</p>
                  </div>
                )}
                <div>
                  <h4 className="font-medium text-zinc-200 mb-2">Message:</h4>
                  <p className="text-zinc-300 leading-relaxed whitespace-pre-wrap">{message.message}</p>
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <Button size="sm" className="bg-zinc-100 text-zinc-950 hover:bg-zinc-200">
                    <Reply className="h-3 w-3 mr-1" />
                    Reply
                  </Button>
                  {!message.is_read && (
                    <Button size="sm" variant="outline">
                      Mark as Read
                    </Button>
                  )}
                  <Button size="sm" variant="outline" className="text-red-400 hover:text-red-300 bg-transparent">
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {messages.length === 0 && (
        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="text-center py-12">
            <Mail className="h-12 w-12 text-zinc-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-zinc-100 mb-2">No messages yet</h3>
            <p className="text-zinc-400">Contact form submissions will appear here</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
