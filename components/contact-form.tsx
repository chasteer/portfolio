"use client"
import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Loader2, Send, CheckCircle } from "lucide-react"
import { submitContactForm } from "@/app/lib/actions-server"

function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    <Button type="submit" disabled={pending} className="w-full bg-zinc-100 text-zinc-950 hover:bg-zinc-200">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Отправка...
        </>
      ) : (
        <>
          Отправить сообщение
          <Send className="ml-2 h-4 w-4" />
        </>
      )}
    </Button>
  )
}

export default function ContactForm() {
  const [state, formAction] = useActionState(submitContactForm, null)

  if (state?.success) {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="h-8 w-8 text-green-400" />
        </div>
        <h3 className="text-xl font-semibold text-zinc-100 mb-2">Сообщение отправлено!</h3>
        <p className="text-zinc-400">{state.success}</p>
      </div>
    )
  }

  return (
    <form action={formAction} className="space-y-6">
      {state?.error && (
        <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg">{state.error}</div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-zinc-300 mb-2">
            Имя *
          </label>
          <Input
            id="name"
            name="name"
            required
            className="bg-zinc-800 border-zinc-700 text-zinc-100 focus:border-zinc-500"
            placeholder="Ваше имя"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-zinc-300 mb-2">
            Email *
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            className="bg-zinc-800 border-zinc-700 text-zinc-100 focus:border-zinc-500"
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-zinc-300 mb-2">
          Тема
        </label>
        <Input
          id="subject"
          name="subject"
          className="bg-zinc-800 border-zinc-700 text-zinc-100 focus:border-zinc-500"
          placeholder="Запрос по проекту"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-zinc-300 mb-2">
          Сообщение *
        </label>
        <Textarea
          id="message"
          name="message"
          required
          rows={6}
          className="bg-zinc-800 border-zinc-700 text-zinc-100 focus:border-zinc-500 resize-none"
          placeholder="Расскажите о вашем проекте..."
        />
      </div>

      <SubmitButton />
    </form>
  )
}
