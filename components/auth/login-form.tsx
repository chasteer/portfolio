"use client"

import { useFormStatus } from "react-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Loader2 } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
// switched to API route /api/auth/login

function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    <Button
      type="submit"
      disabled={pending}
      className="w-full bg-zinc-100 text-zinc-950 hover:bg-zinc-200 py-6 text-lg font-medium rounded-lg h-[60px]"
    >
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Вход...
        </>
      ) : (
        "Войти"
      )}
    </Button>
  )
}

export default function LoginForm() {
  return (
    <div className="w-full max-w-md space-y-8">
      <div className="space-y-2 text-center">
        <h1 className="text-4xl font-light tracking-tight text-zinc-100">С возвращением</h1>
        <p className="text-lg text-zinc-400">Войдите в панель администратора</p>
      </div>

      <form action="/api/auth/login" method="POST" className="space-y-6">

        <div className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-medium text-zinc-300">Email</label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              required
              className="bg-zinc-900 border-zinc-700 text-zinc-100 placeholder:text-zinc-500 focus:border-zinc-500"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="password" className="block text-sm font-medium text-zinc-300">Пароль</label>
            <Input
              id="password"
              name="password"
              type="password"
              required
              className="bg-zinc-900 border-zinc-700 text-zinc-100 focus:border-zinc-500"
            />
          </div>
        </div>

        <SubmitButton />

        {/* Sign-up link hidden since access is for admin only */}

        <div className="text-center">
          <Link href="/" className="text-sm text-zinc-500 hover:text-zinc-300">
            ← Назад к портфолио
          </Link>
        </div>
      </form>
    </div>
  )
}
