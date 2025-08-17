import { Mail, Phone, MapPin } from "lucide-react"
import ContactForm from "@/components/contact-form"

export default function ContactPage() {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-light text-zinc-100 mb-6">Связаться</h1>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            Готовы начать новый проект? С удовольствием обсудим ваши идеи и то, как мы можем воплотить их в жизнь.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-light text-zinc-100 mb-6">Давайте обсудим</h2>
                <p className="text-zinc-400 leading-relaxed mb-8">
                  Если у вас есть конкретная задача или вы хотите обсудить возможности сотрудничества — напишите мне
                  удобным способом ниже.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-zinc-800 rounded-lg flex items-center justify-center">
                    <Mail className="h-5 w-5 text-zinc-300" />
                  </div>
                  <div>
                    <p className="text-zinc-300 font-medium">Почта</p>
                    <a
                      href="mailto:hello@alexandrachen.design"
                      className="text-zinc-400 hover:text-zinc-100 transition-colors"
                    >
                      hello@alexandrachen.design
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-zinc-800 rounded-lg flex items-center justify-center">
                    <Phone className="h-5 w-5 text-zinc-300" />
                  </div>
                  <div>
                    <p className="text-zinc-300 font-medium">Телефон</p>
                    <a href="tel:+1234567890" className="text-zinc-400 hover:text-zinc-100 transition-colors">
                      +1 (234) 567-8900
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-zinc-800 rounded-lg flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-zinc-300" />
                  </div>
                  <div>
                    <p className="text-zinc-300 font-medium">Город</p>
                    <p className="text-zinc-400">Сан‑Франциско, Калифорния</p>
                  </div>
                </div>
              </div>

              <div className="pt-8">
                <h3 className="text-xl font-semibold text-zinc-100 mb-4">Срок ответа</h3>
                <p className="text-zinc-400">
                  Обычно отвечаю в течение 24 часов. Если проект срочный — укажите это в сообщении, и я приоритезирую
                  ваш запрос.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-zinc-900 p-8 rounded-lg">
              <h2 className="text-2xl font-semibold text-zinc-100 mb-6">Отправить сообщение</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
