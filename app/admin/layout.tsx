import type React from "react"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import jwt from "jsonwebtoken"
import AdminSidebar from "@/components/admin/admin-sidebar"

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const token = cookies().get("auth_token")?.value
  if (!token) redirect("/auth/login")
  try {
    jwt.verify(token, process.env.JWT_SECRET!)
  } catch {
    redirect("/auth/login")
  }
  return (
    <div className="min-h-screen bg-zinc-950 flex">
      <AdminSidebar />
      <main className="flex-1 ml-64">
        <div className="p-8">{children}</div>
      </main>
    </div>
  )
}
