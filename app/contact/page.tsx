import { Mail, Phone, MapPin } from "lucide-react"
import ContactForm from "@/components/contact-form"

export default function ContactPage() {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-light text-zinc-100 mb-6">Get In Touch</h1>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            Ready to start your next project? I'd love to hear about your ideas and discuss how we can work together to
            bring them to life.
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
                <h2 className="text-3xl font-light text-zinc-100 mb-6">Let's Connect</h2>
                <p className="text-zinc-400 leading-relaxed mb-8">
                  Whether you have a specific project in mind or just want to explore possibilities, I'm here to help.
                  Feel free to reach out through any of the channels below.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-zinc-800 rounded-lg flex items-center justify-center">
                    <Mail className="h-5 w-5 text-zinc-300" />
                  </div>
                  <div>
                    <p className="text-zinc-300 font-medium">Email</p>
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
                    <p className="text-zinc-300 font-medium">Phone</p>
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
                    <p className="text-zinc-300 font-medium">Location</p>
                    <p className="text-zinc-400">San Francisco, CA</p>
                  </div>
                </div>
              </div>

              <div className="pt-8">
                <h3 className="text-xl font-semibold text-zinc-100 mb-4">Response Time</h3>
                <p className="text-zinc-400">
                  I typically respond to all inquiries within 24 hours. For urgent projects, please mention it in your
                  message and I'll prioritize your request.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-zinc-900 p-8 rounded-lg">
              <h2 className="text-2xl font-semibold text-zinc-100 mb-6">Send a Message</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
