import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FolderOpen, MessageSquare, Tag, TrendingUp } from "lucide-react"

async function getDashboardStats() {
  const supabase = createClient()

  const [projectsResult, categoriesResult, messagesResult, featuredResult] = await Promise.all([
    supabase.from("projects").select("id", { count: "exact" }),
    supabase.from("categories").select("id", { count: "exact" }),
    supabase.from("contact_messages").select("id", { count: "exact" }),
    supabase.from("projects").select("id", { count: "exact" }).eq("is_featured", true),
  ])

  return {
    totalProjects: projectsResult.count || 0,
    totalCategories: categoriesResult.count || 0,
    totalMessages: messagesResult.count || 0,
    featuredProjects: featuredResult.count || 0,
  }
}

async function getRecentMessages() {
  const supabase = createClient()

  const { data: messages } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(5)

  return messages || []
}

export default async function AdminDashboard() {
  const [stats, recentMessages] = await Promise.all([getDashboardStats(), getRecentMessages()])

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-zinc-100">Dashboard</h1>
        <p className="text-zinc-400 mt-2">Welcome back! Here's an overview of your portfolio.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">Total Projects</CardTitle>
            <FolderOpen className="h-4 w-4 text-zinc-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-zinc-100">{stats.totalProjects}</div>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">Categories</CardTitle>
            <Tag className="h-4 w-4 text-zinc-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-zinc-100">{stats.totalCategories}</div>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">Messages</CardTitle>
            <MessageSquare className="h-4 w-4 text-zinc-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-zinc-100">{stats.totalMessages}</div>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">Featured</CardTitle>
            <TrendingUp className="h-4 w-4 text-zinc-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-zinc-100">{stats.featuredProjects}</div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Messages */}
      <Card className="bg-zinc-900 border-zinc-800">
        <CardHeader>
          <CardTitle className="text-zinc-100">Recent Messages</CardTitle>
        </CardHeader>
        <CardContent>
          {recentMessages.length > 0 ? (
            <div className="space-y-4">
              {recentMessages.map((message) => (
                <div key={message.id} className="flex items-start justify-between p-4 bg-zinc-800 rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium text-zinc-100">{message.name}</h4>
                      <span className="text-xs text-zinc-500">{message.email}</span>
                    </div>
                    <p className="text-sm text-zinc-400 mb-2">{message.subject || "No subject"}</p>
                    <p className="text-sm text-zinc-300 line-clamp-2">{message.message}</p>
                  </div>
                  <div className="text-xs text-zinc-500 ml-4">{new Date(message.created_at).toLocaleDateString()}</div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-zinc-400 text-center py-8">No messages yet</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
