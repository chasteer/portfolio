import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Download } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-light text-zinc-100 mb-6">About Me</h1>
              <p className="text-xl text-zinc-400 leading-relaxed mb-8">
                I'm Alexandra Chen, a passionate designer with over 5 years of experience creating digital experiences
                that blend aesthetic beauty with functional excellence.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild className="bg-zinc-100 text-zinc-950 hover:bg-zinc-200">
                  <Link href="/contact">
                    Get In Touch
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" className="border-zinc-700 text-zinc-100 hover:bg-zinc-800 bg-transparent">
                  <Download className="mr-2 h-4 w-4" />
                  Download Resume
                </Button>
              </div>
            </div>
            <div className="aspect-[3/4] relative overflow-hidden rounded-lg">
              <Image src="/professional-designer-portrait.png" alt="Alexandra Chen" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 px-6 bg-zinc-900">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-light text-zinc-100 mb-8 text-center">My Story</h2>
          <div className="prose prose-invert prose-lg max-w-none">
            <p className="text-zinc-300 leading-relaxed mb-6">
              My journey into design began during my studies in Visual Communication Design, where I discovered my
              passion for creating meaningful digital experiences. What started as curiosity about how design affects
              user behavior has evolved into a career dedicated to crafting solutions that are both beautiful and
              functional.
            </p>
            <p className="text-zinc-300 leading-relaxed mb-6">
              Over the years, I've had the privilege of working with startups, established companies, and individual
              entrepreneurs, helping them bring their visions to life through thoughtful design. My approach combines
              strategic thinking with creative execution, always keeping the end user at the center of every decision.
            </p>
            <p className="text-zinc-300 leading-relaxed">
              When I'm not designing, you can find me exploring new design trends, experimenting with photography, or
              enjoying a good cup of coffee while sketching ideas for my next project.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-light text-zinc-100 mb-12 text-center">Skills & Expertise</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-zinc-900 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-zinc-100 mb-4">Web Design</h3>
              <p className="text-zinc-400 mb-4">
                Creating responsive, user-friendly websites that deliver exceptional experiences across all devices and
                platforms.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs px-2 py-1 bg-zinc-800 text-zinc-300 rounded">HTML/CSS</span>
                <span className="text-xs px-2 py-1 bg-zinc-800 text-zinc-300 rounded">JavaScript</span>
                <span className="text-xs px-2 py-1 bg-zinc-800 text-zinc-300 rounded">React</span>
                <span className="text-xs px-2 py-1 bg-zinc-800 text-zinc-300 rounded">Next.js</span>
              </div>
            </div>

            <div className="bg-zinc-900 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-zinc-100 mb-4">Brand Identity</h3>
              <p className="text-zinc-400 mb-4">
                Developing comprehensive brand identities that communicate values and create lasting connections with
                audiences.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs px-2 py-1 bg-zinc-800 text-zinc-300 rounded">Logo Design</span>
                <span className="text-xs px-2 py-1 bg-zinc-800 text-zinc-300 rounded">Brand Guidelines</span>
                <span className="text-xs px-2 py-1 bg-zinc-800 text-zinc-300 rounded">Typography</span>
              </div>
            </div>

            <div className="bg-zinc-900 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-zinc-100 mb-4">UI/UX Design</h3>
              <p className="text-zinc-400 mb-4">
                Designing intuitive interfaces and seamless user experiences that prioritize usability and
                accessibility.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs px-2 py-1 bg-zinc-800 text-zinc-300 rounded">Figma</span>
                <span className="text-xs px-2 py-1 bg-zinc-800 text-zinc-300 rounded">Sketch</span>
                <span className="text-xs px-2 py-1 bg-zinc-800 text-zinc-300 rounded">Prototyping</span>
                <span className="text-xs px-2 py-1 bg-zinc-800 text-zinc-300 rounded">User Research</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-zinc-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-light text-zinc-100 mb-6">Let's Work Together</h2>
          <p className="text-lg text-zinc-400 mb-8">
            I'm always excited to take on new challenges and collaborate on projects that make a difference. Let's
            discuss how we can bring your vision to life.
          </p>
          <Button asChild size="lg" className="bg-zinc-100 text-zinc-950 hover:bg-zinc-200">
            <Link href="/contact">
              Start a Project
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
