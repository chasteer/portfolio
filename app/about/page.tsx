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
              <h1 className="text-5xl md:text-6xl font-light text-zinc-100 mb-6">Обо мне</h1>
              <p className="text-xl text-zinc-400 leading-relaxed mb-8">
                Я — Александра Чен, дизайнер с более чем 5‑летним опытом создания цифровых продуктов,
                объединяющих визуальную эстетику и функциональность.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild className="bg-zinc-100 text-zinc-950 hover:bg-zinc-200">
                  <Link href="/contact">
                    Связаться
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="border-zinc-700 text-zinc-100 hover:bg-zinc-800 bg-transparent">
                  <a href="/api/resume" target="_blank" rel="noopener">
                    <Download className="mr-2 h-4 w-4" />
                    Скачать резюме
                  </a>
                </Button>
              </div>
            </div>
            <div className="aspect-[3/4] relative overflow-hidden rounded-lg">
              <Image src="/professional-designer-portrait.png" alt="Бабешин Константин" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 px-6 bg-zinc-900">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-light text-zinc-100 mb-8 text-center">Моя история</h2>
          <div className="prose prose-invert prose-lg max-w-none">
            <p className="text-zinc-300 leading-relaxed mb-6">
              Мой путь в дизайне начался во время обучения визуальной коммуникации, где я открыла для себя
              увлечение созданием осмысленных цифровых продуктов. То, что начиналось как интерес к влиянию дизайна
              на поведение пользователей, переросло в профессию, посвящённую созданию красивых и функциональных
              решений.
            </p>
            <p className="text-zinc-300 leading-relaxed mb-6">
              За эти годы я работала со стартапами, крупными компаниями и предпринимателями, помогая воплощать их
              идеи в жизнь благодаря продуманному дизайну. Мой подход сочетает стратегическое мышление и креативную
              реализацию, а пользователь всегда в центре каждого решения.
            </p>
            <p className="text-zinc-300 leading-relaxed">
              Вне работы я изучаю тренды, экспериментирую с фотографией и наслаждаюсь хорошим кофе, набрасывая идеи
              для следующих проектов.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-light text-zinc-100 mb-12 text-center">Навыки и экспертиза</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-zinc-900 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-zinc-100 mb-4">Веб‑дизайн</h3>
              <p className="text-zinc-400 mb-4">
                Создание адаптивных и удобных сайтов с отличным опытом на любых устройствах и платформах.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs px-2 py-1 bg-zinc-800 text-zinc-300 rounded">HTML/CSS</span>
                <span className="text-xs px-2 py-1 bg-zinc-800 text-zinc-300 rounded">JavaScript</span>
                <span className="text-xs px-2 py-1 bg-zinc-800 text-zinc-300 rounded">React</span>
                <span className="text-xs px-2 py-1 bg-zinc-800 text-zinc-300 rounded">Next.js</span>
              </div>
            </div>

            <div className="bg-zinc-900 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-zinc-100 mb-4">Айдентика</h3>
              <p className="text-zinc-400 mb-4">
                Разработка цельной айдентики, которая отражает ценности бренда и формирует устойчивую связь с аудиторией.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs px-2 py-1 bg-zinc-800 text-zinc-300 rounded">Logo Design</span>
                <span className="text-xs px-2 py-1 bg-zinc-800 text-zinc-300 rounded">Brand Guidelines</span>
                <span className="text-xs px-2 py-1 bg-zinc-800 text-zinc-300 rounded">Typography</span>
              </div>
            </div>

            <div className="bg-zinc-900 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-zinc-100 mb-4">UI/UX Design</h3>
              <p className="text-zinc-400 mb-4">Проектирование понятных интерфейсов и удобных пользовательских сценариев с
                фокусом на юзабилити и доступности.</p>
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
          <h2 className="text-4xl font-light text-zinc-100 mb-6">Давайте работать вместе</h2>
          <p className="text-lg text-zinc-400 mb-8">Мне интересны сложные и амбициозные задачи. Обсудим, как превратить вашу идею
            в результат.</p>
          <Button asChild size="lg" className="bg-zinc-100 text-zinc-950 hover:bg-zinc-200">
            <Link href="/contact">
              Начать проект
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
