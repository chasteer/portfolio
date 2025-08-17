export const dynamic = "force-dynamic"

import type { Project } from "@/lib/types"
import { db } from "@/lib/db"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

async function getFeaturedProjects(): Promise<Project[]> {
  const { rows } = await db.query(
    `SELECT p.*, c.id as category_id, c.name as category_name, c.slug as category_slug, c.description as category_description, c.created_at as category_created_at, c.updated_at as category_updated_at
     FROM projects p
     LEFT JOIN categories c ON p.category_id = c.id
     WHERE p.is_published = true AND p.is_featured = true
     ORDER BY p.sort_order ASC
     LIMIT 3`
  )
  return rows.map((row) => ({
    ...row,
    category: row.category_id
      ? {
          id: row.category_id,
          name: row.category_name,
          slug: row.category_slug,
          description: row.category_description,
          created_at: row.category_created_at,
          updated_at: row.category_updated_at,
        }
      : undefined,
  }))
}

export default async function HomePage() {
  const featuredProjects = await getFeaturedProjects()

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-6xl md:text-8xl font-light tracking-tight text-zinc-100 mb-6">
            Креативный
            <span className="block text-zinc-400">дизайнер</span>
          </h1>
          <p className="text-xl md:text-2xl text-zinc-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Создаю цифровые продукты, которые объединяют визуальную эстетику и функциональное совершенство
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-zinc-100 text-zinc-950 hover:bg-zinc-200">
              <Link href="/portfolio">
                Смотреть портфолио
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-zinc-700 text-zinc-100 hover:bg-zinc-800 bg-transparent"
            >
              <Link href="/contact">Связаться</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-zinc-100 mb-4">Избранные проекты</h2>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
              Подборка недавних проектов, демонстрирующих мой подход к дизайну и решению задач
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <Link key={project.id} href={`/portfolio/${project.slug}`} className="group block">
                <div className="bg-zinc-900 rounded-lg overflow-hidden hover:bg-zinc-800 transition-colors">
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <Image
                      src={
                        project.main_image_url ||
                        `/placeholder.svg?height=400&width=600&query=${encodeURIComponent(project.title)}`
                      }
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
                        {project.category?.name}
                      </span>
                      {project.project_url && <ExternalLink className="h-3 w-3 text-zinc-500" />}
                    </div>
                    <h3 className="text-xl font-semibold text-zinc-100 mb-2 group-hover:text-zinc-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-zinc-400 text-sm leading-relaxed">{project.description}</p>
                    {project.technologies && project.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-4">
                        {project.technologies.slice(0, 3).map((tech) => (
                          <span key={tech} className="text-xs px-2 py-1 bg-zinc-800 text-zinc-300 rounded">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-zinc-700 text-zinc-100 hover:bg-zinc-800 bg-transparent"
            >
              <Link href="/portfolio">
                Смотреть все проекты
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 px-6 bg-zinc-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-light text-zinc-100 mb-8">Обо мне</h2>
          <p className="text-lg text-zinc-400 leading-relaxed mb-8">
            Я увлечённый дизайнер с более чем 5-летним опытом создания значимых цифровых продуктов. Работаю в сферах
            веб‑дизайна, брендинга и интерфейсного дизайна, всегда уделяя внимание чистой эстетике и задачам пользователя.
          </p>
          <Button asChild variant="outline" className="border-zinc-700 text-zinc-100 hover:bg-zinc-800 bg-transparent">
            <Link href="/about">Подробнее обо мне</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
